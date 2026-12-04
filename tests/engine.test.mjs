import assert from 'node:assert/strict';
import test from 'node:test';
import {
  ABDOMEN_OPTIONS,
  CHIEF_COMPLAINTS,
  COMORBS_RISKS,
  ECG_FINDINGS,
  GENERAL_SKIN_OPTIONS,
  NEURO_EXAM_OPTIONS,
  PO_OPTIONS,
  PV_OPTIONS,
  RESP_EXAM_OPTIONS
} from '../src/data/clinical-options.js';
import { DISEASES } from '../src/data/diseases.js';
import { createDefaultPatient, extractPhysiology } from '../src/engine/physiology.js';
import { evaluateDifferentials } from '../src/engine/scorer.js';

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
  pt.chiefComplaint = 'vomiting_diarrhea';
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
  const dka = res.results.find((r) => r.id === 'dka_hhs');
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

test('Indian ER Hepatitis / ALF triggers strongly on icterus + RHC + hypoglycemia + altered GCS', () => {
  const pt = createDefaultPatient('Bed 7');
  pt.chiefComplaint = 'abd_pain';
  pt.symptoms = ['abd_jaundice', 'abd_anorexia'];
  pt.general.piccle = ['pic_icterus'];
  pt.abdomen.findings = ['abd_tenderness'];
  pt.abdomen.grid = ['rhc'];
  pt.vitals.hgt = { bucket: null, value: '52' };
  pt.neuro.gcsE = 3;
  pt.neuro.gcsV = 4;
  pt.neuro.gcsM = 6;

  const res = evaluateDifferentials(pt, 'likelihood');
  const hep = res.results.find((r) => r.id === 'acute_hepatitis_alf');
  assert.ok(hep);
  assert.equal(hep.likelihoodTier, 'HIGH');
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

test('Pregnant patient with severe HTN + headache + seizure prioritizes Preeclampsia / Eclampsia', () => {
  const pt = createDefaultPatient('Bed 9');
  pt.age = '26';
  pt.sex = 'F';
  pt.pregnancy = 'pregnant';
  pt.chiefComplaint = 'headache';
  pt.symptoms = ['ha_blurred_vision'];
  pt.vitals.bp = { bucket: null, sbp: '186', dbp: '116' };
  pt.neuro.findings = ['cns_seizure'];

  const res = evaluateDifferentials(pt, 'severity');
  const eclampsia = res.results.find((r) => r.id === 'preeclampsia_eclampsia');
  assert.ok(eclampsia);
  assert.equal(eclampsia.severity, 'CRITICAL');
  assert.equal(eclampsia.likelihoodTier, 'HIGH');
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

test('Every symptom and exam option in clinical-options.js maps to at least one disease rule', () => {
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
      if (!referencedTags.has(`sym:${sym.id}`)) {
        orphans.push(`${cc.id}:${sym.id}`);
      }
    }
  }
  for (const x of ECG_FINDINGS) if (!referencedTags.has(`ecg:${x.id}`)) orphans.push(`ecg:${x.id}`);
  for (const x of GENERAL_SKIN_OPTIONS) if (!referencedTags.has(`skin:${x.id}`)) orphans.push(`skin:${x.id}`);
  for (const x of RESP_EXAM_OPTIONS.filter((o) => !o.normal)) if (!referencedTags.has(`resp:${x.id}`)) orphans.push(`resp:${x.id}`);
  for (const x of NEURO_EXAM_OPTIONS.filter((o) => !o.normal)) if (!referencedTags.has(`cns:${x.id}`)) orphans.push(`cns:${x.id}`);
  for (const x of ABDOMEN_OPTIONS.filter((o) => !o.normal)) if (!referencedTags.has(`abd:${x.id}`)) orphans.push(`abd:${x.id}`);
  for (const x of PV_OPTIONS) if (!referencedTags.has(`pv:${x.id}`)) orphans.push(`pv:${x.id}`);
  for (const x of PO_OPTIONS) if (!referencedTags.has(`po:${x.id}`)) orphans.push(`po:${x.id}`);
  for (const x of COMORBS_RISKS) if (!referencedTags.has(`hx:${x.id}`)) orphans.push(`hx:${x.id}`);

  assert.deepEqual(orphans, []);
});
