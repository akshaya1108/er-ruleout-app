import {
  ABDOMEN_9_GRID,
  ABDOMEN_OPTIONS,
  ABG_QUICK_OPTIONS,
  ALL_SYMPTOMS,
  CHIEF_COMPLAINTS,
  COMORBS_RISKS,
  CVS_EXAM_OPTIONS,
  DURATIONS,
  ECG_FINDINGS,
  EYE_PUPIL_OPTIONS,
  GCS_E,
  GCS_M,
  GCS_V,
  GENERAL_SKIN_OPTIONS,
  getOptionLabel,
  isOptionVisibleForSex,
  NEURO_EXAM_OPTIONS,
  PICCLE_OPTIONS,
  POCUS_OPTIONS,
  PO_OPTIONS,
  PR_OPTIONS,
  PV_OPTIONS,
  RESP_EXAM_OPTIONS,
  RHYTHMS,
  VITALS_CONFIG
} from '../data/clinical-options.js';
import { classifyVitalNumber } from '../engine/physiology.js';
import { escHtml, iconHtml, renderBedOptionsHtml } from './icons.js';

function renderChipGroup({ items, selected = [], groupType, category, normalId = null }) {
  return `
    <div class="chip-grid">
      ${items
        .map((item) => {
          const isNormalBtn = Boolean(item.normal || item.id === normalId);
          const active = isNormalBtn ? selected.length === 0 && categoryConfirmedNormal(category, items) : selected.includes(item.id);
          return `
            <button
              type="button"
              class="toggle-chip ${isNormalBtn ? 'is-normal-chip' : ''} ${active ? 'is-active' : ''}"
              data-action="toggle-chip"
              data-group="${escHtml(groupType)}"
              data-id="${escHtml(item.id)}"
              data-normal="${isNormalBtn ? '1' : '0'}"
            >
              ${escHtml(item.label)}
            </button>
          `;
        })
        .join('')}
    </div>
  `;
}

// Helper overridden per-section below; kept clean via explicit flag
function categoryConfirmedNormal() {
  return false;
}

function renderNormalButton(sectionKey, isConfirmedNormal, hasAbnormals, label = 'Mark Section Normal') {
  const active = isConfirmedNormal && !hasAbnormals;
  return `
    <button
      type="button"
      class="confirm-normal-btn ${active ? 'is-confirmed' : ''}"
      data-action="confirm-normal"
      data-section="${escHtml(sectionKey)}"
    >
      ${iconHtml('circle-check', 'icon-xs')}
      <span>${active ? 'Confirmed Normal' : escHtml(label)}</span>
    </button>
  `;
}

function getSectionStatus(count, confirmedNormal, assumedLabel = 'Assumed Normal') {
  if (count > 0) {
    return { text: `${count} Flagged`, cls: 'status-flagged' };
  }
  if (confirmedNormal) {
    return { text: 'Confirmed Normal', cls: 'status-confirmed' };
  }
  return { text: assumedLabel, cls: 'status-assumed' };
}

function renderVitalRow(vitalCfg, vitalState, showNumericMap) {
  const numBucket =
    vitalCfg.type === 'bp'
      ? classifyVitalNumber('bp', vitalState.sbp, vitalState.dbp)
      : classifyVitalNumber(vitalCfg.key, vitalState.value);

  const activeBucket = numBucket || vitalState.bucket;
  const isAssumedNormal = !activeBucket;
  const hasNumeric =
    vitalCfg.type === 'bp'
      ? Boolean(vitalState.sbp || vitalState.dbp)
      : Boolean(vitalState.value);

  const showInputs = Boolean(showNumericMap[vitalCfg.key]) || hasNumeric;

  let statusText = 'Assumed Normal';
  let statusCls = 'status-assumed';
  if (activeBucket) {
    const matched = vitalCfg.buckets.find((b) => b.id === activeBucket);
    statusText = matched ? matched.label : activeBucket;
    statusCls = matched?.level === 'normal' ? 'status-confirmed' : `status-${matched?.level || 'warn'}`;
  }

  return `
    <div class="vital-block" data-vital-block="${escHtml(vitalCfg.key)}">
      <div class="vital-block-head">
        <div class="vital-title">
          ${iconHtml(vitalCfg.icon, 'icon-sm')}
          <span>${escHtml(vitalCfg.label)}</span>
        </div>
        <div class="vital-head-right">
          <span class="mini-status ${statusCls}" data-vital-status="${escHtml(vitalCfg.key)}">${escHtml(statusText)}</span>
          <button
            type="button"
            class="num-toggle-btn ${showInputs ? 'is-open' : ''}"
            data-action="toggle-vital-num"
            data-vital="${escHtml(vitalCfg.key)}"
            title="Enter exact value"
          >
            # Value
          </button>
        </div>
      </div>

      <div class="vital-buckets">
        ${vitalCfg.buckets
          .map((b) => {
            const isSelected = activeBucket === b.id;
            return `
              <button
                type="button"
                class="vital-pill level-${escHtml(b.level)} ${isSelected ? 'is-selected' : ''}"
                data-action="set-vital-bucket"
                data-vital="${escHtml(vitalCfg.key)}"
                data-bucket="${escHtml(b.id)}"
              >
                ${escHtml(b.label)}
              </button>
            `;
          })
          .join('')}
      </div>

      ${
        showInputs
          ? vitalCfg.type === 'bp'
            ? `<div class="vital-num-row">
                 <label class="inline-num-field">
                   <span>SBP</span>
                   <input type="number" inputmode="numeric" min="30" max="300" placeholder="120" value="${escHtml(vitalState.sbp)}" data-vital-input="bp.sbp">
                 </label>
                 <span class="slash-sep">/</span>
                 <label class="inline-num-field">
                   <span>DBP</span>
                   <input type="number" inputmode="numeric" min="20" max="200" placeholder="80" value="${escHtml(vitalState.dbp)}" data-vital-input="bp.dbp">
                 </label>
                 <span class="unit-tag">mmHg</span>
               </div>`
            : `<div class="vital-num-row">
                 <label class="inline-num-field">
                   <span>${escHtml(vitalCfg.shortLabel)}</span>
                   <input type="number" inputmode="decimal" step="${vitalCfg.step || '1'}" placeholder="${escHtml(vitalCfg.placeholder)}" value="${escHtml(vitalState.value)}" data-vital-input="${escHtml(vitalCfg.key)}.value">
                 </label>
                 <span class="unit-tag">${escHtml(vitalCfg.unit)}</span>
               </div>`
          : ''
      }

      ${
        vitalCfg.key === 'spo2'
          ? `<div class="o2-mode-row">
               <span class="o2-label">O₂ Support:</span>
               ${vitalCfg.o2Modes
                 .map((m) => {
                   const active = (vitalState.o2Mode || 'ra') === m.id;
                   return `<button type="button" class="o2-chip ${active ? 'is-active' : ''}" data-action="set-o2-mode" data-mode="${escHtml(m.id)}">${escHtml(m.label)}</button>`;
                 })
                 .join('')}
             </div>`
          : ''
      }
    </div>
  `;
}

export function renderSymptomSuggestionsHtml(query, selectedIds = [], sex = 'M') {
  const trimmed = String(query || '').trim();
  if (!trimmed) return '';
  const q = trimmed.toLowerCase();
  const selectedSet = new Set(selectedIds || []);

  const candidates = ALL_SYMPTOMS.filter((s) => {
    if (selectedSet.has(s.id) || !isOptionVisibleForSex(s, sex)) return false;
    const lbl = getOptionLabel(s, sex).toLowerCase();
    return lbl.includes(q) || s.sourceCC.toLowerCase().includes(q) || s.id.toLowerCase().includes(q);
  });

  // Rank prefix matches and label matches above source-CC matches
  candidates.sort((a, b) => {
    const aLbl = getOptionLabel(a, sex).toLowerCase();
    const bLbl = getOptionLabel(b, sex).toLowerCase();
    const aScore = aLbl.startsWith(q) ? 0 : aLbl.includes(q) ? 1 : 2;
    const bScore = bLbl.startsWith(q) ? 0 : bLbl.includes(q) ? 1 : 2;
    if (aScore !== bScore) return aScore - bScore;
    return aLbl.localeCompare(bLbl);
  });

  const matches = candidates.slice(0, 8);
  if (matches.length === 0) {
    return `<div class="symptom-no-match">No matching unadded symptoms for "${escHtml(trimmed)}"</div>`;
  }

  return matches
    .map(
      (s) => `
        <button
          type="button"
          class="symptom-suggestion-btn"
          data-action="add-searched-symptom"
          data-id="${escHtml(s.id)}"
        >
          <span class="sug-label">${escHtml(getOptionLabel(s, sex))}</span>
          ${s.sourceCC ? `<span class="sug-source">${escHtml(s.sourceCC)}</span>` : ''}
        </button>
      `
    )
    .join('');
}

export function renderInputPane({ patient, patients = [], phys, uiState }) {
  const ccObj = CHIEF_COMPLAINTS.find((c) => c.id === patient.chiefComplaint);
  const visibleCcSymptoms = (ccObj?.symptoms || []).filter((s) => isOptionVisibleForSex(s, patient.sex));
  const ccSymptomIds = new Set(visibleCcSymptoms.map((s) => s.id));
  const extraSelectedSymptoms = (patient.symptoms || [])
    .filter((id) => !ccSymptomIds.has(id))
    .map((id) => ALL_SYMPTOMS.find((s) => s.id === id) || { id, label: id, sourceCC: '' })
    .filter((s) => isOptionVisibleForSex(s, patient.sex));
  const prioritySet = new Set(ccObj?.prioritySections || []);

  // Section counts
  const ecgAbnCount =
    (patient.ecg.rhythm && patient.ecg.rhythm !== 'sinus' ? 1 : 0) + (patient.ecg.findings?.length || 0);
  const ecgStatus = getSectionStatus(ecgAbnCount, patient.ecg.confirmedNormal || patient.ecg.rhythm === 'sinus', 'Not Done / Normal');

  const genEyes = (patient.general.eyes || []).filter((e) => e !== 'pup_perrl');
  const genCount = (patient.general.piccle?.length || 0) + genEyes.length + (patient.general.skin?.length || 0);
  const genStatus = getSectionStatus(genCount, patient.general.confirmedNormal);

  const respCvsCount = (patient.respCvs.resp?.length || 0) + (patient.respCvs.cvs?.length || 0);
  const respCvsStatus = getSectionStatus(respCvsCount, patient.respCvs.confirmedNormal);

  const neuroCount = (phys.gcsTotal < 15 ? 1 : 0) + (patient.neuro.findings?.length || 0);
  const neuroStatus = getSectionStatus(neuroCount, patient.neuro.confirmedNormal && phys.gcsTotal === 15);

  const abdCount = (patient.abdomen.findings?.length || 0) + (patient.abdomen.grid?.length || 0);
  const abdStatus = getSectionStatus(abdCount, patient.abdomen.confirmedNormal);

  const isFemale = patient.sex === 'F';
  const pvPrPoCount =
    (isFemale ? patient.pvPrPo.pv?.length || 0 : 0) +
    (patient.pvPrPo.pr?.length || 0) +
    (patient.pvPrPo.po?.length || 0);
  const pvPrPoStatus = getSectionStatus(pvPrPoCount, false, 'Not Done / Normal');

  const hasAbgNumbers = Object.values(patient.vbgAbg.values || {}).some((val) => String(val).trim() !== '');
  const abgCount =
    (patient.vbgAbg.quick?.length || 0) +
    (patient.vbgAbg.pocus?.length || 0) +
    (hasAbgNumbers ? 1 : 0);
  const abgStatus = getSectionStatus(abgCount, false, 'Not Done / Normal');

  const comorbCount = patient.comorbs?.length || 0;
  const comorbStatus = getSectionStatus(comorbCount, false, 'None Entered');

  const showGrid =
    uiState.forceShowAbdGrid ||
    (patient.abdomen.findings || []).some((id) =>
      ['abd_tenderness', 'abd_guarding', 'abd_rebound', 'abd_rigidity', 'abd_mass', 'abd_organomegaly'].includes(id)
    ) ||
    (patient.abdomen.grid?.length || 0) > 0;

  const sectionsOrder = [
    { key: 'ecg', title: 'ECG & Rhythms', icon: 'activity', status: ecgStatus },
    { key: 'respCvs', title: 'Respiratory & CVS Exam', icon: 'stethoscope', status: respCvsStatus },
    { key: 'abdomen', title: 'Per Abdomen & 9-Region Grid', icon: 'scan-line', status: abdStatus },
    { key: 'neuro', title: `Neuro / CNS (GCS ${phys.gcsTotal}/15)`, icon: 'brain', status: neuroStatus },
    { key: 'general', title: 'PICCLE, Eyes/Pupils & Skin', icon: 'eye', status: genStatus },
    { key: 'pvPrPo', title: isFemale ? 'PV / PR / PO Exam' : 'PR / PO Exam', icon: 'clipboard-list', status: pvPrPoStatus },
    { key: 'vbgAbg', title: 'VBG / ABG & Bedside POCUS', icon: 'flask-conical', status: abgStatus },
    { key: 'comorbs', title: 'Comorbidities, Meds & Risks', icon: 'pill', status: comorbStatus }
  ];

  // Put complaint-priority sections at top of the accordion stack without losing stable order
  const orderedSections = [
    ...sectionsOrder.filter((s) => prioritySet.has(s.key)),
    ...sectionsOrder.filter((s) => !prioritySet.has(s.key))
  ];

  function renderSectionBody(key) {
    if (key === 'ecg') {
      return `
        <div class="sub-block">
          <div class="sub-header-row">
            <span class="sub-label">Cardiac Rhythm</span>
            ${renderNormalButton('ecg', ecgStatus.cls === 'status-confirmed', ecgAbnCount > 0, 'Sinus / Normal')}
          </div>
          <div class="chip-grid">
            ${RHYTHMS.map((r) => {
              const active = patient.ecg.rhythm === r.id;
              return `
                <button type="button" class="toggle-chip ${r.normal ? 'is-normal-chip' : ''} ${active ? 'is-active' : ''}" data-action="set-rhythm" data-id="${escHtml(r.id)}">
                  ${escHtml(r.label)}
                </button>
              `;
            }).join('')}
          </div>
        </div>
        <div class="sub-block">
          <span class="sub-label">12-Lead ECG Changes</span>
          <div class="chip-grid">
            ${ECG_FINDINGS.map((f) => {
              const active = (patient.ecg.findings || []).includes(f.id);
              return `
                <button type="button" class="toggle-chip ${active ? 'is-active' : ''}" data-action="toggle-multi" data-path="ecg.findings" data-id="${escHtml(f.id)}">
                  ${escHtml(f.label)}
                </button>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }

    if (key === 'general') {
      return `
        <div class="sub-block">
          <div class="sub-header-row">
            <span class="sub-label">PICCLE</span>
            ${renderNormalButton('general', patient.general.confirmedNormal, genCount > 0, 'All Normal')}
          </div>
          <div class="chip-grid">
            ${PICCLE_OPTIONS.map((p) => {
              const active = (patient.general.piccle || []).includes(p.id);
              return `<button type="button" class="toggle-chip ${active ? 'is-active' : ''}" data-action="toggle-multi" data-path="general.piccle" data-id="${escHtml(p.id)}">${escHtml(p.label)}</button>`;
            }).join('')}
          </div>
        </div>
        <div class="sub-block">
          <span class="sub-label">Eyes & Pupils</span>
          <div class="chip-grid">
            ${EYE_PUPIL_OPTIONS.map((e) => {
              const active = e.normal
                ? (patient.general.eyes || []).length === 0 && patient.general.confirmedNormal
                : (patient.general.eyes || []).includes(e.id);
              return `<button type="button" class="toggle-chip ${e.normal ? 'is-normal-chip' : ''} ${active ? 'is-active' : ''}" data-action="toggle-eye" data-id="${escHtml(e.id)}" data-normal="${e.normal ? '1' : '0'}">${escHtml(e.label)}</button>`;
            }).join('')}
          </div>
        </div>
        <div class="sub-block">
          <span class="sub-label">Skin, Perfusion & Airway</span>
          <div class="chip-grid">
            ${GENERAL_SKIN_OPTIONS.map((s) => {
              const active = (patient.general.skin || []).includes(s.id);
              return `<button type="button" class="toggle-chip ${active ? 'is-active' : ''}" data-action="toggle-multi" data-path="general.skin" data-id="${escHtml(s.id)}">${escHtml(s.label)}</button>`;
            }).join('')}
          </div>
        </div>
      `;
    }

    if (key === 'respCvs') {
      return `
        <div class="sub-block">
          <div class="sub-header-row">
            <span class="sub-label">Chest / Respiratory Exam</span>
            ${renderNormalButton('respCvs', patient.respCvs.confirmedNormal, respCvsCount > 0, 'Chest Clear + S1/S2 Normal')}
          </div>
          <div class="chip-grid">
            ${RESP_EXAM_OPTIONS.map((r) => {
              const active = r.normal
                ? (patient.respCvs.resp || []).length === 0 && patient.respCvs.confirmedNormal
                : (patient.respCvs.resp || []).includes(r.id);
              return `<button type="button" class="toggle-chip ${r.normal ? 'is-normal-chip' : ''} ${active ? 'is-active' : ''}" data-action="toggle-resp" data-id="${escHtml(r.id)}" data-normal="${r.normal ? '1' : '0'}">${escHtml(r.label)}</button>`;
            }).join('')}
          </div>
        </div>
        <div class="sub-block">
          <span class="sub-label">Cardiovascular / Extremity Exam</span>
          <div class="chip-grid">
            ${CVS_EXAM_OPTIONS.map((c) => {
              const active = c.normal
                ? (patient.respCvs.cvs || []).length === 0 && patient.respCvs.confirmedNormal
                : (patient.respCvs.cvs || []).includes(c.id);
              return `<button type="button" class="toggle-chip ${c.normal ? 'is-normal-chip' : ''} ${active ? 'is-active' : ''}" data-action="toggle-cvs" data-id="${escHtml(c.id)}" data-normal="${c.normal ? '1' : '0'}">${escHtml(c.label)}</button>`;
            }).join('')}
          </div>
        </div>
      `;
    }

    if (key === 'neuro') {
      return `
        <div class="sub-block">
          <div class="sub-header-row">
            <span class="sub-label">GCS (E + V + M = ${phys.gcsTotal}/15)</span>
            ${renderNormalButton('neuro', patient.neuro.confirmedNormal && phys.gcsTotal === 15, neuroCount > 0, 'GCS 15 & No Deficit')}
          </div>
          <div class="gcs-box">
            <div class="gcs-row">
              <span class="gcs-axis">Eye (E)</span>
              <div class="gcs-pills">
                ${GCS_E.map((g) => `<button type="button" class="gcs-btn ${Number(patient.neuro.gcsE) === g.val ? 'is-active' : ''}" data-action="set-gcs" data-axis="gcsE" data-val="${g.val}" title="${escHtml(g.label)}">${escHtml(g.label)}</button>`).join('')}
              </div>
            </div>
            <div class="gcs-row">
              <span class="gcs-axis">Verbal (V)</span>
              <div class="gcs-pills">
                ${GCS_V.map((g) => `<button type="button" class="gcs-btn ${Number(patient.neuro.gcsV) === g.val ? 'is-active' : ''}" data-action="set-gcs" data-axis="gcsV" data-val="${g.val}">${escHtml(g.label)}</button>`).join('')}
              </div>
            </div>
            <div class="gcs-row">
              <span class="gcs-axis">Motor (M)</span>
              <div class="gcs-pills">
                ${GCS_M.map((g) => `<button type="button" class="gcs-btn ${Number(patient.neuro.gcsM) === g.val ? 'is-active' : ''}" data-action="set-gcs" data-axis="gcsM" data-val="${g.val}">${escHtml(g.label)}</button>`).join('')}
              </div>
            </div>
          </div>
        </div>
        <div class="sub-block">
          <span class="sub-label">Focal / Meningeal / Seizure Signs</span>
          <div class="chip-grid">
            ${NEURO_EXAM_OPTIONS.map((n) => {
              const active = n.normal
                ? (patient.neuro.findings || []).length === 0 && patient.neuro.confirmedNormal
                : (patient.neuro.findings || []).includes(n.id);
              return `<button type="button" class="toggle-chip ${n.normal ? 'is-normal-chip' : ''} ${active ? 'is-active' : ''}" data-action="toggle-neuro" data-id="${escHtml(n.id)}" data-normal="${n.normal ? '1' : '0'}">${escHtml(n.label)}</button>`;
            }).join('')}
          </div>
        </div>
      `;
    }

    if (key === 'abdomen') {
      return `
        <div class="sub-block">
          <div class="sub-header-row">
            <span class="sub-label">Per Abdomen Findings</span>
            ${renderNormalButton('abdomen', patient.abdomen.confirmedNormal, abdCount > 0, 'Soft & Non-Tender')}
          </div>
          <div class="chip-grid">
            ${ABDOMEN_OPTIONS.map((a) => {
              const active = a.normal
                ? (patient.abdomen.findings || []).length === 0 && (patient.abdomen.grid || []).length === 0 && patient.abdomen.confirmedNormal
                : (patient.abdomen.findings || []).includes(a.id);
              return `<button type="button" class="toggle-chip ${a.normal ? 'is-normal-chip' : ''} ${active ? 'is-active' : ''}" data-action="toggle-abdomen" data-id="${escHtml(a.id)}" data-normal="${a.normal ? '1' : '0'}">${escHtml(a.label)}</button>`;
            }).join('')}
          </div>
        </div>
        ${
          showGrid
            ? `<div class="sub-block abd-grid-wrapper">
                 <div class="sub-header-row">
                   <span class="sub-label">Select Affected Abdominal Region(s) (9-Grid)</span>
                   <span class="mini-hint">Tap regions</span>
                 </div>
                 <div class="abd-9-grid" role="group" aria-label="9 Abdominal Regions">
                   ${ABDOMEN_9_GRID.map((cell) => {
                     const active = (patient.abdomen.grid || []).includes(cell.id);
                     return `
                       <button type="button" class="abd-cell ${active ? 'is-active' : ''}" data-action="toggle-multi" data-path="abdomen.grid" data-id="${escHtml(cell.id)}">
                         ${escHtml(cell.label)}
                       </button>
                     `;
                   }).join('')}
                 </div>
               </div>`
            : `<button type="button" class="link-btn" data-action="show-abd-grid">Open 9-Region Abdominal Grid</button>`
        }
      `;
    }

    if (key === 'pvPrPo') {
      return `
        ${
          isFemale
            ? `<div class="sub-block">
                 <span class="sub-label">PV (Per Vaginal)</span>
                 <div class="chip-grid">
                   ${PV_OPTIONS.map((x) => {
                     const active = (patient.pvPrPo.pv || []).includes(x.id);
                     return `<button type="button" class="toggle-chip ${active ? 'is-active' : ''}" data-action="toggle-multi" data-path="pvPrPo.pv" data-id="${escHtml(x.id)}">${escHtml(x.label)}</button>`;
                   }).join('')}
                 </div>
               </div>`
            : ''
        }
        <div class="sub-block">
          <span class="sub-label">PR (Per Rectal)</span>
          <div class="chip-grid">
            ${PR_OPTIONS.filter((x) => isOptionVisibleForSex(x, patient.sex))
              .map((x) => {
                const active = (patient.pvPrPo.pr || []).includes(x.id);
                return `<button type="button" class="toggle-chip ${active ? 'is-active' : ''}" data-action="toggle-multi" data-path="pvPrPo.pr" data-id="${escHtml(x.id)}">${escHtml(x.label)}</button>`;
              })
              .join('')}
          </div>
        </div>
        <div class="sub-block">
          <span class="sub-label">PO (Oral / Oropharynx / Vomitus)</span>
          <div class="chip-grid">
            ${PO_OPTIONS.map((x) => {
              const active = (patient.pvPrPo.po || []).includes(x.id);
              return `<button type="button" class="toggle-chip ${active ? 'is-active' : ''}" data-action="toggle-multi" data-path="pvPrPo.po" data-id="${escHtml(x.id)}">${escHtml(x.label)}</button>`;
            }).join('')}
          </div>
        </div>
      `;
    }

    if (key === 'vbgAbg') {
      const vals = patient.vbgAbg.values || {};
      return `
        <div class="sub-block">
          <span class="sub-label">Quick VBG / ABG Flags</span>
          <div class="chip-grid">
            ${ABG_QUICK_OPTIONS.map((q) => {
              const active = (patient.vbgAbg.quick || []).includes(q.id);
              return `<button type="button" class="toggle-chip ${active ? 'is-active' : ''}" data-action="toggle-multi" data-path="vbgAbg.quick" data-id="${escHtml(q.id)}">${escHtml(q.label)}</button>`;
            }).join('')}
          </div>
        </div>
        <div class="sub-block">
          <div class="sub-header-row">
            <span class="sub-label">Exact VBG / ABG Values (Optional)</span>
            <span class="mini-hint">Auto Anion Gap & Acid-Base</span>
          </div>
          <div class="abg-num-grid">
            <label><span>pH</span><input type="number" step="0.01" inputmode="decimal" placeholder="7.40" value="${escHtml(vals.ph)}" data-abg-input="ph"></label>
            <label><span>pCO₂</span><input type="number" step="1" inputmode="decimal" placeholder="40" value="${escHtml(vals.pco2)}" data-abg-input="pco2"></label>
            <label><span>pO₂</span><input type="number" step="1" inputmode="decimal" placeholder="95" value="${escHtml(vals.po2)}" data-abg-input="po2"></label>
            <label><span>HCO₃⁻</span><input type="number" step="0.5" inputmode="decimal" placeholder="24" value="${escHtml(vals.hco3)}" data-abg-input="hco3"></label>
            <label><span>Lactate</span><input type="number" step="0.1" inputmode="decimal" placeholder="1.2" value="${escHtml(vals.lactate)}" data-abg-input="lactate"></label>
            <label><span>Na⁺</span><input type="number" step="1" inputmode="numeric" placeholder="140" value="${escHtml(vals.na)}" data-abg-input="na"></label>
            <label><span>K⁺</span><input type="number" step="0.1" inputmode="decimal" placeholder="4.2" value="${escHtml(vals.k)}" data-abg-input="k"></label>
            <label><span>Cl⁻</span><input type="number" step="1" inputmode="numeric" placeholder="104" value="${escHtml(vals.cl)}" data-abg-input="cl"></label>
            <label><span>Hb</span><input type="number" step="0.1" inputmode="decimal" placeholder="13.5" value="${escHtml(vals.hb)}" data-abg-input="hb"></label>
          </div>
          <div class="abg-interp-box ${phys.abgSummary ? 'is-visible' : ''}" id="abg-interp-live">
            ${phys.abgSummary ? `<strong>Auto VBG/ABG:</strong> ${escHtml(phys.abgSummary)}` : ''}
          </div>
        </div>
        <div class="sub-block">
          <span class="sub-label">Bedside POCUS (If Performed)</span>
          <div class="chip-grid">
            ${POCUS_OPTIONS.map((p) => {
              const active = (patient.vbgAbg.pocus || []).includes(p.id);
              return `<button type="button" class="toggle-chip ${active ? 'is-active' : ''}" data-action="toggle-multi" data-path="vbgAbg.pocus" data-id="${escHtml(p.id)}">${escHtml(p.label)}</button>`;
            }).join('')}
          </div>
        </div>
      `;
    }

    if (key === 'comorbs') {
      return `
        <div class="sub-block">
          <span class="sub-label">Comorbidities, Anticoagulants & Exposures</span>
          <div class="chip-grid">
            ${COMORBS_RISKS.map((c) => {
              const active = (patient.comorbs || []).includes(c.id);
              return `<button type="button" class="toggle-chip ${active ? 'is-active' : ''}" data-action="toggle-multi" data-path="comorbs" data-id="${escHtml(c.id)}">${escHtml(c.label)}</button>`;
            }).join('')}
          </div>
        </div>
      `;
    }
    return '';
  }

  return `
    <div class="pane-scroll">
      <!-- Patient Context Strip -->
      <section class="card demo-card">
        <div class="demo-row">
          <label class="field-compact bed-field">
            <span>Bed</span>
            <select id="active-bed-select" class="bed-select" data-action="set-bed-no" aria-label="Bed Number">
              ${renderBedOptionsHtml({ patients, excludePatientId: patient.id, selectedBed: patient.bedNo || 'Bed 1' })}
            </select>
          </label>
          <label class="field-compact age-field">
            <span>Age</span>
            <input type="number" inputmode="numeric" min="18" max="115" placeholder="Adult" value="${escHtml(patient.age)}" data-patient-input="age">
          </label>
          <div class="field-compact sex-field">
            <span>Sex</span>
            <div class="seg-control">
              <button type="button" class="seg-btn ${patient.sex === 'M' ? 'is-active' : ''}" data-action="set-sex" data-sex="M">Male</button>
              <button type="button" class="seg-btn ${patient.sex === 'F' ? 'is-active' : ''}" data-action="set-sex" data-sex="F">Female</button>
            </div>
          </div>
        </div>

        ${
          patient.sex === 'F'
            ? `<div class="preg-row">
                 <span class="preg-label">Chance of pregnancy:</span>
                 <div class="seg-control">
                   <button type="button" class="seg-btn ${patient.pregnancy === 'no' ? 'is-active' : ''}" data-action="set-pregnancy" data-val="no">No</button>
                   <button type="button" class="seg-btn ${patient.pregnancy === 'yes' ? 'is-active' : ''}" data-action="set-pregnancy" data-val="yes">Yes</button>
                   <button type="button" class="seg-btn ${patient.pregnancy === 'pregnant' ? 'is-active' : ''}" data-action="set-pregnancy" data-val="pregnant">Pregnant</button>
                 </div>
               </div>`
            : ''
        }
      </section>

      <!-- Chief Complaint + Duration + Associated Symptoms -->
      <section class="card cc-card">
        <div class="card-head">
          <h2>${iconHtml('clipboard-list', 'icon-sm')} Chief Complaint & Onset</h2>
        </div>

        <label class="select-wrapper">
          <select id="cc-select" data-action="set-cc" aria-label="Select Chief Complaint">
            <option value="">-- Choose Adult Chief Complaint --</option>
            ${CHIEF_COMPLAINTS.map((c) => `<option value="${escHtml(c.id)}" ${patient.chiefComplaint === c.id ? 'selected' : ''}>${escHtml(c.label)}</option>`).join('')}
          </select>
        </label>

        <div class="duration-row">
          <span class="sub-label-inline">How long:</span>
          <div class="chip-grid compact">
            ${DURATIONS.map((d) => {
              const active = patient.duration === d.id;
              return `<button type="button" class="toggle-chip sm ${active ? 'is-active' : ''}" data-action="set-duration" data-id="${escHtml(d.id)}">${escHtml(d.label)}</button>`;
            }).join('')}
            <input type="text" class="dur-custom-input" placeholder="Custom (e.g. 4 hrs)" maxlength="24" value="${escHtml(patient.customDuration)}" data-patient-input="customDuration">
          </div>
        </div>

        ${
          ccObj
            ? `<div class="symptoms-block">
                 <span class="sub-label">Key Symptoms & Red Flags (${escHtml(ccObj.label)})</span>
                 <div class="chip-grid">
                   ${visibleCcSymptoms
                     .map((s) => {
                       const active = (patient.symptoms || []).includes(s.id);
                       return `<button type="button" class="toggle-chip ${active ? 'is-active' : ''}" data-action="toggle-multi" data-path="symptoms" data-id="${escHtml(s.id)}">${escHtml(getOptionLabel(s, patient.sex))}</button>`;
                     })
                     .join('')}
                 </div>
               </div>`
            : ''
        }

        ${
          extraSelectedSymptoms.length > 0
            ? `<div class="added-symptoms-block">
                 <span class="sub-label">Additional Selected Symptoms</span>
                 <div class="chip-grid">
                   ${extraSelectedSymptoms
                     .map(
                       (s) =>
                         `<button type="button" class="toggle-chip is-active" data-action="toggle-multi" data-path="symptoms" data-id="${escHtml(s.id)}">${escHtml(getOptionLabel(s, patient.sex))} &times;</button>`
                     )
                     .join('')}
                 </div>
               </div>`
            : ''
        }

        <div class="symptom-search-block">
          <span class="sub-label">Add Symptom From Any System</span>
          <div class="symptom-search-wrap">
            <input
              type="search"
              id="symptom-search-input"
              class="symptom-search-input"
              placeholder="Search all symptoms (e.g. photophobia, burning micturition, melena...)"
              autocomplete="off"
              value="${escHtml(uiState.symptomQuery || '')}"
              data-symptom-search="1"
            >
            <div id="symptom-suggestions" class="symptom-suggestions">
              ${renderSymptomSuggestionsHtml(uiState.symptomQuery || '', patient.symptoms || [], patient.sex)}
            </div>
          </div>
        </div>
      </section>

      <!-- Vitals -->
      <section class="card vitals-card">
        <div class="card-head">
          <h2>${iconHtml('heart-pulse', 'icon-sm')} Vitals (Unselected = Normal)</h2>
          <span class="si-badge ${phys.shockIndex >= 1 || phys.shockIndexEstimated ? 'is-alert' : ''}" id="si-live-badge">
            ${phys.shockIndex !== null ? `SI ${phys.shockIndex}` : phys.shockIndexEstimated ? 'High Shock Risk' : 'Normal Hemodynamics'}
          </span>
        </div>

        <div class="vitals-stack">
          ${VITALS_CONFIG.map((cfg) => renderVitalRow(cfg, patient.vitals[cfg.key], uiState.openNumericVitals)).join('')}
        </div>
      </section>

      <!-- Collapsible Exam & Labs Accordions -->
      <div class="accordions-stack">
        ${orderedSections
          .map((sec) => {
            const isOpen = Boolean(uiState.openSections[sec.key]);
            const isPriority = prioritySet.has(sec.key);
            return `
              <section class="accordion-card ${isOpen ? 'is-open' : ''}">
                <button type="button" class="accordion-header" data-action="toggle-section" data-section="${escHtml(sec.key)}" aria-expanded="${isOpen}">
                  <div class="acc-title-wrap">
                    ${iconHtml(sec.icon, 'icon-sm')}
                    <span class="acc-title">${escHtml(sec.title)}</span>
                    ${isPriority ? '<span class="priority-tag">Priority</span>' : ''}
                  </div>
                  <div class="acc-right">
                    <span class="mini-status ${sec.status.cls}">${escHtml(sec.status.text)}</span>
                    ${iconHtml(isOpen ? 'chevron-down' : 'chevron-right', 'icon-sm')}
                  </div>
                </button>
                ${isOpen ? `<div class="accordion-body">${renderSectionBody(sec.key)}</div>` : ''}
              </section>
            `;
          })
          .join('')}
      </div>

      <div class="pane-footer-cta">
        <button type="button" class="primary-btn full-width" data-action="switch-pane" data-pane="1">
          <span>View Differentials</span>
          ${iconHtml('arrow-left-right', 'icon-sm')}
        </button>
      </div>
    </div>
  `;
}
