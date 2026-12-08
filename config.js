/**
 * Midnight Navy Wedding Invitation Configuration
 *
 * 이 파일에서 청첩장의 모든 정보를 수정할 수 있습니다.
 * 이미지는 설정이 필요 없습니다. 아래 폴더에 순번 파일명으로 넣으면 자동 감지됩니다.
 *
 * 이미지 폴더 구조 (파일명 규칙):
 *   images/hero/1.jpg      - 메인 사진 (1장, 필수)
 *   images/story/1.jpg, 2.jpg, ...  - 스토리 사진들 (순번, 자동 감지)
 *   images/gallery/1.jpg, 2.jpg, ... - 갤러리 사진들 (순번, 자동 감지)
 *   images/location/1.jpg  - 약도/지도 이미지 (1장, 없으면 칸이 숨겨짐)
 *   images/og/1.jpg        - 카카오톡 공유 썸네일 (1장)
 */

const CONFIG = {
  // ── 초대장 열기 ──
  useCurtain: true,  // 초대장 열기 화면 사용 여부 (true: 사용, false: 바로 본문 표시)

  // ── 배경음악 ──
  music: {
    enabled: true,           // 배경음악 사용 여부
    src: "images/bgm.mp3",   // 음악 파일 경로
    autoplay: true           // 첫 화면 터치 시 자동 재생 (브라우저 정책상 터치 전엔 재생 불가)
  },

  // ── 메인 (히어로) ──
  // TODO: 신랑 이름, 양가 부모님 성함은 예시. 받으면 교체
  groom: {
    name: "김신랑",
    nameEn: "Kim Sin Rang",
    father: "김철수",
    mother: "이영희",
    fatherDeceased: false,
    motherDeceased: false
  },

  bride: {
    name: "박희정",
    nameEn: "Park Hee Jung",
    father: "박민수",
    mother: "최미숙",
    fatherDeceased: false,
    motherDeceased: false
  },

  wedding: {
    date: "2027-03-28",
    time: "11:00",
    venue: "더 아리엘 웨딩 & 파티",
    hall: "",
    address: "경기 수원시 팔달구 우만동 147-7",
    tel: ""
  },

  // ── 인사말 ──
  greeting: {
    title: "소중한 분들을 초대합니다",
    content: "서로 다른 길을 걸어온 두 사람이\n이제 같은 길을 함께 걸어가려 합니다.\n\n저희의 새로운 시작을\n축복해 주시면 감사하겠습니다."
  },

  // ── 우리의 이야기 ──
  story: {
    title: "가장 특별한 동행의 시작",
    content: "몽골 여행의 동행으로\n우리는 처음 만났습니다.\n\n같은 차를 타고 초원을 달리고\n같은 밤하늘의 별을 올려다보던 며칠이\n계절을 지나 사랑이 되었고,\n\n이제는 인생이라는 긴 여행에\n서로의 동행이 되려 합니다."
  },

  // ── 오시는 길 ──
  // TODO: 지금은 지도 검색 링크. 받으면 공유 링크로 교체
  mapLinks: {
    kakao: "https://map.kakao.com/?q=%EC%88%98%EC%9B%90%20%EB%8D%94%EC%95%84%EB%A6%AC%EC%97%98%EC%9B%A8%EB%94%A9",
    naver: "https://map.naver.com/p/search/%EC%88%98%EC%9B%90%20%EB%8D%94%EC%95%84%EB%A6%AC%EC%97%98%EC%9B%A8%EB%94%A9"
  },

  // ── 마음 전하실 곳 ──
  // TODO: 계좌는 전부 예시. 받으면 교체
  accounts: {
    groom: [
      { role: "신랑", name: "김신랑", bank: "국민은행", number: "000-000-000000" },
      { role: "아버지", name: "김철수", bank: "신한은행", number: "000-000-000000" },
      { role: "어머니", name: "이영희", bank: "우리은행", number: "000-000-000000" }
    ],
    bride: [
      { role: "신부", name: "박희정", bank: "카카오뱅크", number: "0000-00-0000000" },
      { role: "아버지", name: "박민수", bank: "농협은행", number: "000-0000-0000-00" },
      { role: "어머니", name: "최미숙", bank: "하나은행", number: "000-000000-00000" }
    ]
  },

  // ── 링크 공유 시 나타나는 문구 ──
  // 바꾸면 index.html 위쪽 og:title / og:description / <title> 도 같이 바꿀 것 (카톡 미리보기용)
  meta: {
    title: "김신랑 ♥ 박희정 결혼합니다",
    description: "2027년 3월 28일, 소중한 분들을 초대합니다."
  }
};
