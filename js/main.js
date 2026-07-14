(() => {
  // 問い合わせ用メールアドレスは、この1か所だけ変更してください。
  const CONTACT_EMAIL = "info@dear8local.com";
  // 無料相談フォームのURLは、この1か所だけ変更してください。
  const CONSULTATION_URL = "https://hp-compass.jp/car/contact/";

  const consultationButtons = document.querySelectorAll(".plan-mail, .general-mail");
  const emailLabels = document.querySelectorAll(".email-address");
  const header = document.querySelector(".topbar");
  const loader = document.querySelector(".page-loader");
  const progress = document.querySelector(".scroll-progress");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  consultationButtons.forEach((button) => {
    button.href = CONSULTATION_URL;
    button.target = "_blank";
    button.rel = "noopener noreferrer";
  });

  emailLabels.forEach((label) => {
    label.textContent = CONTACT_EMAIL;
    label.href = `mailto:${CONTACT_EMAIL}`;
  });

  const updateHeader = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 12);
    if (progress) {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      progress.style.transform = `scaleX(${maxScroll > 0 ? window.scrollY / maxScroll : 0})`;
    }
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const hideLoader = () => loader?.classList.add("is-hidden");
  if (reduceMotion) {
    hideLoader();
    return;
  }

  window.setTimeout(hideLoader, 260);
  window.addEventListener("load", hideLoader, { once: true });

  const targets = document.querySelectorAll("main > section:not(.hero), footer");
  if (!("IntersectionObserver" in window)) {
    targets.forEach((target) => target.classList.add("is-visible"));
    return;
  }

  targets.forEach((target) => target.classList.add("reveal"));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08, rootMargin: "0px 0px -4% 0px" });
  targets.forEach((target) => observer.observe(target));
})();
