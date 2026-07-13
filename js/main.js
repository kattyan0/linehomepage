(() => {
  // この1か所を実際の問い合わせメールアドレスに変更してください。
  const CONTACT_EMAIL = "info@example.com";

  const planButtons = document.querySelectorAll(".plan-mail");
  const generalMailButtons = document.querySelectorAll(".general-mail");
  const emailLabels = document.querySelectorAll(".email-address");
  const header = document.querySelector(".topbar");
  const loader = document.querySelector(".page-loader");
  const progress = document.querySelector(".scroll-progress");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const buildMailto = ({ plan = "未選択", monthly = "未定", initial = "未定" } = {}) => {
    const subject = `【リネくん】30分無料相談の予約（${plan}）`;
    const body = [
      "リネくんの30分無料相談を希望します。",
      "",
      `希望プラン：${plan}`,
      `月額費用：${monthly}`,
      `初期費用：${initial}`,
      "",
      "店舗名：",
      "ご担当者名：",
      "電話番号：",
      "相談したい内容：",
      "",
      "希望日時（第1〜第3希望）：",
    ].join("\n");

    return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  planButtons.forEach((button) => {
    button.href = buildMailto({
      plan: button.dataset.plan,
      monthly: button.dataset.monthly,
      initial: button.dataset.initial,
    });
  });

  generalMailButtons.forEach((button) => {
    button.href = buildMailto();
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

  // ファーストビューを長く隠さず、読み込み感だけを短く添えます。
  const hideLoader = () => loader?.classList.add("is-hidden");
  if (reduceMotion) {
    hideLoader();
  } else {
    window.setTimeout(hideLoader, 260);
    window.addEventListener("load", hideLoader, { once: true });

    const targets = document.querySelectorAll("main > section:not(.hero), footer");
    if (!("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-visible"));
    } else {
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
    }
  }
})();
