import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ABDOMEN_OPTIONS,
  ALL_SYMPTOMS,
  BED_NUMBERS,
  CHIEF_COMPLAINTS,
  COMORBS_RISKS,
  CVS_EXAM_OPTIONS,
  ECG_FINDINGS,
  EYE_PUPIL_OPTIONS,
  GENERAL_SKIN_OPTIONS,
  getOptionLabel,
  isOptionVisibleForSex,
  NEURO_EXAM_OPTIONS,
  PO_OPTIONS,
  PR_OPTIONS,
  PV_OPTIONS,
  RESP_EXAM_OPTIONS
} from '../src/data/clinical-options.js';
import { DISEASES } from '../src/data/diseases.js';
import { createDefaultPatient, extractPhysiology } from '../src/engine/physiology.js';
import { evaluateDifferentials } from '../src/engine/scorer.js';
import { getNextAvailableBed, renderBedOptionsHtml } from '../src/ui/icons.js';

test('Chest pain with tearing back radiation + severe HTN + pulse deficit prioritizes Aortic Dissection', () => {
  const pt = createDefaultPatient('Bed 1');
  pt.age = '62';
  pt.sex = 'M';
  pt.chiefComplaint = 'chest_pain';
  pt.duration = 'lt1h';
  pt.symptoms = ['cp_tearing', 'cp_radiate_back'];
  pt.vitals.bp = { bucket: null, sbp: '210', dbp: '118' };
  pt.respCvs.cvs = ['cvs_pulse_deficit'];

  const res = evaluateDifferentials(pt, 'severity');
  const top = res.results[0];
  assert.equal(top.id, 'aortic_dissection');
  assert.equal(top.severity, 'CRITICAL');
  assert.equal(top.likelihoodTier, 'HIGH');
});

test('Female with chance of pregnancy + RIF abdominal pain + hypotension triggers Ectopic Pregnancy', () => {
  const pt = createDefaultPatient('Bed 2');
  pt.age = '27';
  pt.sex = 'F';
  pt.pregnancy = 'yes';
  pt.chiefComplaint = 'abd_pain';
  pt.symptoms = ['abd_missed_menses'];
  pt.abdomen.findings = ['abd_tenderness', 'abd_guarding'];
  pt.abdomen.grid = ['rif'];
  pt.vitals.bp = { bucket: 'hypo', sbp: '', dbp: '' };
  pt.vitals.hr = { bucket: 'tachy', value: '' };

  const res = evaluateDifferentials(pt, 'severity');
  const ectopic = res.results.find((r) => r.id === 'ectopic_pregnancy');
  assert.ok(ectopic);
  assert.equal(ectopic.severity, 'CRITICAL');
  assert.equal(ectopic.likelihoodTier, 'HIGH');
  assert.ok(res.phys.tags.has('phys:shock_index_high'));
});

test('Male patient never receives female-only diagnoses like Ectopic Pregnancy', () => {
  const pt = createDefaultPatient('Bed 3');
  pt.sex = 'M';
  pt.chiefComplaint = 'abd_pain';
  pt.abdomen.grid = ['rif'];

  const res = evaluateDifferentials(pt, 'severity');
  assert.equal(res.results.some((r) => r.id === 'ectopic_pregnancy'), false);
});

test('Fahrenheit temperature and HGT mg/dL classify accurately and compute DKA HAGMA', () => {
  const pt = createDefaultPatient('Bed 4');
  pt.chiefComplaint = 'vomiting';
  pt.symptoms = ['vom_polyuria'];
  pt.vitals.temp = { bucket: null, value: '101.4' };
  pt.vitals.hgt = { bucket: null, value: '460' };
  pt.vitals.rr = { bucket: null, value: '32' };
  pt.vbgAbg.values = {
    ph: '7.14',
    pco2: '20',
    po2: '98',
    hco3: '8',
    lactate: '2.8',
    na: '134',
    k: '5.8',
    cl: '96',
    hb: '14'
  };

  const phys = extractPhysiology(pt);
  assert.ok(phys.tags.has('temp:fever'));
  assert.ok(phys.tags.has('hgt:crit_high'));
  assert.equal(phys.anionGap, 30);
  assert.ok(phys.tags.has('abg:hagma'));
  assert.ok(phys.tags.has('abg:abg_hyper_k'));

  const res = evaluateDifferentials(pt, 'severity');
  const dka = res.results.find((r) => r.id === 'dka');
  assert.ok(dka);
  assert.equal(dka.likelihoodTier, 'HIGH');
  const hyperK = res.results.find((r) => r.id === 'hyperkalemia');
  assert.ok(hyperK, 'Cross-cutting hyperkalemia should appear');
});

test('Opioid toxidrome triggers on bradypnea + pinpoint pupils + low GCS even with assumed normal other vitals', () => {
  const pt = createDefaultPatient('Bed 5');
  pt.chiefComplaint = 'ams';
  pt.vitals.rr = { bucket: null, value: '6' };
  pt.general.eyes = ['pup_pinpoint'];
  pt.neuro.gcsE = 1;
  pt.neuro.gcsV = 1;
  pt.neuro.gcsM = 4;

  const res = evaluateDifferentials(pt, 'likelihood');
  assert.equal(res.results[0].id, 'opioid_sedative_overdose');
  assert.equal(res.results[0].likelihoodTier, 'HIGH');
  assert.equal(res.phys.gcsTotal, 6);
});

test('Unselected vitals assume normal while preserving critical chest pain safety floor', () => {
  const pt = createDefaultPatient('Bed 6');
  pt.chiefComplaint = 'chest_pain';

  const res = evaluateDifferentials(pt, 'severity');
  assert.equal(res.phys.vitalBuckets.bp, 'normal');
  assert.equal(res.phys.vitalBuckets.hgt, 'normal');
  assert.ok(res.results.some((r) => r.id === 'acs_stemi'));
  assert.ok(res.results.some((r) => r.id === 'pulmonary_embolism'));
  assert.ok(res.results.some((r) => r.id === 'aortic_dissection'));
});

test('Indian ER Acute Viral Hepatitis & ALF split cleanly and score accurately', () => {
  const pt = createDefaultPatient('Bed 7');
  pt.chiefComplaint = 'abd_pain';
  pt.symptoms = ['abd_jaundice', 'abd_anorexia'];
  pt.general.piccle = ['pic_icterus'];
  pt.abdomen.findings = ['abd_tenderness', 'abd_organomegaly'];
  pt.abdomen.grid = ['rhc'];

  const hepRes = evaluateDifferentials(pt, 'likelihood');
  const viralHep = hepRes.results.find((r) => r.id === 'acute_viral_hepatitis');
  assert.ok(viralHep);
  assert.equal(viralHep.likelihoodTier, 'HIGH');

  pt.vitals.hgt = { bucket: null, value: '52' };
  pt.neuro.gcsE = 3;
  pt.neuro.gcsV = 4;
  pt.neuro.gcsM = 6;
  const alfRes = evaluateDifferentials(pt, 'severity');
  const alf = alfRes.results.find((r) => r.id === 'acute_liver_failure');
  assert.ok(alf);
  assert.equal(alf.severity, 'CRITICAL');
  assert.equal(alf.likelihoodTier, 'HIGH');
});

test('Organophosphate poisoning triggers on pinpoint pupils + salivation + creps + bradycardia', () => {
  const pt = createDefaultPatient('Bed 8');
  pt.chiefComplaint = 'ams';
  pt.symptoms = ['ams_op_salivation', 'ams_pesticide'];
  pt.general.eyes = ['pup_pinpoint'];
  pt.general.skin = ['gen_diaphoresis'];
  pt.respCvs.resp = ['resp_creps'];
  pt.vitals.hr = { bucket: null, value: '46' };

  const res = evaluateDifferentials(pt, 'likelihood');
  assert.equal(res.results[0].id, 'op_poisoning');
  assert.equal(res.results[0].likelihoodTier, 'HIGH');
});

test('Pregnant patient with severe HTN + headache + seizure prioritizes Eclampsia', () => {
  const pt = createDefaultPatient('Bed 9');
  pt.age = '26';
  pt.sex = 'F';
  pt.pregnancy = 'pregnant';
  pt.chiefComplaint = 'headache';
  pt.symptoms = ['ha_blurred_vision'];
  pt.vitals.bp = { bucket: null, sbp: '186', dbp: '116' };
  pt.neuro.findings = ['cns_seizure'];

  const res = evaluateDifferentials(pt, 'severity');
  const eclampsia = res.results.find((r) => r.id === 'eclampsia');
  assert.ok(eclampsia);
  assert.equal(eclampsia.severity, 'CRITICAL');
  assert.equal(eclampsia.likelihoodTier, 'HIGH');
  assert.ok(res.results.some((r) => r.id === 'severe_preeclampsia'));
});

test('Ruling out a DD hides it from active results and places it into ruledOutResults', () => {
  const pt = createDefaultPatient('Bed 10');
  pt.chiefComplaint = 'chest_pain';
  const before = evaluateDifferentials(pt, 'severity');
  assert.ok(before.results.some((r) => r.id === 'acs_stemi'));

  pt.ruledOutIds = ['acs_stemi'];
  const after = evaluateDifferentials(pt, 'severity');
  assert.equal(after.results.some((r) => r.id === 'acs_stemi'), false);
  assert.equal(after.ruledOutResults.length, 1);
  assert.equal(after.ruledOutResults[0].id, 'acs_stemi');
  assert.equal(after.counts.critical, before.counts.critical - 1);
});

test('AFI and Pneumothorax remain single cards while LBP, Vertigo, Dysuria, Presyncope, SBP/DCLD, AUR/AKI have dedicated DDs', () => {
  assert.equal(DISEASES.filter((d) => d.id === 'viral_tropical_febrile').length, 1);
  assert.equal(DISEASES.filter((d) => d.id.includes('pneumothorax')).length, 1);

  // Low Back Pain with saddle anesthesia -> Cauda Equina CRITICAL
  const lbp = createDefaultPatient('Bed 11');
  lbp.chiefComplaint = 'back_pain';
  lbp.symptoms = ['bp_saddle', 'bp_urinary_retention'];
  lbp.neuro.findings = ['cns_paraplegia'];
  const lbpRes = evaluateDifferentials(lbp, 'severity');
  assert.equal(lbpRes.results[0].id, 'cauda_equina_cord');
  assert.equal(lbpRes.results[0].severity, 'CRITICAL');
  assert.equal(lbpRes.results[0].likelihoodTier, 'HIGH');

  // Vertigo with focal neuro deficit / ataxia -> Posterior Circulation Stroke CRITICAL
  const vert = createDefaultPatient('Bed 12');
  vert.chiefComplaint = 'vertigo';
  vert.symptoms = ['ver_continuous', 'ver_diplopia', 'ver_dysarthria', 'ver_ataxia'];
  const vertRes = evaluateDifferentials(vert, 'severity');
  const pStroke = vertRes.results.find((r) => r.id === 'ischemic_stroke');
  assert.ok(pStroke);
  assert.equal(pStroke.severity, 'CRITICAL');
  assert.equal(pStroke.likelihoodTier, 'HIGH');
  assert.ok(vertRes.results.some((r) => r.id === 'vestibular_neuritis'));
  assert.ok(vertRes.results.some((r) => r.id === 'bppv'));

  // Burning micturition with high fever + flank pain + hypotensive sepsis -> Obstructed Infected Stone / Pyelonephritis
  const dys = createDefaultPatient('Bed 13');
  dys.chiefComplaint = 'dysuria';
  dys.symptoms = ['dys_flank_pain', 'dys_fever'];
  dys.vitals.temp = { bucket: 'high_fever', value: '' };
  dys.vitals.bp = { bucket: 'hypo', sbp: '', dbp: '' };
  const dysRes = evaluateDifferentials(dys, 'severity');
  assert.ok(dysRes.results.some((r) => r.id === 'obstructed_infected_stone'));
  assert.ok(dysRes.results.some((r) => r.id === 'pyelonephritis'));

  // Uncomplicated UTI scores highest on burning micturition with normal vitals and no flank pain
  const simpleUti = createDefaultPatient('Bed 14');
  simpleUti.sex = 'F';
  simpleUti.chiefComplaint = 'dysuria';
  simpleUti.symptoms = ['dys_burning', 'dys_frequency'];
  const simpleUtiRes = evaluateDifferentials(simpleUti, 'likelihood');
  assert.equal(simpleUtiRes.results[0].id, 'uncomplicated_uti');

  // Presyncope has dedicated category & cross-complaint symptom alias matches meningitis via extractPhysiology
  assert.ok(CHIEF_COMPLAINTS.some((c) => c.id === 'presyncope'));
  const cross = createDefaultPatient('Bed 15');
  cross.chiefComplaint = 'fever';
  cross.symptoms = ['fev_photophobia', 'fev_neck_stiff'];
  cross.vitals.temp = { bucket: 'high_fever', value: '' };
  const crossRes = evaluateDifferentials(cross, 'severity');
  const men = crossRes.results.find((r) => r.id === 'bacterial_meningitis');
  assert.ok(men);
  assert.equal(men.likelihoodTier, 'HIGH');
  assert.ok(ALL_SYMPTOMS.some((s) => s.id === 'fev_photophobia'));
});

test('Obstetric DDs are excluded when pregnancy is no, and sex-specific questions are filtered', () => {
  const femNonPreg = createDefaultPatient('Bed 16');
  femNonPreg.age = '28';
  femNonPreg.sex = 'F';
  femNonPreg.pregnancy = 'no';
  femNonPreg.chiefComplaint = 'abd_pain';
  femNonPreg.abdomen.grid = ['rif'];
  const abdNonPreg = evaluateDifferentials(femNonPreg, 'severity');
  assert.equal(abdNonPreg.results.some((r) => r.id === 'ectopic_pregnancy'), false);
  assert.equal(abdNonPreg.results.some((r) => r.id === 'severe_preeclampsia'), false);
  assert.ok(abdNonPreg.results.some((r) => r.id === 'ovarian_torsion'));
  assert.ok(abdNonPreg.results.some((r) => r.id === 'pid'));
  // Male-only conditions excluded for female
  assert.equal(abdNonPreg.results.some((r) => r.id === 'testicular_torsion'), false);

  femNonPreg.chiefComplaint = 'headache';
  femNonPreg.vitals.bp = { bucket: null, sbp: '190', dbp: '118' };
  femNonPreg.neuro.findings = ['cns_seizure'];
  const haNonPreg = evaluateDifferentials(femNonPreg, 'severity');
  assert.equal(haNonPreg.results.some((r) => r.id === 'severe_preeclampsia'), false);
  assert.equal(haNonPreg.results.some((r) => r.id === 'eclampsia'), false);

  // Sex filtering for options & autosuggest labels
  assert.equal(
    ALL_SYMPTOMS.filter((s) => isOptionVisibleForSex(s, 'M')).some((s) => /amenorrhea|missed period/i.test(s.label)),
    false
  );
  assert.equal(
    PR_OPTIONS.filter((o) => isOptionVisibleForSex(o, 'F')).some((o) => o.id === 'pr_prostate_tender'),
    false
  );
  const synBleed = ALL_SYMPTOMS.find((s) => s.id === 'syn_bleed');
  assert.equal(getOptionLabel(synBleed, 'M'), 'Heavy PR / GI bleeding');
  assert.equal(getOptionLabel(synBleed, 'F'), 'Heavy PV or PR bleeding');
});

test('Bed dropdown covers Bed 1 to 18 and disables already-used beds', () => {
  assert.equal(BED_NUMBERS.length, 18);
  assert.equal(BED_NUMBERS[0], 'Bed 1');
  assert.equal(BED_NUMBERS[17], 'Bed 18');

  const p1 = createDefaultPatient('Bed 1');
  const p3 = createDefaultPatient('Bed 3');
  const patients = [p1, p3];

  assert.equal(getNextAvailableBed(patients), 'Bed 2');

  const newBedHtml = renderBedOptionsHtml({ patients, selectedBed: 'Bed 2' });
  assert.match(newBedHtml, /<option value="Bed 1" disabled>Bed 1 \(Used\)<\/option>/);
  assert.match(newBedHtml, /<option value="Bed 2" selected>Bed 2<\/option>/);
  assert.match(newBedHtml, /<option value="Bed 3" disabled>Bed 3 \(Used\)<\/option>/);
  assert.match(newBedHtml, /<option value="Bed 18" >Bed 18<\/option>/);

  // Active patient dropdown keeps its own bed selectable while disabling others
  const p3SelfHtml = renderBedOptionsHtml({ patients, excludePatientId: p3.id, selectedBed: 'Bed 3' });
  assert.match(p3SelfHtml, /<option value="Bed 1" disabled>Bed 1 \(Used\)<\/option>/);
  assert.match(p3SelfHtml, /<option value="Bed 3" selected>Bed 3<\/option>/);
});

test('Gated diseases do not get redundant sex/pregnancy boosts or spurious cross-triggers', () => {
  // Male + abdominal pain + absent bowel sounds + LIF ranks GI perforation/obstruction ahead of torsion
  const pt = createDefaultPatient('Bed 17');
  pt.sex = 'M';
  pt.chiefComplaint = 'abd_pain';
  pt.abdomen.findings = ['abd_bs_absent'];
  pt.abdomen.grid = ['lif'];
  const res = evaluateDifferentials(pt, 'likelihood');
  assert.notEqual(res.results[0].id, 'testicular_torsion');
  assert.ok(['perforated_viscus', 'bowel_obstruction'].includes(res.results[0].id));

  // Female with pregnancy = yes and rash (zero abdominal/bleeding/shock signals) does not cross-trigger Ectopic Pregnancy
  const femRash = createDefaultPatient('Bed 18');
  femRash.sex = 'F';
  femRash.pregnancy = 'yes';
  femRash.chiefComplaint = 'rash';
  const rashRes = evaluateDifferentials(femRash, 'likelihood');
  assert.equal(rashRes.results.some((r) => r.id === 'ectopic_pregnancy'), false);
});

test('Every symptom and exam option in clinical-options.js maps (directly or via alias) to at least one disease rule', () => {
  const referencedTags = new Set();
  for (const d of DISEASES) {
    for (const s of d.signals) {
      if (s.tag) referencedTags.add(s.tag);
      if (Array.isArray(s.tags)) s.tags.forEach((t) => referencedTags.add(t));
    }
  }
  const orphans = [];
  for (const cc of CHIEF_COMPLAINTS) {
    for (const sym of cc.symptoms) {
      const pt = createDefaultPatient('OrphanCheck');
      pt.symptoms = [sym.id];
      const phys = extractPhysiology(pt);
      const symTags = [...phys.tags].filter((t) => t.startsWith('sym:'));
      if (!symTags.some((t) => referencedTags.has(t))) {
        orphans.push(`${cc.id}:${sym.id}`);
      }
    }
  }
  for (const x of ECG_FINDINGS) if (!referencedTags.has(`ecg:${x.id}`)) orphans.push(`ecg:${x.id}`);
  for (const x of EYE_PUPIL_OPTIONS.filter((o) => !o.normal)) if (!referencedTags.has(`eye:${x.id}`)) orphans.push(`eye:${x.id}`);
  for (const x of GENERAL_SKIN_OPTIONS) if (!referencedTags.has(`skin:${x.id}`)) orphans.push(`skin:${x.id}`);
  for (const x of RESP_EXAM_OPTIONS.filter((o) => !o.normal)) if (!referencedTags.has(`resp:${x.id}`)) orphans.push(`resp:${x.id}`);
  for (const x of CVS_EXAM_OPTIONS.filter((o) => !o.normal)) if (!referencedTags.has(`cvs:${x.id}`)) orphans.push(`cvs:${x.id}`);
  for (const x of NEURO_EXAM_OPTIONS.filter((o) => !o.normal)) if (!referencedTags.has(`cns:${x.id}`)) orphans.push(`cns:${x.id}`);
  for (const x of ABDOMEN_OPTIONS.filter((o) => !o.normal)) if (!referencedTags.has(`abd:${x.id}`)) orphans.push(`abd:${x.id}`);
  for (const x of PV_OPTIONS) if (!referencedTags.has(`pv:${x.id}`)) orphans.push(`pv:${x.id}`);
  for (const x of PR_OPTIONS) if (!referencedTags.has(`pr:${x.id}`)) orphans.push(`pr:${x.id}`);
  for (const x of PO_OPTIONS) if (!referencedTags.has(`po:${x.id}`)) orphans.push(`po:${x.id}`);
  for (const x of COMORBS_RISKS) if (!referencedTags.has(`hx:${x.id}`)) orphans.push(`hx:${x.id}`);

  assert.deepEqual(orphans, []);
});
