package com.cushionstory.morning;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;

/** 남은 날과 오늘의 한마디. 날짜만으로 정해지므로 하루 동안 바뀌지 않는다. */
final class Days {
    static final LocalDate GOAL = LocalDate.of(2027, 5, 31);
    static final String MAIN = "재단에서 벗어나셔야죠, 대표님";

    static final String[] OTHERS = {
        "가위 내려놓고, 회사를 보셔야죠",
        "오늘도 직접 다 하실 건가요?",
        "맡길 일 하나, 오늘 정하셨나요?",
        "바쁜 것과 나아가는 건 다릅니다",
        "미룬 그 내일이, 바로 오늘입니다",
        "대표님 없이도 돌아가야 회사입니다",
        "손은 쉬고, 머리가 일할 시간입니다",
        "핑계는 어제까지만 받았습니다",
        "제일 하기 싫은 일부터 하시죠",
        "대표님 자리는 재단대 앞이 아닙니다",
        "세 개만 하세요. 대신 끝내세요",
        "가르치는 한 시간이 한 달을 법니다",
        "생각만 하신 지 며칠째인가요?",
        "완벽 말고, 완료입니다",
        "오늘 하루도 목표일에서 빠집니다",
        "대표가 할 일만 하세요, 대표님",
        "휴대폰 말고, 할 일 1번부터요",
    };

    private Days() {}

    static String count(LocalDate today) {
        long left = ChronoUnit.DAYS.between(today, GOAL);
        if (left > 0) return left + "일";
        return left == 0 ? "D-DAY" : "D+" + (-left);
    }

    static String until(LocalDate today) {
        return today.isAfter(GOAL) ? "2027년 5월 31일부터" : "2027년 5월 31일까지";
    }

    /** 하루 걸러 하루는 대표 문구, 그 사이 날은 다른 문구를 차례로. */
    static String nag(LocalDate today) {
        long d = today.toEpochDay();
        if (Math.floorMod(d, 2L) == 0) return MAIN;
        return OTHERS[(int) Math.floorMod(Math.floorDiv(d, 2L), (long) OTHERS.length)];
    }
}
