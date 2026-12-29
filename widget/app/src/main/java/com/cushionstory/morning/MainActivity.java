package com.cushionstory.morning;

import android.Manifest;
import android.app.Activity;
import android.appwidget.AppWidgetManager;
import android.content.ComponentName;
import android.content.Intent;
import android.net.Uri;
import android.os.Bundle;
import android.provider.Settings;
import android.view.View;
import android.widget.Button;
import android.widget.EditText;
import android.widget.TextView;
import android.widget.Toast;
import java.time.LocalDate;

/** 할 일을 적고, 캘린더를 연결하고, 위젯을 홈 화면에 올리는 화면. */
public class MainActivity extends Activity {
    private static final int[] EDIT = {R.id.edit0, R.id.edit1, R.id.edit2};

    @Override
    protected void onCreate(Bundle b) {
        super.onCreate(b);
        setContentView(R.layout.main);
        findViewById(R.id.save).setOnClickListener(v -> {
            store();
            Toast.makeText(this, "저장했어요", Toast.LENGTH_SHORT).show();
            finish();
        });
        findViewById(R.id.connect).setOnClickListener(v -> {
            boolean asked = getPreferences(MODE_PRIVATE).getBoolean("asked", false);
            if (asked && !shouldShowRequestPermissionRationale(Manifest.permission.READ_CALENDAR)) {
                // 두 번 거절하면 안드로이드가 다시 묻지 않으므로 설정 화면을 연다.
                startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,
                        Uri.fromParts("package", getPackageName(), null)));
            } else {
                requestPermissions(new String[] {Manifest.permission.READ_CALENDAR}, 1);
            }
        });
        findViewById(R.id.pin).setOnClickListener(v -> {
            store();
            AppWidgetManager m = getSystemService(AppWidgetManager.class);
            if (!m.isRequestPinAppWidgetSupported()
                    || !m.requestPinAppWidget(new ComponentName(this, MorningWidget.class), null, null)) {
                Toast.makeText(this, "홈 화면 빈 곳을 길게 눌러 위젯에서 '아침 채찍'을 골라 주세요", Toast.LENGTH_LONG).show();
            }
        });
    }

    @Override
    public void onRequestPermissionsResult(int code, String[] permissions, int[] results) {
        // 창을 그냥 닫으면 results가 비어 온다. 그때는 거절로 치지 않는다.
        if (results.length > 0) getPreferences(MODE_PRIVATE).edit().putBoolean("asked", true).apply();
        refresh();
    }

    @Override
    protected void onResume() {
        super.onResume();
        Todos t = Todos.load(this, LocalDate.now());
        for (int i = 0; i < Todos.N; i++) {
            EditText e = findViewById(EDIT[i]);
            if (!e.getText().toString().trim().equals(t.text[i])) e.setText(t.text[i]);
        }
        refresh();
    }

    @Override
    protected void onPause() {
        store();
        super.onPause();
    }

    private void refresh() {
        boolean ok = Agenda.allowed(this);
        ((TextView) findViewById(R.id.cal_state)).setText(ok ? "구글 캘린더가 연결됐어요" : "오늘 일정을 보려면 캘린더를 연결해 주세요");
        ((Button) findViewById(R.id.connect)).setVisibility(ok ? View.GONE : View.VISIBLE);
        MorningWidget.drawAll(this);
    }

    private void store() {
        String[] s = new String[Todos.N];
        for (int i = 0; i < Todos.N; i++) s[i] = ((EditText) findViewById(EDIT[i])).getText().toString();
        Todos.edit(this, LocalDate.now(), s);
        MorningWidget.drawAll(this);
    }
}
