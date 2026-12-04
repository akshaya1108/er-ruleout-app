const SYMPTOM_EQUIVALENTS = [
  ['dys_burning', 'fev_dysuria', 'abd_dysuria', 'flk_dysuria'],
  ['ha_photophobia', 'fev_photophobia'],
  ['ha_neck_pain', 'ver_neck_pain', 'tr_neck_pain'],
  ['abd_missed_menses', 'dys_missed_menses', 'pre_missed_menses', 'vom_missed_menses'],
  ['abd_vomit', 'ams_vomit', 'ha_vomit', 'nd_vomiting', 'ver_vomiting'],
  ['abd_nausea', 'ha_nausea'],
  ['cp_hemoptysis', 'sob_hemoptysis'],
  ['cp_pleuritic', 'sob_pleuritic', 'lp_pleuritic'],
  ['cp_radiate_back', 'abd_radiate_back'],
  ['abd_jaundice', 'fev_jaundice', 'vom_jaundice'],
  ['ams_headache', 'fev_headache', 'nd_severe_headache', 'ver_headache', 'vom_headache'],
  ['sob_chronic_tb', 'fev_chronic_cough'],
  ['sob_night_sweats', 'fev_night_sweats'],
  ['sob_weight_loss', 'fev_weight_loss'],
  ['sob_salivation', 'ams_op_salivation'],
  ['sob_pesticide', 'ams_pesticide'],
  ['sob_polyuria', 'ams_polyuria', 'vom_polyuria'],
  ['sob_allergen', 'ana_allergen', 'rsh_allergen'],
  ['sob_throat_tight', 'ana_throat_tight'],
  ['ana_wheeze', 'sob_wheeze_hx'],
  ['ana_hives', 'rsh_hives'],
  ['rsh_eschar', 'fev_eschar'],
  ['rsh_fever', 'ana_fever', 'bp_fever', 'dia_fever', 'dys_fever', 'flk_fever'],
  ['bp_saddle', 'nd_saddle'],
  ['bp_urinary_retention', 'nd_urinary_retention', 'abd_urinary_retention', 'dys_retention'],
  ['bp_leg_weakness', 'nd_limb_weakness', 'ver_limb_weakness'],
  ['ver_spinning', 'nd_vertigo'],
  ['ver_ataxia', 'nd_ataxia'],
  ['ver_diplopia', 'nd_diplopia'],
  ['ver_dysarthria', 'nd_dysarthria'],
  ['ver_dysphagia', 'nd_dysphagia'],
  ['syn_melena', 'pre_melena', 'gib_melena'],
  ['syn_bleed', 'pre_bleed'],
  ['syn_chest_pain', 'pre_chest_pain', 'palp_chest_pain'],
  ['syn_sob', 'pre_sob', 'lp_sob'],
  ['syn_palpitations', 'pre_palpitations'],
  ['syn_postural', 'pre_orthostatic'],
  ['ams_missed_dialysis', 'palp_missed_dialysis'],
  ['ams_oliguria', 'palp_oliguria', 'vom_oliguria', 'dia_oliguria'],
  ['abd_obstipation', 'vom_obstipation'],
  ['abd_watery_diarrhea', 'dia_watery'],
  ['abd_bloody_diarrhea', 'dia_bloody'],
  ['fev_abd_cramps', 'dia_cramps'],
  ['dys_flank', 'fev_flank_pain'],
  ['dys_hematuria', 'flk_hematuria'],
  ['lp_pain_disprop', 'rsh_pain_disprop'],
  ['nd_snakebite', 'lp_snake_bite']
];

const SYMPTOM_ALIAS_MAP = new Map();
for (const group of SYMPTOM_EQUIVALENTS) {
  for (const id of group) {
    SYMPTOM_ALIAS_MAP.set(id, group);
  }
}

export function createDefaultPatient(bedNo = 'Bed 1') {
  return {
    id: `pt_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    bedNo,
    age: '',
    sex: 'M',
    pregnancy: 'no', // 'no' | 'yes' | 'pregnant' (used when sex === 'F')
    chiefComplaint: '',
    duration: '',
    customDuration: '',
    symptoms: [],
    vitals: {
      bp: { bucket: null, sbp: '', dbp: '' },
      hr: { bucket: null, value: '' },
      rr: { bucket: null, value: '' },
      temp: { bucket: null, value: '' },
      spo2: { bucket: null, value: '', o2Mode: 'ra' },
      hgt: { bucket: null, value: '' }
    },
    ecg: {
      confirmedNormal: false,
      rhythm: null,
      findings: []
    },
    general: {
      confirmedNormal: false,
      piccle: [],
      eyes: [],
      skin: []
    },
    respCvs: {
      confirmedNormal: false,
      resp: [],
      cvs: []
    },
    neuro: {
      confirmedNormal: false,
      gcsE: 4,
      gcsV: 5,
      gcsM: 6,
      findings: []
    },
    abdomen: {
      confirmedNormal: false,
      findings: [],
      grid: []
    },
    pvPrPo: {
      pv: [],
      pr: [],
      po: []
    },
    vbgAbg: {
      quick: [],
      pocus: [],
      values: {
        ph: '',
        pco2: '',
        po2: '',
        hco3: '',
        lactate: '',
        na: '',
        k: '',
        cl: '',
        hb: ''
      }
    },
    comorbs: [],
    checkedWorkups: {},
    ruledOutIds: [],
    aiConsult: null,
    updatedAt: Date.now()
  };
}

export function classifyVitalNumber(key, v1, v2) {
  const n1 = parseFloat(v1);
  const n2 = parseFloat(v2);

  if (key === 'bp') {
    if (Number.isNaN(n1) && Number.isNaN(n2)) return null;
    if (!Number.isNaN(n1)) {
      if (n1 < 70) return 'sev_hypo';
      if (n1 < 90) return 'hypo';
      if (n1 >= 180 || (!Number.isNaN(n2) && n2 >= 120)) return 'sev_hyper';
      if (n1 >= 140 || (!Number.isNaN(n2) && n2 >= 90)) return 'hyper';
      return 'normal';
    }
    if (!Number.isNaN(n2)) {
      if (n2 >= 120) return 'sev_hyper';
      if (n2 >= 90) return 'hyper';
      if (n2 < 50) return 'hypo';
      return 'normal';
    }
  }

  if (Number.isNaN(n1)) return null;

  if (key === 'hr') {
    if (n1 < 40) return 'sev_brady';
    if (n1 < 60) return 'brady';
    if (n1 <= 100) return 'normal';
    if (n1 <= 130) return 'tachy';
    return 'sev_tachy';
  }

  if (key === 'rr') {
    if (n1 < 10) return 'brady';
    if (n1 <= 20) return 'normal';
    if (n1 <= 30) return 'tachy';
    return 'sev_tachy';
  }

  if (key === 'temp') {
    if (n1 < 95) return 'hypo';
    if (n1 <= 99.5) return 'normal';
    if (n1 < 103) return 'fever';
    return 'high_fever';
  }

  if (key === 'spo2') {
    if (n1 >= 95) return 'normal';
    if (n1 >= 90) return 'mild_hypoxia';
    if (n1 >= 85) return 'mod_hypoxia';
    return 'sev_hypoxia';
  }

  if (key === 'hgt') {
    if (n1 < 40) return 'sev_hypo';
    if (n1 < 70) return 'hypo';
    if (n1 <= 140) return 'normal';
    if (n1 <= 250) return 'high';
    return 'crit_high';
  }

  return null;
}

export function extractPhysiology(patient) {
  const tags = new Set();
  const alerts = [];

  const age = parseInt(patient.age, 10);
  if (!Number.isNaN(age)) {
    if (age >= 65) tags.add('demo:elderly');
    else if (age >= 40) tags.add('demo:middle');
    else if (age >= 18) tags.add('demo:young');
  }

  if (patient.sex === 'F') {
    tags.add('demo:female');
    if (patient.pregnancy === 'yes' || patient.pregnancy === 'pregnant') {
      tags.add('demo:preg_possible');
    }
    if (patient.pregnancy === 'pregnant') {
      tags.add('demo:pregnant');
    }
  } else {
    tags.add('demo:male');
  }

  if (patient.duration) tags.add(`dur:${patient.duration}`);
  (patient.symptoms || []).forEach((s) => {
    tags.add(`sym:${s}`);
    const group = SYMPTOM_ALIAS_MAP.get(s);
    if (group) group.forEach((alias) => tags.add(`sym:${alias}`));
  });

  // Vitals normalization
  const bpNumBucket = classifyVitalNumber('bp', patient.vitals.bp.sbp, patient.vitals.bp.dbp);
  const bpBucket = bpNumBucket || patient.vitals.bp.bucket || 'normal';
  const hrNumBucket = classifyVitalNumber('hr', patient.vitals.hr.value);
  const hrBucket = hrNumBucket || patient.vitals.hr.bucket || 'normal';
  const rrNumBucket = classifyVitalNumber('rr', patient.vitals.rr.value);
  const rrBucket = rrNumBucket || patient.vitals.rr.bucket || 'normal';
  const tempNumBucket = classifyVitalNumber('temp', patient.vitals.temp.value);
  const tempBucket = tempNumBucket || patient.vitals.temp.bucket || 'normal';
  const spo2NumBucket = classifyVitalNumber('spo2', patient.vitals.spo2.value);
  const spo2Bucket = spo2NumBucket || patient.vitals.spo2.bucket || 'normal';
  const hgtNumBucket = classifyVitalNumber('hgt', patient.vitals.hgt.value);
  const hgtBucket = hgtNumBucket || patient.vitals.hgt.bucket || 'normal';

  tags.add(`bp:${bpBucket}`);
  if (bpBucket === 'sev_hypo' || bpBucket === 'hypo') {
    tags.add('bp:any_hypo');
    alerts.push('Hypotension');
  }
  if (bpBucket === 'hyper' || bpBucket === 'sev_hyper') tags.add('bp:any_hyper');
  if (bpBucket === 'sev_hyper') alerts.push('Severe HTN');

  tags.add(`hr:${hrBucket}`);
  if (hrBucket === 'tachy' || hrBucket === 'sev_tachy') tags.add('hr:any_tachy');
  if (hrBucket === 'brady' || hrBucket === 'sev_brady') tags.add('hr:any_brady');
  if (hrBucket === 'sev_tachy' || hrBucket === 'sev_brady') alerts.push('Extreme HR');

  tags.add(`rr:${rrBucket}`);
  if (rrBucket === 'tachy' || rrBucket === 'sev_tachy') tags.add('rr:any_tachy');
  if (rrBucket === 'brady') {
    tags.add('rr:brady');
    alerts.push('Bradypnea');
  }

  tags.add(`temp:${tempBucket}`);
  if (tempBucket === 'fever' || tempBucket === 'high_fever') tags.add('temp:any_fever');
  if (tempBucket === 'hypo') alerts.push('Hypothermia');

  tags.add(`spo2:${spo2Bucket}`);
  if (spo2Bucket !== 'normal') {
    tags.add('spo2:hypoxic');
    alerts.push('Hypoxia');
  }
  const o2Mode = patient.vitals.spo2.o2Mode || 'ra';
  tags.add(`o2:${o2Mode}`);
  if (o2Mode === 'high_o2') {
    tags.add('spo2:high_o2_need');
    alerts.push('High O₂ Support');
  }

  tags.add(`hgt:${hgtBucket}`);
  if (hgtBucket === 'sev_hypo' || hgtBucket === 'hypo') {
    tags.add('hgt:any_hypo');
    alerts.push('Hypoglycemia');
  }
  if (hgtBucket === 'crit_high') {
    tags.add('hgt:crit_high');
    alerts.push('Critical Hyperglycemia');
  }

  // Derived Shock Index & MAP
  const sbpNum = parseFloat(patient.vitals.bp.sbp);
  const dbpNum = parseFloat(patient.vitals.bp.dbp);
  const hrNum = parseFloat(patient.vitals.hr.value);

  let map = null;
  if (!Number.isNaN(sbpNum) && !Number.isNaN(dbpNum)) {
    map = Math.round((sbpNum + 2 * dbpNum) / 3);
    if (map < 65) tags.add('phys:low_map');
  }

  let shockIndex = null;
  let shockIndexEstimated = false;
  if (!Number.isNaN(hrNum) && !Number.isNaN(sbpNum) && sbpNum > 0) {
    shockIndex = +(hrNum / sbpNum).toFixed(2);
    if (shockIndex >= 1.0) {
      tags.add('phys:shock_index_high');
      alerts.push(`SI ${shockIndex}`);
    }
  } else if ((bpBucket === 'hypo' || bpBucket === 'sev_hypo') && (hrBucket === 'tachy' || hrBucket === 'sev_tachy')) {
    shockIndexEstimated = true;
    tags.add('phys:shock_index_high');
    alerts.push('Shock Pattern');
  }

  if (tags.has('bp:any_hypo') || tags.has('phys:shock_index_high') || (patient.respCvs?.cvs || []).includes('cvs_crt_prolonged')) {
    tags.add('phys:shock');
  }

  // ECG & Rhythm
  if (patient.ecg?.rhythm) tags.add(`rhythm:${patient.ecg.rhythm}`);
  (patient.ecg?.findings || []).forEach((f) => tags.add(`ecg:${f}`));

  // General, PICCLE, Eyes
  (patient.general?.piccle || []).forEach((p) => tags.add(`pic:${p}`));
  (patient.general?.eyes || []).forEach((e) => tags.add(`eye:${e}`));
  (patient.general?.skin || []).forEach((s) => tags.add(`skin:${s}`));

  // Resp & CVS
  (patient.respCvs?.resp || []).forEach((r) => tags.add(`resp:${r}`));
  (patient.respCvs?.cvs || []).forEach((c) => tags.add(`cvs:${c}`));

  // Neuro & GCS
  const gcsE = Number(patient.neuro?.gcsE ?? 4);
  const gcsV = Number(patient.neuro?.gcsV ?? 5);
  const gcsM = Number(patient.neuro?.gcsM ?? 6);
  const gcsTotal = gcsE + gcsV + gcsM;
  if (gcsTotal <= 8) {
    tags.add('gcs:severe');
    tags.add('gcs:altered');
    alerts.push(`GCS ${gcsTotal}`);
  } else if (gcsTotal <= 12) {
    tags.add('gcs:moderate');
    tags.add('gcs:altered');
    alerts.push(`GCS ${gcsTotal}`);
  } else if (gcsTotal < 15) {
    tags.add('gcs:mild');
    tags.add('gcs:altered');
  }
  (patient.neuro?.findings || []).forEach((n) => tags.add(`cns:${n}`));

  // Per Abdomen + 9-Grid
  const abdFindings = patient.abdomen?.findings || [];
  abdFindings.forEach((a) => tags.add(`abd:${a}`));
  if (
    abdFindings.includes('abd_guarding') ||
    abdFindings.includes('abd_rebound') ||
    abdFindings.includes('abd_rigidity')
  ) {
    tags.add('abd:peritonism');
    alerts.push('Peritonism');
  }
  (patient.abdomen?.grid || []).forEach((g) => tags.add(`grid:${g}`));

  // PV / PR / PO
  (patient.pvPrPo?.pv || []).forEach((x) => tags.add(`pv:${x}`));
  (patient.pvPrPo?.pr || []).forEach((x) => tags.add(`pr:${x}`));
  (patient.pvPrPo?.po || []).forEach((x) => tags.add(`po:${x}`));

  // VBG / ABG quick + numeric calculation
  (patient.vbgAbg?.quick || []).forEach((q) => tags.add(`abg:${q}`));
  (patient.vbgAbg?.pocus || []).forEach((p) => tags.add(`pocus:${p}`));

  const v = patient.vbgAbg?.values || {};
  const ph = parseFloat(v.ph);
  const pco2 = parseFloat(v.pco2);
  const po2 = parseFloat(v.po2);
  const hco3 = parseFloat(v.hco3);
  const lactate = parseFloat(v.lactate);
  const na = parseFloat(v.na);
  const k = parseFloat(v.k);
  const cl = parseFloat(v.cl);
  const hb = parseFloat(v.hb);

  let anionGap = null;
  const abgFindingsText = [];

  if (!Number.isNaN(na) && !Number.isNaN(cl) && !Number.isNaN(hco3)) {
    anionGap = +(na - (cl + hco3)).toFixed(1);
    if (anionGap > 12) {
      tags.add('abg:hagma');
      tags.add('abg:abg_met_acidosis');
      abgFindingsText.push(`High Anion Gap (${anionGap})`);
    } else if (hco3 < 22) {
      tags.add('abg:nagma');
      abgFindingsText.push(`Normal AG (${anionGap})`);
    } else {
      abgFindingsText.push(`AG ${anionGap}`);
    }
  }

  if (!Number.isNaN(ph)) {
    if (ph < 7.35) {
      if (!Number.isNaN(pco2) && pco2 > 45) {
        tags.add('abg:abg_resp_acidosis');
        abgFindingsText.push('Resp Acidosis');
      }
      if (!Number.isNaN(hco3) && hco3 < 22) {
        tags.add('abg:abg_met_acidosis');
        abgFindingsText.push('Metabolic Acidosis');
      }
      if (ph < 7.2) alerts.push(`pH ${ph}`);
    } else if (ph > 7.45) {
      if (!Number.isNaN(pco2) && pco2 < 35) {
        tags.add('abg:abg_resp_alkalosis');
        abgFindingsText.push('Resp Alkalosis');
      }
      if (!Number.isNaN(hco3) && hco3 > 26) {
        tags.add('abg:abg_met_alkalosis');
        abgFindingsText.push('Metabolic Alkalosis');
      }
    }
  }

  if (!Number.isNaN(po2) && po2 < 60) {
    tags.add('spo2:hypoxic');
    abgFindingsText.push(`Hypoxemia (pO₂ ${po2})`);
  }

  if (!Number.isNaN(lactate)) {
    if (lactate >= 4) {
      tags.add('abg:abg_crit_lactate');
      tags.add('abg:abg_high_lactate');
      alerts.push(`Lactate ${lactate}`);
      abgFindingsText.push(`Critical Lactate (${lactate})`);
    } else if (lactate > 2) {
      tags.add('abg:abg_high_lactate');
      abgFindingsText.push(`Elevated Lactate (${lactate})`);
    }
  }

  if (!Number.isNaN(k)) {
    if (k >= 5.5) {
      tags.add('abg:abg_hyper_k');
      alerts.push(`K⁺ ${k}`);
      abgFindingsText.push(`Hyperkalemia (${k})`);
    } else if (k < 3.5) {
      tags.add('abg:abg_hypo_k');
      abgFindingsText.push(`Hypokalemia (${k})`);
    }
  }

  if (!Number.isNaN(na) && na < 130) {
    tags.add('abg:abg_hypo_na');
    abgFindingsText.push(`Hyponatremia (${na})`);
  }

  if (!Number.isNaN(hb) && hb < 8) {
    tags.add('abg:abg_low_hb');
    alerts.push(`Hb ${hb}`);
    abgFindingsText.push(`Severe Anemia (Hb ${hb})`);
  }

  // Comorbidities
  (patient.comorbs || []).forEach((hx) => tags.add(`hx:${hx}`));

  // SIRS / Sepsis composite hint
  const sirsCount =
    (tags.has('temp:any_fever') || tags.has('temp:hypo') ? 1 : 0) +
    (tags.has('hr:any_tachy') ? 1 : 0) +
    (tags.has('rr:any_tachy') ? 1 : 0);
  if (sirsCount >= 2) tags.add('phys:sirs');

  return {
    tags,
    alerts: [...new Set(alerts)],
    gcsTotal,
    map,
    shockIndex,
    shockIndexEstimated,
    anionGap,
    abgSummary: abgFindingsText.join(' • '),
    vitalBuckets: { bp: bpBucket, hr: hrBucket, rr: rrBucket, temp: tempBucket, spo2: spo2Bucket, hgt: hgtBucket }
  };
}

export function buildAnonymizedSummary(patient, phys) {
  const lines = [];
  const ageStr = patient.age ? `${patient.age}y` : 'Adult (age unspecified)';
  const pregStr =
    patient.sex === 'F'
      ? `, Chance of pregnancy: ${patient.pregnancy === 'pregnant' ? 'Pregnant' : patient.pregnancy === 'yes' ? 'Yes' : 'No'}`
      : '';
  lines.push(`Demographics: ${ageStr} ${patient.sex}${pregStr}`);

  if (patient.chiefComplaint) {
    const dur = patient.customDuration || patient.duration || 'duration unspecified';
    lines.push(`Chief Complaint: ${patient.chiefComplaint} (${dur})`);
  }
  if (patient.symptoms?.length) {
    lines.push(`Associated Symptoms: ${patient.symptoms.join(', ')}`);
  }

  lines.push(
    `Vitals: BP=${patient.vitals.bp.sbp && patient.vitals.bp.dbp ? `${patient.vitals.bp.sbp}/${patient.vitals.bp.dbp}` : phys.vitalBuckets.bp}, ` +
    `HR=${patient.vitals.hr.value || phys.vitalBuckets.hr}, ` +
    `RR=${patient.vitals.rr.value || phys.vitalBuckets.rr}, ` +
    `Temp=${patient.vitals.temp.value ? `${patient.vitals.temp.value}°F` : phys.vitalBuckets.temp}, ` +
    `SpO2=${patient.vitals.spo2.value ? `${patient.vitals.spo2.value}%` : phys.vitalBuckets.spo2} (${patient.vitals.spo2.o2Mode}), ` +
    `HGT=${patient.vitals.hgt.value ? `${patient.vitals.hgt.value} mg/dL` : phys.vitalBuckets.hgt}` +
    (phys.shockIndex ? `, Shock Index=${phys.shockIndex}` : '')
  );

  lines.push(`Neuro: GCS ${phys.gcsTotal}/15 (E${patient.neuro.gcsE}V${patient.neuro.gcsV}M${patient.neuro.gcsM})` +
    (patient.neuro.findings?.length ? `, Findings: ${patient.neuro.findings.join(', ')}` : ''));

  const examNotes = [];
  if (patient.ecg.rhythm) examNotes.push(`Rhythm: ${patient.ecg.rhythm}`);
  if (patient.ecg.findings?.length) examNotes.push(`ECG: ${patient.ecg.findings.join(', ')}`);
  if (patient.general.piccle?.length) examNotes.push(`PICCLE: ${patient.general.piccle.join(', ')}`);
  if (patient.general.eyes?.length) examNotes.push(`Eyes/Pupils: ${patient.general.eyes.join(', ')}`);
  if (patient.general.skin?.length) examNotes.push(`Skin/Airway: ${patient.general.skin.join(', ')}`);
  if (patient.respCvs.resp?.length) examNotes.push(`Resp: ${patient.respCvs.resp.join(', ')}`);
  if (patient.respCvs.cvs?.length) examNotes.push(`CVS: ${patient.respCvs.cvs.join(', ')}`);
  if (patient.abdomen.findings?.length) {
    examNotes.push(`Abdomen: ${patient.abdomen.findings.join(', ')}` + (patient.abdomen.grid?.length ? ` [Regions: ${patient.abdomen.grid.join(', ')}]` : ''));
  }
  if (patient.pvPrPo.pv?.length) examNotes.push(`PV: ${patient.pvPrPo.pv.join(', ')}`);
  if (patient.pvPrPo.pr?.length) examNotes.push(`PR: ${patient.pvPrPo.pr.join(', ')}`);
  if (patient.pvPrPo.po?.length) examNotes.push(`PO: ${patient.pvPrPo.po.join(', ')}`);
  if (patient.vbgAbg.quick?.length || phys.abgSummary) {
    examNotes.push(`VBG/ABG: ${[...patient.vbgAbg.quick, phys.abgSummary].filter(Boolean).join('; ')}`);
  }
  if (patient.vbgAbg.pocus?.length) examNotes.push(`POCUS: ${patient.vbgAbg.pocus.join(', ')}`);
  if (patient.comorbs?.length) examNotes.push(`Comorbs/Risks: ${patient.comorbs.join(', ')}`);

  if (examNotes.length) lines.push(...examNotes);
  lines.push('Note: Unmentioned physical exam/vitals assumed normal/unremarkable.');
  return lines.join('\n');
}
