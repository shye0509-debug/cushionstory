import cv2, numpy as np, sys
src, dst, idx = sys.argv[1], sys.argv[2], int(sys.argv[3])
im = cv2.imread(src, cv2.IMREAD_UNCHANGED)
H, W = im.shape[:2]
rgb = im[..., :3].copy()
m = (im[..., 3] > 128).astype(np.uint8) * 255

CIRC = {8: (125, 389, 128), 9: (128, 380, 130)}
if idx in CIRC:
    cx, cy, r = CIRC[idx]
    # find mirror axis that best matches the pattern in the upper-left area
    best = None
    ys = slice(40, 240); xs = np.arange(90, 240)
    for ax2 in range(560, 700, 1):          # axis*2
        xm = ax2 - xs
        if xm.max() >= W: continue
        for dy in range(-6, 7, 2):
            a = rgb[40:240, xs].astype(np.int32)
            b = rgb[40+dy:240+dy, xm].astype(np.int32)
            d = np.mean(np.abs(a - b))
            if best is None or d < best[0]: best = (d, ax2, dy)
    _, ax2, dy = best
    print('mirror', idx, best)
    yy, xx = np.mgrid[0:H, 0:W]
    xm = np.clip(ax2 - xx, 0, W - 1); ym = np.clip(yy + dy, 0, H - 1)
    mir = rgb[ym, xm]; mmir = np.where((ax2 - xx) > W - 1, 0, m[ym, xm])
    circ = ((xx - cx) ** 2 + (yy - cy) ** 2) <= (r + 4) ** 2
    soft = cv2.GaussianBlur(circ.astype(np.float32), (0, 0), 4)[..., None]
    rgb = (rgb * (1 - soft) + mir * soft).astype(np.uint8)
    m = np.where(circ, mmir, m).astype(np.uint8)
    if idx == 9:
        # translate pattern by whole grid periods instead (keeps perspective), shape = convex hull
        g = cv2.cvtColor(im[..., :3], cv2.COLOR_BGR2GRAY).astype(np.float32)
        best2 = None
        for px in range(240, 300):
            for py in range(-8, 9, 2):
                d = np.mean(np.abs(g[150+py:250+py, 20+px:240+px] - g[150:250, 20:240]))
                if best2 is None or d < best2[0]: best2 = (d, px, py)
        _, px, py = best2; print('shift', best2)
        xs2 = np.clip(xx + px, 0, W - 1); ys2 = np.clip(yy + py, 0, H - 1)
        sh = im[..., :3][ys2, xs2]
        base = (im[..., 3] > 128).astype(np.uint8) * 255
        base[circ] = 0
        cn, _ = cv2.findContours(base, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
        hull = np.zeros_like(m); c0 = max(cn, key=cv2.contourArea).reshape(-1, 2); c0 = c0[c0[:, 1] > 235]
        pts = np.vstack([c0, [[103, 252], [96, 330], [82, 400], [64, 458]]]).astype(np.int32)
        cv2.fillPoly(hull, [cv2.convexHull(pts)], 255)
        m = np.where(circ, np.minimum(hull, mmir), base).astype(np.uint8)

# manual removals: polygons (x,y) of regions that are not this cushion
CUT = {
    1: [[(400, 0), (560, 0), (560, 60), (400, 60)]],          # piece of other object top-right
    6: [[(120, 0), (270, 0), (270, 40), (230, 50), (130, 58)]],  # pillow behind
    5: [[(225, 484), (385, 484), (385, 530), (225, 530)]],     # tassel
    8: [[(355, 0), (418, 0), (418, 47), (355, 47)]],           # label tag
    9: [[(318, 0), (385, 0), (385, 33), (318, 33)]],           # label tag
}
for poly in CUT.get(idx, []):
    cv2.fillPoly(m, [np.array(poly, np.int32)], 0)

# remove fringes / tags / tassels: opening with a big round kernel
k = max(9, int(min(H, W) * 0.045)) | 1
ker = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (k, k))
m = cv2.morphologyEx(m, cv2.MORPH_OPEN, ker)
# largest component + fill holes
n, lab, stats, _ = cv2.connectedComponentsWithStats(m)
big = 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])
m = (lab == big).astype(np.uint8) * 255
cnts, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
m = np.zeros_like(m); cv2.drawContours(m, cnts, -1, 255, -1)
# smooth the outline
m = (cv2.GaussianBlur(m.astype(np.float32), (0, 0), 3.0) > 127).astype(np.uint8) * 255
m = cv2.erode(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (3, 3)))   # pull 1px inside to avoid bg halo

# colour decontamination: replace edge band colours with colours pulled from inside
inner = cv2.erode(m, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (7, 7)))
fill_region = ((m > 0) & (inner == 0)) | (m == 0)
ext = cv2.inpaint(rgb, fill_region.astype(np.uint8) * 255, 5, cv2.INPAINT_TELEA)
band = ((m > 0) & (inner == 0))[..., None]
rgb = np.where(band, (rgb.astype(np.float32) * .35 + ext * .65).astype(np.uint8), rgb)
rgb = np.where((m == 0)[..., None], ext, rgb)

# soft anti-aliased edge + very slight darkening at the rim (natural fabric roll-off)
a = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.1)
dist = cv2.distanceTransform((m > 0).astype(np.uint8), cv2.DIST_L2, 5)
rim = np.clip(dist / (min(H, W) * 0.035), 0, 1)
shade = (0.86 + 0.14 * rim)[..., None]
rgb = np.clip(rgb * shade, 0, 255).astype(np.uint8)

# crop to content with small padding
ys, xs = np.where(a > 2)
y0, y1 = max(0, ys.min() - 3), min(H, ys.max() + 4); x0, x1 = max(0, xs.min() - 3), min(W, xs.max() + 4)
out = np.dstack([rgb, np.clip(a, 0, 255).astype(np.uint8)])[y0:y1, x0:x1]
cv2.imwrite(dst, out, [cv2.IMWRITE_WEBP_QUALITY, 92])
print(idx, out.shape)
