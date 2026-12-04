import { BED_NUMBERS, CHIEF_COMPLAINTS } from '../data/clinical-options.js';
import { escHtml, getNextAvailableBed, iconHtml, renderBedOptionsHtml } from './icons.js';

export function renderTopHeader({ patient, patients, counts, phys, activePane }) {
  const ccLabel = CHIEF_COMPLAINTS.find((c) => c.id === patient.chiefComplaint)?.label || 'Select Chief Complaint';
  const ageSex = patient.age ? `${patient.age}${patient.sex}` : patient.sex;

  return `
    <div class="top-bar-inner">
      <button type="button" class="bed-switcher-btn" data-action="open-beds" aria-label="Switch or manage patient beds">
        <span class="bed-badge">${iconHtml('bed-double', 'icon-sm')} <strong>${escHtml(patient.bedNo || 'Bed 1')}</strong></span>
        <span class="bed-meta">${escHtml(ageSex)} • ${escHtml(ccLabel)}</span>
        <span class="slot-count">${patients.length}/${BED_NUMBERS.length}</span>
        ${iconHtml('chevron-down', 'icon-sm')}
      </button>

      <div class="top-actions">
        <button type="button" class="icon-pill-btn" data-action="reset-patient" title="Clear current bed data">
          ${iconHtml('rotate-ccw', 'icon-sm')}
          <span>Clear</span>
        </button>
      </div>
    </div>

    <div class="pane-tabs" role="tablist">
      <button type="button" role="tab" class="pane-tab ${activePane === 0 ? 'is-active' : ''}" data-action="switch-pane" data-pane="0" aria-selected="${activePane === 0}">
        ${iconHtml('clipboard-list', 'icon-sm')}
        <span>1. Clinical Input</span>
      </button>
      <button type="button" role="tab" class="pane-tab ${activePane === 1 ? 'is-active' : ''}" data-action="switch-pane" data-pane="1" aria-selected="${activePane === 1}">
        ${iconHtml('shield-alert', 'icon-sm')}
        <span>2. Rule-Out DDs</span>
        <span class="tab-count-pill ${counts.high > 0 ? 'is-high' : ''}">${counts.total}</span>
      </button>
    </div>

    ${
      phys.alerts.length || phys.shockIndex
        ? `<div class="live-alert-strip">
             <span class="alert-strip-title">${iconHtml('triangle-alert', 'icon-xs')} Active Flags:</span>
             ${phys.alerts.map((a) => `<span class="alert-tag">${escHtml(a)}</span>`).join('')}
             ${phys.shockIndex && phys.shockIndex < 1 ? `<span class="alert-tag is-neutral">SI ${phys.shockIndex}</span>` : ''}
             ${phys.map !== null && phys.map >= 65 ? `<span class="alert-tag is-neutral">MAP ${phys.map}</span>` : ''}
           </div>`
        : ''
    }
  `;
}

export function renderBedsModal({ patients, activeId, evaluateFn }) {
  const nextBed = getNextAvailableBed(patients);
  const canAdd = patients.length < BED_NUMBERS.length && Boolean(nextBed);

  return `
    <div class="modal-backdrop" data-action="close-beds-modal">
      <div class="sheet-panel beds-sheet" role="dialog" aria-modal="true" aria-label="Manage Active Beds">
        <div class="sheet-handle"></div>
        <div class="sheet-header">
          <div>
            <h2>Active ER Beds (${patients.length}/${BED_NUMBERS.length})</h2>
            <p class="sheet-sub">Saved locally on this device. No patient names or MRNs stored.</p>
          </div>
          <button type="button" class="close-circle-btn" data-action="close-beds-modal" aria-label="Close">
            ${iconHtml('x', 'icon-md')}
          </button>
        </div>

        <div class="new-bed-card">
          <div class="new-bed-fields">
            <label>
              <span>Bed No</span>
              <select id="new-bed-no" aria-label="Select Bed Number" ${!canAdd ? 'disabled' : ''}>
                ${renderBedOptionsHtml({ patients, selectedBed: nextBed })}
              </select>
            </label>
            <label>
              <span>Age</span>
              <input type="number" id="new-bed-age" inputmode="numeric" min="18" max="115" placeholder="45" ${!canAdd ? 'disabled' : ''}>
            </label>
            <label>
              <span>Sex</span>
              <select id="new-bed-sex" ${!canAdd ? 'disabled' : ''}>
                <option value="M">Male</option>
                <option value="F">Female</option>
              </select>
            </label>
          </div>
          <button type="button" class="primary-btn full-width" data-action="create-bed" ${!canAdd ? 'disabled' : ''}>
            ${iconHtml('plus', 'icon-sm')}
            <span>${canAdd ? 'Add & Open Patient Bed' : `Max ${BED_NUMBERS.length} Beds Reached — Discharge One Below`}</span>
          </button>
        </div>

        <div class="beds-list">
          ${patients
            .map((p) => {
              const evalRes = evaluateFn(p);
              const ccLabel = CHIEF_COMPLAINTS.find((c) => c.id === p.chiefComplaint)?.label || 'No complaint selected';
              const isActive = p.id === activeId;
              const ageStr = p.age ? `${p.age}y` : 'Adult';
              const pregStr = p.sex === 'F' && p.pregnancy !== 'no' ? ` • Preg: ${p.pregnancy === 'pregnant' ? 'Yes (Pregnant)' : 'Possible'}` : '';
              return `
                <div class="bed-card ${isActive ? 'is-current' : ''}">
                  <button type="button" class="bed-card-main" data-action="select-bed" data-bed-id="${escHtml(p.id)}">
                    <div class="bed-card-top">
                      <span class="bed-card-title">${escHtml(p.bedNo || 'Bed')}</span>
                      <span class="bed-card-demo">${escHtml(ageStr)} ${escHtml(p.sex)}${escHtml(pregStr)}</span>
                      ${isActive ? '<span class="active-chip">Active</span>' : ''}
                    </div>
                    <div class="bed-card-cc">${escHtml(ccLabel)}</div>
                    <div class="bed-card-stats">
                      <span class="stat-pill is-crit">${evalRes.counts.critical} Critical DDs</span>
                      <span class="stat-pill is-high">${evalRes.counts.high} High Match</span>
                    </div>
                  </button>
                  <button type="button" class="discharge-btn" data-action="delete-bed" data-bed-id="${escHtml(p.id)}" title="Discharge / Delete patient">
                    ${iconHtml('trash-2', 'icon-sm')}
                    <span>Discharge</span>
                  </button>
                </div>
              `;
            })
            .join('')}
        </div>
      </div>
    </div>
  `;
}
