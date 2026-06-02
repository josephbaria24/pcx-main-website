const HEADER_OFFSET_PX = 80;
const DEFAULT_DELAY_MS = 16;
const MENU_CLOSE_DELAY_MS = 320;

function prefersReducedMotion() {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function scrollToSection(
  id: string,
  options?: { smooth?: boolean; delay?: number }
) {
  const smooth = options?.smooth ?? !prefersReducedMotion();
  const delay = options?.delay ?? DEFAULT_DELAY_MS;

  window.setTimeout(() => {
    const target = document.getElementById(id);
    if (!target) return;

    const top =
      target.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET_PX;

    window.scrollTo({
      top: Math.max(0, top),
      behavior: smooth ? "smooth" : "auto",
    });
  }, delay);
}

export function scrollToHash(
  hash: string,
  options?: { smooth?: boolean; delay?: number }
) {
  const id = hash.replace(/^#/, "").trim();

  if (!id) {
    const smooth = options?.smooth ?? !prefersReducedMotion();
    window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
    return;
  }

  scrollToSection(id, options);
}

/** Navigate to an in-page section (hash link). Call from click handlers. */
export function navigateToHash(
  hash: string,
  options?: { smooth?: boolean; delay?: number }
) {
  const hashValue = hash.startsWith("#") ? hash : `#${hash}`;
  const smooth = options?.smooth ?? !prefersReducedMotion();
  const delay = options?.delay ?? DEFAULT_DELAY_MS;

  scrollToHash(hashValue, { smooth, delay });

  const nextUrl = `${window.location.pathname}${window.location.search}${hashValue}`;
  window.history.replaceState(null, "", nextUrl);
}

export function navigateToSection(
  hash: string,
  options?: { fromMobileMenu?: boolean }
) {
  const delay = options?.fromMobileMenu ? MENU_CLOSE_DELAY_MS : DEFAULT_DELAY_MS;
  navigateToHash(hash, { delay });
}

export function sectionNavClick(
  event: { preventDefault(): void },
  hash: string,
  options?: { fromMobileMenu?: boolean }
) {
  event.preventDefault();
  navigateToSection(hash, options);
}
