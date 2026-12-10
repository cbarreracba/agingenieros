// Scroll helpers that cooperate with Lenis (window.lenis) when it is active.
// Native scrollIntoView / window.scrollTo bypass Lenis and fight its animation.

export const smoothScrollTo = (target: Element) => {
  const lenis = (window as any).lenis;
  if (lenis) {
    lenis.scrollTo(target, { offset: -80 });
  } else {
    target.scrollIntoView({ behavior: 'smooth' });
  }
};

export const smoothScrollToId = (id: string) => {
  const el = document.getElementById(id);
  if (el) smoothScrollTo(el);
};

export const resetScroll = () => {
  const lenis = (window as any).lenis;
  if (lenis) {
    lenis.scrollTo(0, { immediate: true, force: true });
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
};
