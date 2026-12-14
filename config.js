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
    src: "images/bgm.mp3?v=3",   // 음악 파일 경로 (곡을 바꾸면 v 숫자를 올린다: 폰 캐시)
    autoplay: true           // 첫 화면 터치 시 자동 재생 (브라우저 정책상 터치 전엔 재생 불가)
  },

  // ── 메인 (히어로) ──
  groom: {
    name: "엄용준",
    nameEn: "Eom Yongjun",
    father: "엄덕진",
    mother: "최영순",
    fatherDeceased: false,
    motherDeceased: false
  },

  bride: {
    name: "박희정",
    nameEn: "Park Heejeong",
    father: "박상용",
    mother: "한혜수",
    fatherDeceased: false,
    motherDeceased: false
  },

  wedding: {
    date: "2027-03-28",
    time: "10:50",
    venue: "더 아리엘 웨딩홀",
    hall: "6층 스카이가든홀",
    address: "경기 수원시 팔달구 중부대로 181",
    tel: "031-214-9300"
  },

  // ── 인사말 ──
  greeting: {
    title: "소중한 분들을 초대합니다",
    content: "평범했던 하루가 서로를 만나 특별해졌습니다.\n앞으로의 모든 계절도 함께하고 싶습니다.\n저희 두 사람의 새로운 시작에\n따뜻한 축복을 보내주시면 감사하겠습니다."
  },

  // ── 우리의 이야기 ──
  story: {
    title: "여행에서 시작된 우리의 인연",
    content: "몽골 여행의 동행으로\n우리는 처음 만났습니다.\n\n여행이 끝난 뒤에도\n서로의 안부를 나누며\n조금씩 가까워졌습니다.\n\n그렇게 연인이 된 저희가\n이제 평생을 함께하려 합니다.\n\n서로를 아끼고 배려하며\n웃음 가득한 날들을 함께하겠습니다."
  },

  // ── 오시는 길 ──
  mapLinks: {
    kakao: "https://kko.to/1Lgrvjv8Dr",
    naver: "https://naver.me/FqIYT22z"
  },

  // ── 마음 전하실 곳 ──
  // 번호는 받은 그대로 (복사 버튼은 숫자만 복사)
  accounts: {
    groom: [
      { role: "신랑", name: "엄용준", bank: "우리은행", number: "1002-058-383642" },
      { role: "아버지", name: "엄덕진", bank: "국민은행", number: "292-21-0246976" },
      { role: "어머니", name: "최영순", bank: "농협", number: "21101456090110" }
    ],
    bride: [
      { role: "신부", name: "박희정", bank: "우리은행", number: "1002-450-324317" },
      { role: "아버지", name: "박상용", bank: "국민은행", number: "246-21-0474-831" },
      { role: "어머니", name: "한혜수", bank: "농협", number: "3021495111781" }
    ]
  },

  // ── 링크 공유 시 나타나는 문구 ──
  // 바꾸면 index.html 위쪽 og:title / og:description / <title> 도 같이 바꿀 것 (카톡 미리보기용)
  meta: {
    title: "엄용준 ♥ 박희정 결혼합니다",
    description: "2027년 3월 28일, 소중한 분들을 초대합니다."
  }
};
