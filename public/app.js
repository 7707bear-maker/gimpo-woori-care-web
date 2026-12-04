const exteriorPhotos = [
  {
    src: "images/ext-hero.jpg",
    tag: "건물 외관",
    title: "김포우리함께요양원 4층 단독 건물 외관",
    desc: "맑은 하늘 아래 도심 속 힐링 공간으로 조성된 90인 이상 규모의 쾌적한 단독 요양시설입니다.",
    featured: true
  },
  {
    src: "images/ext-parking.jpg",
    tag: "전용 주차장",
    title: "넓은 무료 전용 주차장 및 건물 전경",
    desc: "보호자 방문과 면회 시 편리하게 이용할 수 있는 넉넉한 전면 전용 주차 공간을 갖추고 있습니다.",
    featured: true
  },
  {
    src: "images/ext-garden.jpg",
    tag: "야외 산책로",
    title: "야외 정원 및 평탄 보도블록 산책로",
    desc: "휠체어와 보행기 이동이 편안하도록 평탄하게 조성된 푸른 잔디 정원과 어르신 전용 산책로입니다."
  },
  {
    src: "images/ext-gazebo.jpg",
    tag: "면회 쉼터",
    title: "야외 테라스 가제보 · 정원 면회 쉼터",
    desc: "날씨 좋은 날 가족분들과 여유롭게 담소와 간식을 나누실 수 있는 야외 가제보 쉼터 공간입니다."
  },
  {
    src: "images/ext-sunset.jpg",
    tag: "송영·편의",
    title: "장애인 전용 주차구역 및 기관 송영차량",
    desc: "출입구 앞 장애인 전용 주차구역과 배리어프리 진입로로 어르신의 안전한 승하차를 지원합니다."
  },
  {
    src: "images/ext-farm.jpg",
    tag: "자연 힐링",
    title: "야외 텃밭 및 원예 치유 공간",
    desc: "계절의 변화를 느끼고 식물 가꾸기·원예 힐링 활동을 즐길 수 있는 야외 텃밭 공간입니다."
  },
  {
    src: "images/ext-night.jpg",
    tag: "야간 안전",
    title: "따뜻한 야간 조명이 밝혀진 요양원 야경",
    desc: "24시간 연중무휴 안전하게 어르신을 돌보는 김포우리함께요양원의 저녁·야간 외관 전경입니다."
  }
];

const interiorPhotos = [
  {
    src: "images/int-rehab-1.jpg",
    category: "rehab",
    tag: "재활특화",
    title: "재활운동실 (워크메이트 · 레드코드 슬링)",
    desc: "천장 레일 워크메이트, 레드코드 슬링, 평행봉을 완비해 작업치료사와 1:1·그룹 재활을 진행합니다."
  },
  {
    src: "images/int-rehab-2.jpg",
    category: "rehab",
    tag: "재활·강당",
    title: "대형 재활운동실 및 보행트랙 강당",
    desc: "넓은 우드 바닥 보행트랙과 천장 레일, 창가 휴게소파가 마련된 메인 재활·활동 강당입니다."
  },
  {
    src: "images/int-program.jpg",
    category: "rehab",
    tag: "프로그램실",
    title: "대형 프로그램실 (인지·여가·생신잔치)",
    desc: "365일 아침 건강체조, 주 3회 이상 치매예방 인지프로그램, 외부강사 노래·미술 수업이 열립니다."
  },
  {
    src: "images/int-living.jpg",
    category: "rehab",
    tag: "층별 거실",
    title: "층별 미니 프로그램실 및 원목 공동 거실",
    desc: "각 층마다 마련된 아늑한 공동 거실에서 소그룹 인지활동, TV 시청, 어르신 교류가 이루어집니다."
  },
  {
    src: "images/int-lobby-1.jpg",
    category: "lobby",
    tag: "1층 로비",
    title: "채광 가득한 1층 로비 및 휴게 라운지",
    desc: "탁 트인 통창과 편안한 패브릭 소파, 원목 인테리어로 호텔 라운지처럼 따뜻한 첫인상을 전합니다."
  },
  {
    src: "images/int-lobby-2.jpg",
    category: "lobby",
    tag: "카페형 면회",
    title: "로비 카페형 라운지 · 가족 휴게공간",
    desc: "샹들리에 조명과 대형 원목 테이블이 마련되어 보호자 면회 시 편안히 머무실 수 있습니다."
  },
  {
    src: "images/int-consult.jpg",
    category: "lobby",
    tag: "상담·면회실",
    title: "독립 입소 상담실 및 가족 면회실",
    desc: "프라이빗하고 차분한 분위기에서 입소 상담과 오붓한 가족 대면 면회를 진행할 수 있습니다."
  },
  {
    src: "images/int-room-suite.jpg",
    category: "room",
    tag: "상급 생활실",
    title: "상급 생활실 (전동침대 · 보호자 소파)",
    desc: "넓은 실내에 의료용 전동침대, 보호자용 소파, 개인 수납장과 풍부한 자연 채광을 갖추었습니다."
  },
  {
    src: "images/int-room-2bed.jpg",
    category: "room",
    tag: "2인 생활실",
    title: "밝고 쾌적한 2인실 생활실",
    desc: "전동침대와 개인 상두대·사물함, 큰 창문 블라인드가 배치되어 안락한 휴식을 돕습니다."
  },
  {
    src: "images/int-room-standard.jpg",
    category: "room",
    tag: "1~4인실",
    title: "전 생활실 내부 화장실 · 따뜻한 우드 생활실",
    desc: "1인실~4인실 모든 생활실에 개별 내부 화장실을 설치해 야간 이동 부담과 낙상 위험을 줄였습니다."
  },
  {
    src: "images/int-hallway.jpg",
    category: "care",
    tag: "배리어프리",
    title: "층별 넓은 휠체어 복도 및 안전 핸드레일",
    desc: "휠체어와 보행기가 여유롭게 교행할 수 있는 넓은 복도와 눈이 편안한 그린 톤 벽면, 안전바를 시공했습니다."
  },
  {
    src: "images/int-kitchen.jpg",
    category: "care",
    tag: "위생 조리실",
    title: "CJ프레시웨이 맞춤 식단 전용 조리실",
    desc: "신선한 식자재로 일반식·죽식·갈찬·유동식까지 어르신 소화 상태에 맞춘 건강한 식사를 조리합니다."
  },
  {
    src: "images/int-bath.jpg",
    category: "care",
    tag: "전용 목욕실",
    title: "안전하고 쾌적한 어르신 전용 목욕실",
    desc: "미끄럼 방지 바닥과 넓은 동선으로 거동이 불편한 어르신도 편안하게 목욕 케어를 받으실 수 있습니다."
  },
  {
    src: "images/int-restroom.jpg",
    category: "care",
    tag: "안전 화장실",
    title: "휠체어 진입 배리어프리 화장실",
    desc: "휠체어 회전 반경과 양측 안전손잡이를 확보해 자립적이고 안전한 화장실 이용을 돕습니다."
  },
  {
    src: "images/int-salon.jpg",
    category: "care",
    tag: "생활 편의",
    title: "원내 전용 이미용실",
    desc: "외출이 어려운 어르신도 요양원 안에서 쾌적하게 단정한 이미용 관리를 받으실 수 있습니다."
  }
];

const zoomSvg = `
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="7"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
    <line x1="11" y1="8" x2="11" y2="14"></line>
    <line x1="8" y1="11" x2="14" y2="11"></line>
  </svg>
`;

let activeGalleryList = [];
let activePhotoIndex = 0;

function createPhotoCard(photo, list, index) {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "photo-card" + (photo.featured ? " featured" : "");
  if (photo.category) btn.dataset.category = photo.category;
  btn.setAttribute("aria-label", `${photo.title} 크게 보기`);
  btn.innerHTML = `
    <div class="photo-frame">
      <img src="${photo.src}" alt="${photo.title}" loading="lazy" decoding="async" />
      <span class="photo-tag">${photo.tag}</span>
      <span class="photo-zoom">${zoomSvg}</span>
    </div>
    <div class="photo-body">
      <h3>${photo.title}</h3>
      <p>${photo.desc}</p>
    </div>
  `;
  btn.addEventListener("click", () => openLightbox(list, index));
  return btn;
}

function renderGalleries() {
  const extGrid = document.getElementById("exteriorGallery");
  exteriorPhotos.forEach((photo, idx) => {
    extGrid.appendChild(createPhotoCard(photo, exteriorPhotos, idx));
  });

  renderInterior("all");
}

function renderInterior(filter) {
  const intGrid = document.getElementById("interiorGallery");
  intGrid.innerHTML = "";
  const filtered =
    filter === "all"
      ? interiorPhotos
      : interiorPhotos.filter((item) => item.category === filter);

  filtered.forEach((photo, idx) => {
    intGrid.appendChild(createPhotoCard(photo, filtered, idx));
  });
}

function initFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => {
        b.classList.remove("active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("active");
      btn.setAttribute("aria-selected", "true");
      renderInterior(btn.dataset.filter);
    });
  });
}

const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lightboxImg");
const lbTitle = document.getElementById("lightboxTitle");
const lbDesc = document.getElementById("lightboxDesc");
const lbCounter = document.getElementById("lightboxCounter");

function updateLightbox() {
  const item = activeGalleryList[activePhotoIndex];
  if (!item) return;
  lbImg.src = item.src;
  lbImg.alt = item.title;
  lbTitle.textContent = item.title;
  lbDesc.textContent = item.desc;
  lbCounter.textContent = `${activePhotoIndex + 1} / ${activeGalleryList.length}`;
}

function openLightbox(list, idx) {
  activeGalleryList = list;
  activePhotoIndex = idx;
  updateLightbox();
  lightbox.classList.add("open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  lightbox.classList.remove("open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function stepLightbox(delta) {
  if (!activeGalleryList.length) return;
  activePhotoIndex =
    (activePhotoIndex + delta + activeGalleryList.length) %
    activeGalleryList.length;
  updateLightbox();
}

function initLightbox() {
  document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
  document.getElementById("lightboxPrev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lightboxNext").addEventListener("click", () => stepLightbox(1));

  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });
}

function showToast(msg) {
  const toast = document.getElementById("toast");
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("show"), 2600);
}

function initUtilities() {
  const header = document.getElementById("siteHeader");
  window.addEventListener("scroll", () => {
    header.classList.toggle("scrolled", window.scrollY > 12);
  });

  const menuBtn = document.getElementById("mobileMenuBtn");
  const drawer = document.getElementById("mobileDrawer");
  menuBtn.addEventListener("click", () => {
    const open = drawer.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });

  drawer.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      drawer.classList.remove("open");
      menuBtn.setAttribute("aria-expanded", "false");
    });
  });

  const copyBtn = document.getElementById("copyAddressBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const addr = "경기도 김포시 통진읍 율마로 333";
      try {
        await navigator.clipboard.writeText(addr);
        showToast("주소가 복사되었습니다: 경기도 김포시 통진읍 율마로 333");
      } catch {
        showToast("주소: 경기도 김포시 통진읍 율마로 333");
      }
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderGalleries();
  initFilters();
  initLightbox();
  initUtilities();
});
