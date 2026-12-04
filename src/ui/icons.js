export function iconHtml(name, extraClass = '') {
  const safe = String(name).replace(/[^a-z0-9-]/gi, '');
  return `<span class="v-icon ${extraClass}" style="--icon-src: url('./assets/icons/${safe}.svg')" aria-hidden="true"></span>`;
}

export function escHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
