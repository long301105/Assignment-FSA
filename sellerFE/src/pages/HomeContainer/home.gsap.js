import { gsap } from "gsap";

export const homeAnimation = () => {
  gsap.from(".promo-tag", { opacity: 0, y: 20, duration: 0.6 });
  gsap.from(".promo-title", { opacity: 0, y: 40, duration: 1 });
  gsap.from(".promo-btn", { opacity: 0, y: 20, delay: 0.3 });

  gsap.from(".cate-card", {
    opacity: 0,
    y: 30,
    stagger: 0.15,
    duration: 0.8,
    delay: 0.4,
  });

  gsap.from(".product-card", {
    opacity: 0,
    y: 30,
    stagger: 0.15,
    duration: 0.8,
    delay: 0.6,
  });
};
