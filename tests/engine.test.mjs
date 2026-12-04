import assert from 'node:assert/strict';
import test from 'node:test';
import { createDefaultPatient, extractPhysiology } from '../src/engine/physiology.js';
import { evaluateDifferentials } from '../src/engine/scorer.js';

test('Chest pain with tearing back radiation + severe HTN + pulse deficit prioritizes Aortic Dissection', () => {
  const pt = createDefaultPatient('Bed 1');
  pt.age = '62';
  pt.sex = 'M';
  pt.chiefComplaint = 'chest_pain';
  pt.duration = 'lt1h';
  pt.symptoms = ['cp_tearing_back'];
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
