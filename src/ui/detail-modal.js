import { escHtml, iconHtml } from './icons.js';

export function renderDiseaseModal({ disease, patient }) {
  if (!disease) return '';

  const likCls = disease.likelihoodTier.toLowerCase();
  const checkedList = new Set(patient.checkedWorkups?.[disease.id] || []);

  function renderChecklist(items, groupPrefix) {
    return items
      .map((item, idx) => {
        const key = `${groupPrefix}_${idx}`;
        const checked = checkedList.has(key);
        return `
          <label class="workup-check-item ${checked ? 'is-checked' : ''}">
            <input type="checkbox" data-action="toggle-workup" data-disease-id="${escHtml(disease.id)}" data-item-key="${escHtml(key)}" ${checked ? 'checked' : ''}>
            <span class="custom-checkbox">${checked ? iconHtml('check', 'icon-xs') : ''}</span>
            <span class="workup-text">${escHtml(item)}</span>
          </label>
        `;
      })
      .join('');
  }

  return `
    <div class="modal-backdrop" data-action="close-disease-modal">
      <div class="sheet-panel disease-sheet" role="dialog" aria-modal="true" aria-label="${escHtml(disease.name)}">
        <div class="sheet-handle"></div>
        <div class="sheet-header">
          <div class="disease-sheet-title">
            <div class="dd-badges-row">
              <span class="sev-badge is-${disease.severity.toLowerCase()}">${escHtml(disease.severity)}</span>
              <span class="lik-pill is-${likCls}">${escHtml(disease.likelihoodLabel)} (${disease.score}%)</span>
            </div>
            <h2>${escHtml(disease.name)}</h2>
          </div>
          <button type="button" class="close-circle-btn" data-action="close-disease-modal" aria-label="Close">
            ${iconHtml('x', 'icon-md')}
          </button>
        </div>

        <div class="disease-sheet-body">
          <section class="detail-section">
            <h3>Summary</h3>
            <p>${escHtml(disease.summary)}</p>
          </section>

          <section class="detail-section stabilization-box">
            <h3>${iconHtml('zap', 'icon-sm')} Immediate ER Stabilization</h3>
            <p>${escHtml(disease.stabilization)}</p>
          </section>

          <section class="detail-section">
            <h3>Common Findings & Symptoms</h3>
            <ul class="findings-list">
              ${(disease.findingsWithState || [])
                .map(
                  (f) => `
                    <li class="${f.present ? 'is-present' : ''}">
                      ${iconHtml(f.present ? 'circle-check' : 'info', 'icon-xs')}
                      <span>${escHtml(f.label)}</span>
                      ${f.present ? '<span class="present-pill">Present</span>' : ''}
                    </li>
                  `
                )
                .join('')}
            </ul>
          </section>

          <section class="detail-section redflags-box">
            <h3>${iconHtml('triangle-alert', 'icon-sm')} Red Flags & Mimics to Rule Out</h3>
            <ul class="redflags-list">
              ${(disease.redFlags || []).map((rf) => `<li>${escHtml(rf)}</li>`).join('')}
            </ul>
          </section>

          <section class="detail-section">
            <h3>${iconHtml('stethoscope', 'icon-sm')} Physical & Bedside Checks</h3>
            <div class="workup-list">
              ${renderChecklist(disease.tests?.physical || [], 'phys')}
            </div>
          </section>

          <section class="detail-section">
            <h3>${iconHtml('flask-conical', 'icon-sm')} Ancillary Labs & Imaging</h3>
            <div class="workup-list">
              ${renderChecklist(disease.tests?.ancillary || [], 'anc')}
            </div>
          </section>

          <div class="modal-footer-actions">
            ${
              disease.isRuledOut
                ? `<button type="button" class="primary-btn full-width" data-action="restore-dd-modal" data-disease-id="${escHtml(disease.id)}">
                     ${iconHtml('rotate-ccw', 'icon-sm')}
                     <span>Restore to Active Differentials</span>
                   </button>`
                : `<button type="button" class="rule-out-modal-btn full-width" data-action="rule-out-dd-modal" data-disease-id="${escHtml(disease.id)}">
                     ${iconHtml('circle-check', 'icon-sm')}
                     <span>Mark as Ruled Out & Hide from List</span>
                   </button>`
            }
          </div>
        </div>
      </div>
    </div>
  `;
}
