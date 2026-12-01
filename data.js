/* ─────────────────────────────────────────────────────────────
   피클 현황판 데이터 — 앱 프로젝트 전용
   상태가 바뀌면 이 파일만 고쳐서 올리면 화면에 바로 반영됩니다.
   (index.html 은 손대지 않아도 됩니다)

   status : running(진행 중) · waiting(일부 대기) · done(배포 완료) · auto(자동 갱신 중)
   done   : 지금까지 끝난 단계 (문자배열)
   todo   : 남은 일 — "할 일" 또는 { t:"할 일", opt:true }(선택 사항)
   next   : [설명, 시점]  예) ["매주 일요일 08:00 자동 갱신", "다음 갱신 12월 6일(일)"]
   ───────────────────────────────────────────────────────────── */
window.PICKLE_BOARD = {
  updatedAt: "2026-12-01T09:46:00+09:00",
  updatedLabel: "12월 1일 화요일 · 오전 9:46 기준",
  footerDate: "2026. 12. 1. 09:46",

  /* 작업실 카드 — 지금 피클이 붙잡고 있는 일 (프로젝트에 안 묶여도 됨) */
  focus: {
    label: "오늘 작업",
    task: "순환 타이머 v10 배포 완료!",
    note: "살림루틴 공유 설정만 남아 있어요 · 아기 앨범은 보류"
  },

  /* 앱 바로 열기 순서 = 이 배열 순서 / 프로젝트 카드는 상태순으로 자동 정렬 */
  projects: [
    {
      id: "salim",
      name: "살림루틴",
      icon: "routine",
      url: "https://sheun149.github.io/salim-routine/",
      tint: "#F4E9D9",
      ink: "#A5763F",
      tag: "집안일 주기 관리 · 4탭·주차·드래그",
      status: "waiting",
      done: [
        "F-3 v4 웜 크림 디자인 전면 적용",
        "4탭(전체·매일·주간·월간) · 월간 1~5주차 지정",
        "터치 드래그로 순서·카테고리 이동",
        "달력·통계 · 연동·설정 웜 톤 정리",
        "살림루틴 2번 아이콘 · PWA(manifest·sw) 갱신",
        "GitHub Pages 배포"
      ],
      todo: [
        "가족 공유용 Supabase 키 입력"
      ]
    },
    {
      id: "cat",
      name: "고양이수첩",
      icon: "cat",
      url: "https://sheun149.github.io/cat-health/",
      tint: "#FFF1D8",
      ink: "#A9760F",
      tag: "고양이 건강 기록 · 대소변·체중·달력",
      status: "done",
      done: [
        "방울이 캐릭터",
        "월간 달력",
        "체중 기록 리스트",
        "생년월일 자동 나이",
        "Supabase 가족 공유 연결",
        "방울이 얼굴 아이콘 2번 민트 스티커 적용·배포",
        "병원 탭(5탭) · 가족 공유 연동 배포"
      ],
      todo: []
    },
    {
      id: "herb",
      name: "한약 공부방",
      icon: "herb",
      url: "https://sheun149.github.io/herb-study/",
      tint: "#E4F3E9",
      ink: "#2E7A55",
      tag: "《30처방으로 보는 한방병리》 마스터",
      status: "done",
      done: [
        "30처방 마스터판 라이브",
        "1~10번 학습 기능 전부 라이브"
      ],
      todo: [
        { t: "책 3권 판본 대조", opt: true }
      ]
    },
    {
      id: "baby",
      name: "아기 앨범",
      icon: "album",
      url: "https://sheun149.github.io/baby_album/",
      tint: "#FDE9EA",
      ink: "#C0556B",
      tag: "아기 사진 앨범 · 3가지 스타일",
      status: "waiting",
      done: [
        "1-A·1-B·2-D 3종 풀기능 제작",
        "GitHub Pages 배포"
      ],
      todo: [
        "보류 (클라우드 연결 대기)"
      ]
    },
    {
      id: "workout",
      name: "운동 허브",
      icon: "workout",
      url: "https://sheun149.github.io/workout_hub/",
      tint: "#E8EFFC",
      ink: "#35619E",
      tag: "유튜브·인스타·스레드 운동 아카이브",
      status: "done",
      done: [
        "유튜브·인스타·스레드 아카이브 라이브",
        "월간 트래커 라이브",
        "카테고리 직접 추가 · 인스타 썸네일 지원"
      ],
      todo: []
    },
    {
      id: "timer",
      name: "순환 타이머",
      icon: "timer",
      url: "https://sheun149.github.io/workout_hub/timer/",
      tint: "#F1EAFB",
      ink: "#6B4BC0",
      tag: "아침 순환운동 11동작 · 30초 타이머",
      status: "done",
      done: [
        "스레드 영상 11동작 일러스트 교정",
        "v8 형식(좌그림·우타이머) 화면 복원",
        "6번 골프 스윙 일러스트 선명하게 재작업",
        "MP3 8곡·알림음·오프라인 캐시",
        "완주 기록(연속·총·이번 주)"
      ],
      todo: []
    },
    {
      id: "estate",
      name: "부동산 리포트",
      icon: "report",
      url: "https://sheun149.github.io/real-estate-report/",
      tint: "#E6F1EC",
      ink: "#3C6E63",
      tag: "관심 2개 단지 주간 호가",
      status: "auto",
      done: [
        "2단지 리포트 사이트 라이브",
        "자동 갱신 스케줄 등록"
      ],
      todo: [],
      next: ["매주 일요일 08:00 자동 갱신 중", "다음 갱신 12월 6일(일)"]
    }
  ],

  /* 앱 제작·배포 기록만 (생활·조사 건 없음) */
  history: [
    { date: "2026-12-01", title: "살림루틴 F-3 v4 웜 크림 · 4탭·주차·드래그 · 2번 아이콘 배포", source: "살림루틴" },
    { date: "2026-12-01", title: "순환운동 타이머 v10 · v8 형식 복원 + 선명한 6번 배포", source: "순환 타이머" },
    { date: "2026-12-01", title: "순환운동 타이머 11동작 30초(v9) + 3C 아이콘 배포", source: "순환 타이머" },
    { date: "2026-11-30", title: "운동 허브 · 카테고리 직접 추가·인스타 썸네일 적용 배포", source: "운동 허브" },
    { date: "2026-11-30", title: "피클 작업실 · 2번 노트북 피클 아이콘 적용 배포", source: "피클 작업실" },
    { date: "2026-11-30", title: "고양이수첩 병원 탭(5탭) · 가족 공유 연동 배포", source: "고양이수첩" },
    { date: "2026-11-30", title: "고양이수첩 앱 아이콘 2번 민트 스티커로 교체 · 배포", source: "고양이수첩" },
    { date: "2026-11-30", title: "한약 공부방 30처방 마스터 에디션 배포", source: "한약 공부방" },
    { date: "2026-11-30", title: "살림루틴 1안 미니멀 네이티브로 전면 리디자인", source: "살림루틴" },
    { date: "2026-11-30", title: "고양이수첩 방울이 캐릭터 · 월간 달력 개편", source: "고양이수첩" },
    { date: "2026-11-30", title: "고양이수첩 체중 기록 리스트 · 생년월일 자동 나이", source: "고양이수첩" },
    { date: "2026-11-29", title: "순환운동 타이머 v8 정적 일러스트로 복원", source: "순환 타이머" },
    { date: "2026-11-28", title: "운동 아카이브 · 월간 트래커 사이트 배포", source: "운동 허브" },
    { date: "2026-11-28", title: "아기 앨범 3가지 스타일(1-A·1-B·2-D) 완성 · 배포", source: "아기 앨범" },
    { date: "2026-11-27", title: "고양이 건강수첩 첫 배포", source: "고양이수첩" },
    { date: "2026-11-27", title: "살림루틴 · 부동산 리포트 사이트 배포", source: "살림루틴" },
    { date: "2026-11-27", title: "부동산 리포트 사이트 첫 배포", source: "부동산 리포트" }
  ]
};
