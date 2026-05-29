export function announceLiveRegion(message) {
  const region = document.getElementById('catalog-live-region');
  if (region) {
    region.textContent = '';
    requestAnimationFrame(() => {
      region.textContent = message;
    });
  }
}

export function handleEscapeKey(event, onEscape) {
  if (event.key === 'Escape') {
    onEscape();
  }
}

export function getPaginationRange(current, total, siblingCount = 1) {
  const range = [];
  const start = Math.max(1, current - siblingCount);
  const end = Math.min(total, current + siblingCount);

  for (let page = start; page <= end; page += 1) {
    range.push(page);
  }

  return range;
}
