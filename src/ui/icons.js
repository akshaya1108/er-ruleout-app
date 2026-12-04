import { BED_NUMBERS } from '../data/clinical-options.js';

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

export function getNextAvailableBed(patients = []) {
  const used = new Set(patients.map((p) => (p.bedNo || '').trim()).filter(Boolean));
  return BED_NUMBERS.find((bed) => !used.has(bed)) || '';
}

export function renderBedOptionsHtml({ patients = [], excludePatientId = null, selectedBed = '' }) {
  const used = new Set(
    patients
      .filter((p) => p.id !== excludePatientId)
      .map((p) => (p.bedNo || '').trim())
      .filter(Boolean)
  );
  const current = (selectedBed || '').trim();
  const options = [];

  if (current && !BED_NUMBERS.includes(current)) {
    options.push(`<option value="${escHtml(current)}" selected>${escHtml(current)}</option>`);
  }

  for (const bed of BED_NUMBERS) {
    const isUsed = used.has(bed);
    const isSelected = bed === current;
    if (isUsed && !isSelected) {
      options.push(`<option value="${escHtml(bed)}" disabled>${escHtml(bed)} (Used)</option>`);
    } else {
      options.push(`<option value="${escHtml(bed)}" ${isSelected ? 'selected' : ''}>${escHtml(bed)}</option>`);
    }
  }

  return options.join('');
}
