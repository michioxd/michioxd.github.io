export function scrollWithoutHistory(event: MouseEvent) {
    if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
    ) {
        return;
    }
    if (!(event.target instanceof Element)) return;

    const link = event.target.closest<HTMLAnchorElement>('a[data-scroll-without-history][href^="#"]');
    if (!link?.hash) return;

    const section = document.getElementById(link.hash.slice(1));
    if (!section) return;

    event.preventDefault();
    section.focus({ preventScroll: true });
    section.scrollIntoView();
}
