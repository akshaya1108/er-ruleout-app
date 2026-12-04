import { BED_NUMBERS, CHIEF_COMPLAINTS, isOptionVisibleForSex, VITALS_CONFIG } from './data/clinical-options.js';
import {
  buildAnonymizedSummary,
  classifyVitalNumber,
  createDefaultPatient
} from './engine/physiology.js';
import { evaluateDifferentials } from './engine/scorer.js';
import { renderDDPane } from './ui/dd-pane.js';
import { renderDiseaseModal } from './ui/detail-modal.js';
import { escHtml, getNextAvailableBed } from './ui/icons.js';
import { renderInputPane, renderSymptomSuggestionsHtml } from './ui/input-pane.js';
import { renderBedsModal, renderTopHeader } from './ui/patient-bar.js';

const STORAGE_KEY = 'er_ruleout_state_v1';
const MAX_PATIENTS = BED_NUMBERS.length;

const SYMPTOM_BY_ID = new Map();
CHIEF_COMPLAINTS.forEach((cc) => {
  cc.symptoms.forEach((sym) => {
    if (!SYMPTOM_BY_ID.has(sym.id)) SYMPTOM_BY_ID.set(sym.id, sym);
  });
});

const appState = {
  patients: [],
  activeId: null,
  sortBy: 'severity',
  activePane: 0,
  uiState: {
    openSections: {},
    openNumericVitals: {},
    forceShowAbdGrid: false,
    showBedsModal: false,
    showRuledOut: false,
    openDiseaseId: null,
    symptomQuery: ''
  },
  aiState: {
    loading: false,
    error: null
  },
  undoSnapshot: null
};

function loadStore() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.patients) && parsed.patients.length > 0) {
        appState.patients = parsed.patients.slice(0, MAX_PATIENTS);
        appState.activeId = parsed.activeId || appState.patients[0].id;
        appState.sortBy = parsed.sortBy === 'likelihood' ? 'likelihood' : 'severity';
        if (!appState.patients.some((p) => p.id === appState.activeId)) {
          appState.activeId = appState.patients[0].id;
        }
        return;
      }
    }
  } catch (err) {
    console.warn('Could not load saved beds:', err);
  }
  const initial = createDefaultPatient('Bed 1');
  appState.patients = [initial];
  appState.activeId = initial.id;
}

function saveStore() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        patients: appState.patients,
        activeId: appState.activeId,
        sortBy: appState.sortBy
      })
    );
  } catch (err) {
    console.warn('Could not persist beds:', err);
  }
}

function getActivePatient() {
  return appState.patients.find((p) => p.id === appState.activeId) || appState.patients[0];
}

function setNestedArrayToggle(obj, path, id) {
  const parts = path.split('.');
  let ref = obj;
  for (let i = 0; i < parts.length - 1; i += 1) {
    ref = ref[parts[i]];
  }
  const key = parts[parts.length - 1];
  const arr = Array.isArray(ref[key]) ? ref[key] : [];
  if (arr.includes(id)) {
    ref[key] = arr.filter((x) => x !== id);
  } else {
    ref[key] = [...arr, id];
  }
}

const dom = {
  header: document.getElementById('top-header'),
  track: document.getElementById('swipe-track'),
  paneInput: document.getElementById('pane-input'),
  paneDD: document.getElementById('pane-dd'),
  modalRoot: document.getElementById('modal-root'),
  toastRoot: document.getElementById('toast-root')
};

let toastTimer = null;
function showToast(message, withUndo = false) {
  if (!dom.toastRoot) return;
  if (toastTimer) clearTimeout(toastTimer);
  dom.toastRoot.innerHTML = `
    <div class="toast-banner">
      <span>${escHtml(message)}</span>
      ${withUndo ? '<button type="button" class="toast-undo-btn" data-action="undo-action">Undo</button>' : ''}
    </div>
  `;
  toastTimer = setTimeout(() => {
    dom.toastRoot.innerHTML = '';
    appState.undoSnapshot = null;
  }, 5500);
}

function renderAll({ skipInputPaneRebuild = false } = {}) {
  const patient = getActivePatient();
  patient.updatedAt = Date.now();
  saveStore();

  const evalResult = evaluateDifferentials(patient, appState.sortBy);

  dom.header.innerHTML = renderTopHeader({
    patient,
    patients: appState.patients,
    counts: evalResult.counts,
    phys: evalResult.phys,
    activePane: appState.activePane
  });

  if (!skipInputPaneRebuild) {
    const prevScroll = dom.paneInput.scrollTop;
    dom.paneInput.innerHTML = renderInputPane({
      patient,
      patients: appState.patients,
      phys: evalResult.phys,
      uiState: appState.uiState
    });
    dom.paneInput.scrollTop = prevScroll;
  } else {
    syncLiveInlineBadges(patient, evalResult.phys);
  }

  const prevDDScroll = dom.paneDD.scrollTop;
  dom.paneDD.innerHTML = renderDDPane({
    patient,
    evalResult,
    sortBy: appState.sortBy,
    aiState: appState.aiState,
    uiState: appState.uiState
  });
  dom.paneDD.scrollTop = prevDDScroll;

  renderModals(patient, evalResult);
}

function syncLiveInlineBadges(patient, phys) {
  // Update vital block badges and active pill highlights without replacing inputs
  VITALS_CONFIG.forEach((cfg) => {
    const block = dom.paneInput.querySelector(`[data-vital-block="${cfg.key}"]`);
    if (!block) return;
    const vs = patient.vitals[cfg.key];
    const numBucket =
      cfg.type === 'bp'
        ? classifyVitalNumber('bp', vs.sbp, vs.dbp)
        : classifyVitalNumber(cfg.key, vs.value);
    const activeBucket = numBucket || vs.bucket;
    const statusEl = block.querySelector(`[data-vital-status="${cfg.key}"]`);
    if (statusEl) {
      if (activeBucket) {
        const matched = cfg.buckets.find((b) => b.id === activeBucket);
        statusEl.textContent = matched ? matched.label : activeBucket;
        statusEl.className = `mini-status ${matched?.level === 'normal' ? 'status-confirmed' : `status-${matched?.level || 'warn'}`}`;
      } else {
        statusEl.textContent = 'Assumed Normal';
        statusEl.className = 'mini-status status-assumed';
      }
    }
    block.querySelectorAll('.vital-pill').forEach((btn) => {
      btn.classList.toggle('is-selected', btn.dataset.bucket === activeBucket);
    });
  });

  const siBadge = dom.paneInput.querySelector('#si-live-badge');
  if (siBadge) {
    siBadge.textContent =
      phys.shockIndex !== null
        ? `SI ${phys.shockIndex}`
        : phys.shockIndexEstimated
        ? 'High Shock Risk'
        : 'Normal Hemodynamics';
    siBadge.classList.toggle('is-alert', Boolean(phys.shockIndex >= 1 || phys.shockIndexEstimated));
  }

  const abgInterp = dom.paneInput.querySelector('#abg-interp-live');
  if (abgInterp) {
    if (phys.abgSummary) {
      abgInterp.innerHTML = `<strong>Auto VBG/ABG:</strong> ${escHtml(phys.abgSummary)}`;
      abgInterp.classList.add('is-visible');
    } else {
      abgInterp.innerHTML = '';
      abgInterp.classList.remove('is-visible');
    }
  }
}

function renderModals(patient, evalResult) {
  if (appState.uiState.showBedsModal) {
    dom.modalRoot.innerHTML = renderBedsModal({
      patients: appState.patients,
      activeId: appState.activeId,
      evaluateFn: (p) => evaluateDifferentials(p, appState.sortBy)
    });
    return;
  }

  if (appState.uiState.openDiseaseId) {
    const disease = (evalResult.allResults || evalResult.results).find(
      (r) => r.id === appState.uiState.openDiseaseId
    );
    if (disease) {
      dom.modalRoot.innerHTML = renderDiseaseModal({ disease, patient });
      return;
    }
    appState.uiState.openDiseaseId = null;
  }

  dom.modalRoot.innerHTML = '';
}

let scrollRaf = null;
let programmaticScroll = null;

function syncActivePaneTabs(paneIndex) {
  const tabs = dom.header.querySelectorAll('.pane-tab[data-pane]');
  if (!tabs.length) return false;
  tabs.forEach((btn) => {
    const isAct = Number(btn.dataset.pane) === paneIndex;
    btn.classList.toggle('is-active', isAct);
    btn.setAttribute('aria-selected', String(isAct));
  });
  return true;
}

function clearProgrammaticScroll() {
  if (programmaticScroll?.timer) clearTimeout(programmaticScroll.timer);
  programmaticScroll = null;
}

function scrollToPane(paneIndex, smooth = true) {
  appState.activePane = paneIndex;
  if (!syncActivePaneTabs(paneIndex)) {
    const patient = getActivePatient();
    const evalResult = evaluateDifferentials(patient, appState.sortBy);
    dom.header.innerHTML = renderTopHeader({
      patient,
      patients: appState.patients,
      counts: evalResult.counts,
      phys: evalResult.phys,
      activePane: appState.activePane
    });
  }
  const width = dom.track.clientWidth || 1;
  const targetLeft = paneIndex * width;
  clearProgrammaticScroll();
  if (smooth && Math.abs(dom.track.scrollLeft - targetLeft) > 4) {
    programmaticScroll = {
      pane: paneIndex,
      targetLeft,
      timer: setTimeout(clearProgrammaticScroll, 650)
    };
  }
  dom.track.scrollTo({
    left: targetLeft,
    behavior: smooth ? 'smooth' : 'auto'
  });
}

async function runGeminiConsult() {
  const patient = getActivePatient();
  const evalResult = evaluateDifferentials(patient, appState.sortBy);

  if (!navigator.onLine) {
    appState.aiState = {
      loading: false,
      error: 'You appear to be offline. The offline rule-out list above works without internet; retry AI Consult when connected.'
    };
    renderAll({ skipInputPaneRebuild: true });
    return;
  }

  appState.aiState = { loading: true, error: null };
  renderAll({ skipInputPaneRebuild: true });

  try {
    const summary = buildAnonymizedSummary(patient, evalResult.phys);
    const localTopDifferentials = evalResult.results.slice(0, 6).map((d) => ({
      name: d.name,
      severity: d.severity,
      likelihoodLabel: d.likelihoodLabel
    }));

    const resp = await fetch('/api/consult', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        clinicalSummary: summary,
        localTopDifferentials
      })
    });

    const data = await resp.json().catch(() => ({}));
    if (!resp.ok) {
      const msg = [data.error, data.details].filter(Boolean).join(' — ');
      throw new Error(msg || `Server error (${resp.status})`);
    }

    patient.aiConsult = data.consult;
    appState.aiState = { loading: false, error: null };
    renderAll({ skipInputPaneRebuild: true });
  } catch (err) {
    appState.aiState = {
      loading: false,
      error: err?.message || 'Unable to reach /api/consult. Ensure GEMINI_API_KEY is configured in Vercel.'
    };
    renderAll({ skipInputPaneRebuild: true });
  }
}

function handleAction(actionEl, event) {
  const action = actionEl.dataset.action;
  const patient = getActivePatient();

  switch (action) {
    case 'switch-pane': {
      const targetPane = Number(actionEl.dataset.pane || 0);
      scrollToPane(targetPane, true);
      break;
    }

    case 'open-beds': {
      appState.uiState.showBedsModal = true;
      renderAll({ skipInputPaneRebuild: true });
      break;
    }

    case 'close-beds-modal': {
      if (event.target.classList.contains('modal-backdrop') || actionEl.closest('.close-circle-btn')) {
        appState.uiState.showBedsModal = false;
        renderAll({ skipInputPaneRebuild: true });
      }
      break;
    }

    case 'create-bed': {
      if (appState.patients.length >= MAX_PATIENTS) return;
      const bedNoInput = document.getElementById('new-bed-no');
      const ageInput = document.getElementById('new-bed-age');
      const sexSelect = document.getElementById('new-bed-sex');
      const selectedBed = (bedNoInput?.value || '').trim();
      const isTaken = appState.patients.some((p) => (p.bedNo || '').trim() === selectedBed);
      const chosenBed =
        selectedBed && !isTaken
          ? selectedBed
          : getNextAvailableBed(appState.patients) || `Bed ${appState.patients.length + 1}`;
      const newPt = createDefaultPatient(chosenBed);
      newPt.age = ageInput?.value || '';
      newPt.sex = sexSelect?.value === 'F' ? 'F' : 'M';
      appState.patients.unshift(newPt);
      appState.activeId = newPt.id;
      appState.uiState.showBedsModal = false;
      appState.uiState.openSections = {};
      appState.uiState.openNumericVitals = {};
      appState.uiState.forceShowAbdGrid = false;
      appState.uiState.symptomQuery = '';
      appState.aiState = { loading: false, error: null };
      renderAll();
      scrollToPane(0, false);
      break;
    }

    case 'select-bed': {
      const id = actionEl.dataset.bedId;
      if (appState.patients.some((p) => p.id === id)) {
        appState.activeId = id;
        appState.uiState.showBedsModal = false;
        appState.uiState.showRuledOut = false;
        appState.uiState.openSections = {};
        appState.uiState.openNumericVitals = {};
        appState.uiState.forceShowAbdGrid = false;
        appState.uiState.symptomQuery = '';
        appState.aiState = { loading: false, error: null };
        renderAll();
      }
      break;
    }

    case 'delete-bed': {
      const id = actionEl.dataset.bedId;
      const target = appState.patients.find((p) => p.id === id);
      if (!target) return;

      appState.undoSnapshot = {
        type: 'beds',
        patients: JSON.parse(JSON.stringify(appState.patients)),
        activeId: appState.activeId
      };

      appState.patients = appState.patients.filter((p) => p.id !== id);
      if (appState.patients.length === 0) {
        const fresh = createDefaultPatient('Bed 1');
        appState.patients = [fresh];
        appState.activeId = fresh.id;
      } else if (appState.activeId === id) {
        appState.activeId = appState.patients[0].id;
      }
      renderAll();
      showToast(`Discharged ${target.bedNo || 'patient'}`, true);
      break;
    }

    case 'reset-patient': {
      appState.undoSnapshot = {
        type: 'beds',
        patients: JSON.parse(JSON.stringify(appState.patients)),
        activeId: appState.activeId
      };
      const fresh = createDefaultPatient(patient.bedNo || 'Bed 1');
      fresh.id = patient.id;
      const idx = appState.patients.findIndex((p) => p.id === patient.id);
      if (idx !== -1) appState.patients[idx] = fresh;
      appState.uiState.openSections = {};
      appState.uiState.openNumericVitals = {};
      appState.uiState.forceShowAbdGrid = false;
      appState.uiState.symptomQuery = '';
      appState.aiState = { loading: false, error: null };
      renderAll();
      showToast(`Cleared ${fresh.bedNo}`, true);
      break;
    }

    case 'undo-action': {
      if (appState.undoSnapshot?.type === 'beds') {
        appState.patients = appState.undoSnapshot.patients;
        appState.activeId = appState.undoSnapshot.activeId;
        appState.undoSnapshot = null;
        dom.toastRoot.innerHTML = '';
        renderAll();
      }
      break;
    }

    case 'set-sex': {
      const sex = actionEl.dataset.sex === 'F' ? 'F' : 'M';
      patient.sex = sex;
      if (sex === 'M') {
        patient.pregnancy = 'no';
        patient.pvPrPo.pv = [];
      } else {
        patient.pvPrPo.pr = (patient.pvPrPo.pr || []).filter((id) => id !== 'pr_prostate_tender');
      }
      patient.symptoms = (patient.symptoms || []).filter((id) => {
        const sym = SYMPTOM_BY_ID.get(id);
        return !sym || isOptionVisibleForSex(sym, sex);
      });
      renderAll();
      break;
    }

    case 'set-pregnancy': {
      patient.pregnancy = actionEl.dataset.val || 'no';
      renderAll();
      break;
    }

    case 'set-duration': {
      const id = actionEl.dataset.id;
      patient.duration = patient.duration === id ? '' : id;
      renderAll();
      break;
    }

    case 'set-vital-bucket': {
      const vital = actionEl.dataset.vital;
      const bucket = actionEl.dataset.bucket;
      const target = patient.vitals[vital];
      if (!target) return;
      const currentNumBucket =
        vital === 'bp'
          ? classifyVitalNumber('bp', target.sbp, target.dbp)
          : classifyVitalNumber(vital, target.value);
      const effective = currentNumBucket || target.bucket;

      // Clear exact numbers when tapping a bucket so user's tap takes precedence
      if (vital === 'bp') {
        target.sbp = '';
        target.dbp = '';
      } else {
        target.value = '';
      }
      target.bucket = effective === bucket ? null : bucket;
      renderAll();
      break;
    }

    case 'toggle-vital-num': {
      const vital = actionEl.dataset.vital;
      appState.uiState.openNumericVitals[vital] = !appState.uiState.openNumericVitals[vital];
      renderAll();
      break;
    }

    case 'set-o2-mode': {
      patient.vitals.spo2.o2Mode = actionEl.dataset.mode || 'ra';
      renderAll();
      break;
    }

    case 'toggle-section': {
      const sec = actionEl.dataset.section;
      appState.uiState.openSections[sec] = !appState.uiState.openSections[sec];
      renderAll();
      break;
    }

    case 'confirm-normal': {
      const sec = actionEl.dataset.section;
      if (sec === 'ecg') {
        patient.ecg.rhythm = 'sinus';
        patient.ecg.findings = [];
        patient.ecg.confirmedNormal = true;
      } else if (sec === 'general') {
        patient.general.piccle = [];
        patient.general.eyes = [];
        patient.general.skin = [];
        patient.general.confirmedNormal = true;
      } else if (sec === 'respCvs') {
        patient.respCvs.resp = [];
        patient.respCvs.cvs = [];
        patient.respCvs.confirmedNormal = true;
      } else if (sec === 'neuro') {
        patient.neuro.gcsE = 4;
        patient.neuro.gcsV = 5;
        patient.neuro.gcsM = 6;
        patient.neuro.findings = [];
        patient.neuro.confirmedNormal = true;
      } else if (sec === 'abdomen') {
        patient.abdomen.findings = [];
        patient.abdomen.grid = [];
        patient.abdomen.confirmedNormal = true;
        appState.uiState.forceShowAbdGrid = false;
      }
      renderAll();
      break;
    }

    case 'set-rhythm': {
      const id = actionEl.dataset.id;
      if (id === 'sinus') {
        patient.ecg.rhythm = patient.ecg.rhythm === 'sinus' ? null : 'sinus';
        patient.ecg.confirmedNormal = patient.ecg.rhythm === 'sinus';
      } else {
        patient.ecg.rhythm = patient.ecg.rhythm === id ? null : id;
        patient.ecg.confirmedNormal = false;
      }
      renderAll();
      break;
    }

    case 'toggle-eye': {
      const id = actionEl.dataset.id;
      if (actionEl.dataset.normal === '1') {
        patient.general.eyes = [];
        patient.general.confirmedNormal = true;
      } else {
        patient.general.confirmedNormal = false;
        setNestedArrayToggle(patient, 'general.eyes', id);
      }
      renderAll();
      break;
    }

    case 'toggle-resp': {
      const id = actionEl.dataset.id;
      if (actionEl.dataset.normal === '1') {
        patient.respCvs.resp = [];
        if ((patient.respCvs.cvs || []).length === 0) patient.respCvs.confirmedNormal = true;
      } else {
        patient.respCvs.confirmedNormal = false;
        setNestedArrayToggle(patient, 'respCvs.resp', id);
      }
      renderAll();
      break;
    }

    case 'toggle-cvs': {
      const id = actionEl.dataset.id;
      if (actionEl.dataset.normal === '1') {
        patient.respCvs.cvs = [];
        if ((patient.respCvs.resp || []).length === 0) patient.respCvs.confirmedNormal = true;
      } else {
        patient.respCvs.confirmedNormal = false;
        setNestedArrayToggle(patient, 'respCvs.cvs', id);
      }
      renderAll();
      break;
    }

    case 'set-gcs': {
      const axis = actionEl.dataset.axis;
      const val = Number(actionEl.dataset.val);
      patient.neuro[axis] = val;
      if (patient.neuro.gcsE === 4 && patient.neuro.gcsV === 5 && patient.neuro.gcsM === 6 && patient.neuro.findings.length === 0) {
        patient.neuro.confirmedNormal = true;
      } else {
        patient.neuro.confirmedNormal = false;
      }
      renderAll();
      break;
    }

    case 'toggle-neuro': {
      const id = actionEl.dataset.id;
      if (actionEl.dataset.normal === '1') {
        patient.neuro.findings = [];
        if (patient.neuro.gcsE === 4 && patient.neuro.gcsV === 5 && patient.neuro.gcsM === 6) {
          patient.neuro.confirmedNormal = true;
        }
      } else {
        patient.neuro.confirmedNormal = false;
        setNestedArrayToggle(patient, 'neuro.findings', id);
      }
      renderAll();
      break;
    }

    case 'toggle-abdomen': {
      const id = actionEl.dataset.id;
      if (actionEl.dataset.normal === '1') {
        patient.abdomen.findings = [];
        patient.abdomen.grid = [];
        patient.abdomen.confirmedNormal = true;
        appState.uiState.forceShowAbdGrid = false;
      } else {
        patient.abdomen.confirmedNormal = false;
        setNestedArrayToggle(patient, 'abdomen.findings', id);
      }
      renderAll();
      break;
    }

    case 'show-abd-grid': {
      appState.uiState.forceShowAbdGrid = true;
      renderAll();
      break;
    }

    case 'toggle-multi': {
      const path = actionEl.dataset.path;
      const id = actionEl.dataset.id;
      if (path.startsWith('general.')) patient.general.confirmedNormal = false;
      if (path.startsWith('ecg.')) patient.ecg.confirmedNormal = false;
      if (path.startsWith('abdomen.')) patient.abdomen.confirmedNormal = false;
      setNestedArrayToggle(patient, path, id);
      renderAll();
      break;
    }

    case 'add-searched-symptom': {
      const id = actionEl.dataset.id;
      if (!id) break;
      if (!Array.isArray(patient.symptoms)) patient.symptoms = [];
      if (!patient.symptoms.includes(id)) {
        patient.symptoms = [...patient.symptoms, id];
      }
      appState.uiState.symptomQuery = '';
      renderAll();
      break;
    }

    case 'set-sort': {
      appState.sortBy = actionEl.dataset.sort === 'likelihood' ? 'likelihood' : 'severity';
      renderAll({ skipInputPaneRebuild: true });
      break;
    }

    case 'open-disease': {
      appState.uiState.openDiseaseId = actionEl.dataset.diseaseId;
      renderAll({ skipInputPaneRebuild: true });
      break;
    }

    case 'rule-out-dd':
    case 'rule-out-dd-modal': {
      const id = actionEl.dataset.diseaseId;
      if (!id) break;
      appState.undoSnapshot = {
        type: 'beds',
        patients: JSON.parse(JSON.stringify(appState.patients)),
        activeId: appState.activeId
      };
      if (!Array.isArray(patient.ruledOutIds)) patient.ruledOutIds = [];
      if (!patient.ruledOutIds.includes(id)) {
        patient.ruledOutIds = [...patient.ruledOutIds, id];
      }
      if (action === 'rule-out-dd-modal') {
        appState.uiState.openDiseaseId = null;
      }
      renderAll({ skipInputPaneRebuild: true });
      showToast('Marked as ruled out', true);
      break;
    }

    case 'restore-dd':
    case 'restore-dd-modal': {
      const id = actionEl.dataset.diseaseId;
      if (!id) break;
      patient.ruledOutIds = (patient.ruledOutIds || []).filter((x) => x !== id);
      if (action === 'restore-dd-modal') {
        appState.uiState.openDiseaseId = null;
      }
      renderAll({ skipInputPaneRebuild: true });
      break;
    }

    case 'toggle-ruled-out-list': {
      appState.uiState.showRuledOut = !appState.uiState.showRuledOut;
      renderAll({ skipInputPaneRebuild: true });
      break;
    }

    case 'close-disease-modal': {
      if (event.target.classList.contains('modal-backdrop') || actionEl.closest('.close-circle-btn')) {
        appState.uiState.openDiseaseId = null;
        renderAll({ skipInputPaneRebuild: true });
      }
      break;
    }

    case 'run-ai-consult': {
      runGeminiConsult();
      break;
    }

    case 'clear-ai': {
      patient.aiConsult = null;
      appState.aiState = { loading: false, error: null };
      renderAll({ skipInputPaneRebuild: true });
      break;
    }

    default:
      break;
  }
}

document.addEventListener('click', (event) => {
  const actionEl = event.target.closest('[data-action]');
  if (!actionEl) return;
  if (actionEl.dataset.action === 'toggle-workup') return;
  handleAction(actionEl, event);
});

document.addEventListener('change', (event) => {
  const target = event.target;
  const patient = getActivePatient();

  if (target.dataset.action === 'set-bed-no') {
    const nextBed = (target.value || '').trim();
    const usedByOther = appState.patients.some((p) => p.id !== patient.id && (p.bedNo || '').trim() === nextBed);
    if (!nextBed || usedByOther) {
      target.value = patient.bedNo;
      return;
    }
    patient.bedNo = nextBed;
    renderAll();
    return;
  }

  if (target.dataset.action === 'set-cc') {
    const prevCC = patient.chiefComplaint;
    patient.chiefComplaint = target.value;
    if (prevCC && prevCC !== target.value) {
      patient.symptoms = [];
    }
    appState.uiState.symptomQuery = '';
    renderAll();
    return;
  }

  if (target.dataset.action === 'toggle-workup') {
    const diseaseId = target.dataset.diseaseId;
    const itemKey = target.dataset.itemKey;
    if (!patient.checkedWorkups) patient.checkedWorkups = {};
    const list = patient.checkedWorkups[diseaseId] || [];
    if (target.checked) {
      if (!list.includes(itemKey)) patient.checkedWorkups[diseaseId] = [...list, itemKey];
    } else {
      patient.checkedWorkups[diseaseId] = list.filter((k) => k !== itemKey);
    }
    renderAll({ skipInputPaneRebuild: true });
  }
});

document.addEventListener('input', (event) => {
  const target = event.target;
  const patient = getActivePatient();

  if (target.dataset.symptomSearch) {
    appState.uiState.symptomQuery = target.value;
    const box = document.getElementById('symptom-suggestions');
    if (box) {
      box.innerHTML = renderSymptomSuggestionsHtml(target.value, patient.symptoms || [], patient.sex);
    }
    return;
  }

  if (target.dataset.patientInput) {
    const field = target.dataset.patientInput;
    patient[field] = target.value;
    renderAll({ skipInputPaneRebuild: true });
    return;
  }

  if (target.dataset.vitalInput) {
    const [vitalKey, prop] = target.dataset.vitalInput.split('.');
    patient.vitals[vitalKey][prop] = target.value;
    if (target.value !== '') {
      patient.vitals[vitalKey].bucket = null;
    }
    renderAll({ skipInputPaneRebuild: true });
    return;
  }

  if (target.dataset.abgInput) {
    const field = target.dataset.abgInput;
    patient.vbgAbg.values[field] = target.value;
    renderAll({ skipInputPaneRebuild: true });
  }
});

document.addEventListener('keydown', (event) => {
  const target = event.target;
  if (!target?.dataset?.symptomSearch) return;
  if (event.key === 'Enter') {
    const firstBtn = document.querySelector('#symptom-suggestions .symptom-suggestion-btn');
    if (firstBtn) {
      event.preventDefault();
      handleAction(firstBtn, event);
    }
  } else if (event.key === 'Escape') {
    appState.uiState.symptomQuery = '';
    target.value = '';
    const box = document.getElementById('symptom-suggestions');
    if (box) box.innerHTML = '';
  }
});

// Sync horizontal scroll-snap swipe position with tab indicator without flickering during smooth tab transitions
dom.track.addEventListener('pointerdown', clearProgrammaticScroll, { passive: true });
dom.track.addEventListener('touchstart', clearProgrammaticScroll, { passive: true });
dom.track.addEventListener('scrollend', clearProgrammaticScroll, { passive: true });

dom.track.addEventListener('scroll', () => {
  if (scrollRaf) cancelAnimationFrame(scrollRaf);
  scrollRaf = requestAnimationFrame(() => {
    if (programmaticScroll) {
      if (Math.abs(dom.track.scrollLeft - programmaticScroll.targetLeft) <= 4) {
        clearProgrammaticScroll();
      } else {
        return;
      }
    }
    const width = dom.track.clientWidth || 1;
    const nextPane = dom.track.scrollLeft >= width * 0.5 ? 1 : 0;
    if (nextPane !== appState.activePane) {
      appState.activePane = nextPane;
      syncActivePaneTabs(nextPane);
    }
  });
});

// Prevent iOS Safari pinch gestures from zooming the PWA viewport
['gesturestart', 'gesturechange', 'gestureend'].forEach((evt) => {
  document.addEventListener(evt, (e) => e.preventDefault(), { passive: false });
});

// Register offline PWA service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((err) => {
      console.warn('Service worker registration failed:', err);
    });
  });
}

loadStore();
renderAll();
