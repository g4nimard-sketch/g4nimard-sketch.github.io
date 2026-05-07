// 버팔로 빌스 팬 페이지의 작은 상호작용을 관리
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector("#site-nav");
const updatedNote = document.querySelector("#updated-note");

if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const isOpen = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  siteNav.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      siteNav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
    }
  });
}

document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") {
      return;
    }

    const target = document.querySelector(targetId);
    if (!target) {
      return;
    }

    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    history.pushState(null, "", targetId);
  });
});

if (updatedNote) {
  updatedNote.textContent = "정보 기준일: 2026년 5월 7일. 일정과 로스터는 공식 링크에서 최신 내용을 확인하세요.";
}
