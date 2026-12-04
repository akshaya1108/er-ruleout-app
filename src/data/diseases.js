export const DISEASES = [
  // ======================== CARDIOVASCULAR / CHEST ========================
  {
    id: 'acs_stemi',
    name: 'Acute Coronary Syndrome (STEMI / NSTEMI)',
    severity: 'CRITICAL',
    chiefComplaints: ['chest_pain', 'sob', 'syncope', 'presyncope', 'palpitations', 'vomiting'],
    crossCutting: true,
    basePrior: 22,
    signals: [
      { tag: 'sym:cp_pressure', weight: 18, label: 'Central crushing chest pain' },
      { tag: 'sym:cp_radiate_arm_jaw', weight: 16, label: 'Arm or jaw radiation' },
      { tag: 'sym:cp_exertional', weight: 10, label: 'Exertional pain' },
      { tags: ['sym:syn_chest_pain', 'sym:pre_chest_pain', 'sym:palp_chest_pain'], weight: 14, label: 'Chest pain + syncope/palpitations' },
      { tag: 'sym:syn_sob', weight: 8, label: 'Dyspnea' },
      { tag: 'ecg:ecg_ste', weight: 42, label: 'ST Elevation on ECG', redFlag: true },
      { tags: ['ecg:ecg_std', 'ecg:ecg_tinv'], weight: 28, label: 'ST depression / T-inversion', redFlag: true },
      { tags: ['skin:gen_diaphoresis', 'skin:gen_cold_clammy'], weight: 15, label: 'Diaphoresis / cold clammy' },
      { tag: 'grid:epigastric', weight: 8, label: 'Epigastric presentation' },
      { tag: 'hx:hx_cad', weight: 14, label: 'Prior CAD / MI' },
      { tag: 'hx:hx_dm', weight: 9, label: 'Diabetes (atypical risk)' },
      { tag: 'hx:hx_htn', weight: 7, label: 'Hypertension' },
      { tag: 'demo:elderly', weight: 8, label: 'Age ≥ 65' },
      { tag: 'bp:any_hypo', weight: 10, label: 'Cardiogenic shock BP' },
      { tag: 'resp:resp_creps', weight: 8, label: 'Pulmonary congestion creps' },
      { tag: 'sym:cp_reproducible', weight: -10, label: 'Reproducible chest wall pain' }
    ],
    summary: 'Acute myocardial ischemia or infarction from coronary plaque rupture/occlusion; inferior MI frequently mimics epigastric pain or isolated vomiting.',
    stabilization: 'ECG within 10 min, IV access, Aspirin 300 mg + P2Y12 load if STEMI, urgent PCI / thrombolysis activation; avoid nitrates in RV infarct or hypotension.',
    commonFindings: [
      { label: 'Central pressure / squeezing chest pain', matchTags: ['sym:cp_pressure'] },
      { label: 'Radiation to left arm, shoulder, neck, or jaw', matchTags: ['sym:cp_radiate_arm_jaw'] },
      { label: 'Diaphoresis, nausea, or unexplained dyspnea', matchTags: ['skin:gen_diaphoresis'] },
      { label: 'ST elevation or dynamic ST-T changes', matchTags: ['ecg:ecg_ste', 'ecg:ecg_std', 'ecg:ecg_tinv'] },
      { label: 'Epigastric discomfort in diabetics / elderly', matchTags: ['grid:epigastric', 'hx:hx_dm'] }
    ],
    redFlags: [
      'Hemodynamic instability or cardiogenic shock (Killip IV)',
      'Inferior MI presenting solely as epigastric pain/vomiting',
      'Right-sided leads (V4R) ST elevation before giving nitroglycerin',
      'New mitral regurgitation murmur (papillary muscle rupture)'
    ],
    tests: {
      physical: ['Repeat serial vitals & bilateral arm BP', 'Auscultate S3 gallop / new MR murmur / basal creps', 'Check peripheral perfusion & CRT'],
      ancillary: ['STAT 12-lead ECG (+ V4R & V7–V9 if posterior/inferior)', 'High-sensitivity Troponin (0h & 1–3h)', 'VBG/ABG + Lactate + Electrolytes', 'Bedside Echo (RWMA / EF)', 'CXR (rule out widened mediastinum)']
    }
  },
  {
    id: 'aortic_dissection',
    name: 'Acute Aortic Dissection',
    severity: 'CRITICAL',
    chiefComplaints: ['chest_pain', 'back_pain', 'flank_pain', 'syncope', 'neuro_deficit'],
    crossCutting: false,
    basePrior: 10,
    signals: [
      { tag: 'sym:cp_tearing', weight: 26, label: 'Sudden tearing pain', redFlag: true },
      { tag: 'sym:cp_radiate_back', weight: 18, label: 'Radiates to back' },
      { tags: ['sym:bp_tearing_sudden', 'sym:flk_tearing_sudden'], weight: 28, label: 'Sudden maximal tearing pain', redFlag: true },
      { tags: ['cvs:cvs_pulse_deficit', 'cvs:cvs_bp_asymmetry'], weight: 36, label: 'Pulse deficit / arm BP asymmetry', redFlag: true },
      { tag: 'bp:sev_hyper', weight: 18, label: 'Severe hypertension' },
      { tag: 'bp:any_hypo', weight: 14, label: 'Hypotension (tamponade/rupture)' },
      { tag: 'cvs:cvs_murmur', weight: 16, label: 'Early diastolic AR murmur' },
      { tags: ['cns:cns_hemiparesis', 'cns:cns_facial_droop'], weight: 14, label: 'Acute focal neuro deficit' },
      { tag: 'dur:lt1h', weight: 10, label: 'Abrupt maximal onset' },
      { tag: 'hx:hx_htn', weight: 12, label: 'Longstanding HTN' },
      { tag: 'pocus:pocus_pericardial', weight: 14, label: 'Pericardial effusion on POCUS' }
    ],
    summary: 'Intimal tear creating a false lumen in the thoracic/abdominal aorta; carries catastrophic mortality without immediate blood pressure/shear control and surgical repair.',
    stabilization: '2 large-bore IVs, IV Beta-blocker FIRST (esmolol/labetalol, HR <60) before vasodilators, target SBP 100–120 mmHg, emergent cardiothoracic surgery consult.',
    commonFindings: [
      { label: 'Abrupt maximal ripping/tearing chest or interscapular pain', matchTags: ['sym:cp_tearing', 'sym:bp_tearing_sudden', 'sym:flk_tearing_sudden'] },
      { label: 'Pulse deficit or >20 mmHg SBP difference between arms', matchTags: ['cvs:cvs_pulse_deficit', 'cvs:cvs_bp_asymmetry'] },
      { label: 'Severe hypertension or shock (if tamponade/rupture)', matchTags: ['bp:sev_hyper', 'bp:any_hypo'] },
      { label: 'New aortic regurgitation murmur or focal stroke signs', matchTags: ['cvs:cvs_murmur', 'cns:cns_hemiparesis'] }
    ],
    redFlags: [
      'Never give thrombolytics/anticoagulants before ruling out dissection in atypical chest/neuro pain',
      'Hypotension + muffled heart sounds = retrograde dissection into pericardium',
      'Dissection + stroke symptoms (carotid malperfusion)'
    ],
    tests: {
      physical: ['Measure BP in BOTH arms + palpate radial & femoral pulses', 'Auscultate for early diastolic AR murmur', 'Focused neuro exam (stroke / paraparesis)'],
      ancillary: ['STAT CT Aortogram (CT Angiography chest/abdomen)', '12-lead ECG (exclude ACS mimic)', 'Bedside TTE/POCUS (aortic root flap, pericardial effusion)', 'Type & crossmatch 4–6 units PRBC']
    }
  },
  {
    id: 'pulmonary_embolism',
    name: 'Pulmonary Embolism (PE)',
    severity: 'CRITICAL',
    chiefComplaints: ['chest_pain', 'sob', 'syncope', 'presyncope', 'limb_pain', 'palpitations'],
    crossCutting: true,
    basePrior: 16,
    signals: [
      { tag: 'sym:cp_pleuritic', weight: 18, label: 'Pleuritic chest pain' },
      { tag: 'sym:sob_acute_sudden', weight: 16, label: 'Sudden dyspnea' },
      { tag: 'sym:syn_sob', weight: 12, label: 'Syncope + SOB' },
      { tag: 'sym:cp_hemoptysis', weight: 14, label: 'Hemoptysis' },
      { tag: 'sym:lp_sob', weight: 14, label: 'Limb pain + dyspnea' },
      { tags: ['cvs:cvs_calf_swell', 'cvs:cvs_calf_tender'], weight: 26, label: 'Unilateral DVT signs', redFlag: true },
      { tag: 'pocus:pocus_dvt', weight: 30, label: 'Non-compressible vein on POCUS', redFlag: true },
      { tags: ['hx:hx_surgery', 'hx:hx_immobility'], weight: 22, label: 'Recent surgery / immobility' },
      { tag: 'hx:hx_malignancy', weight: 15, label: 'Active malignancy' },
      { tag: 'demo:preg_possible', weight: 10, label: 'Pregnancy / postpartum risk' },
      { tags: ['ecg:ecg_s1q3t3', 'ecg:ecg_rbbb'], weight: 22, label: 'S1Q3T3 / new RBBB strain' },
      { tag: 'hr:any_tachy', weight: 14, label: 'Tachycardia' },
      { tag: 'spo2:hypoxic', weight: 16, label: 'Hypoxia' },
      { tag: 'resp:resp_clear', weight: 8, label: 'Hypoxia with clear lungs' },
      { tag: 'bp:any_hypo', weight: 12, label: 'Obstructive shock (Massive PE)' }
    ],
    summary: 'Thromboembolic occlusion of pulmonary arteries causing V/Q mismatch, RV strain, and obstructive shock in massive PE.',
    stabilization: 'Supplemental O₂, cautious fluids (avoid RV overdistension), anticoagulation (LMWH/UFH) once safe; systemic thrombolysis if massive PE with shock.',
    commonFindings: [
      { label: 'Acute dyspnea + pleuritic pain with clear chest exam', matchTags: ['sym:sob_acute_sudden', 'resp:resp_clear'] },
      { label: 'Unexplained tachycardia + hypoxia', matchTags: ['hr:any_tachy', 'spo2:hypoxic'] },
      { label: 'Unilateral leg swelling / calf tenderness', matchTags: ['cvs:cvs_calf_swell', 'cvs:cvs_calf_tender'] },
      { label: 'Recent surgery, immobilization, malignancy, or pregnancy', matchTags: ['hx:hx_surgery', 'hx:hx_immobility', 'hx:hx_malignancy'] }
    ],
    redFlags: [
      'Unexplained syncope + hypoxia/tachycardia = submassive or massive PE until proven otherwise',
      'Hypotension + raised JVP + clear lungs (RV failure)',
      'S1Q3T3 or new anterior T-wave inversions (V1–V4) on ECG'
    ],
    tests: {
      physical: ['Measure bilateral calf circumference & calf tenderness check', 'Check JVP & right parasternal heave', 'Calculate Wells / PERC score'],
      ancillary: ['D-dimer (only if low/intermediate pretest probability)', 'CT Pulmonary Angiogram (CTPA)', 'Bedside Echo (RV dilation / McConnell sign) + Compression leg US', 'ABG + Troponin + BNP (risk stratification)']
    }
  },
  {
    id: 'tension_pneumothorax',
    name: 'Pneumothorax (Spontaneous / Tension)',
    severity: 'CRITICAL',
    chiefComplaints: ['chest_pain', 'sob', 'trauma'],
    crossCutting: true,
    basePrior: 10,
    signals: [
      { tag: 'resp:resp_trach_shift', weight: 32, label: 'Tracheal deviation', redFlag: true },
      { tag: 'resp:resp_subcut_emphys', weight: 24, label: 'Subcutaneous emphysema', redFlag: true },
      { tags: ['resp:resp_dec_left', 'resp:resp_dec_right'], weight: 28, label: 'Unilateral decreased air entry', redFlag: true },
      { tag: 'pocus:pocus_no_sliding', weight: 36, label: 'Absent lung sliding on POCUS', redFlag: true },
      { tag: 'cvs:cvs_jvp', weight: 16, label: 'Raised JVP' },
      { tag: 'bp:any_hypo', weight: 16, label: 'Obstructive shock BP' },
      { tag: 'sym:tr_chest_impact', weight: 20, label: 'Chest trauma' },
      { tag: 'sym:cp_pleuritic', weight: 12, label: 'Sudden pleuritic pain' },
      { tag: 'sym:sob_acute_sudden', weight: 12, label: 'Sudden dyspnea' },
      { tag: 'spo2:hypoxic', weight: 14, label: 'Hypoxia' },
      { tags: ['hx:hx_copd', 'hx:hx_asthma'], weight: 10, label: 'COPD / asthma bullae risk' },
      { tag: 'resp:resp_clear', weight: -20, label: 'Equal bilateral air entry' }
    ],
    summary: 'Air in the pleural space causing lung collapse; one-way valve physiology causes tension pneumothorax with mediastinal shift and obstructive arrest.',
    stabilization: 'If tension (shock + absent unilateral breath sounds), DO NOT wait for CXR — immediate needle/finger thoracostomy (4th/5th ICS anterior axillary) followed by chest tube.',
    commonFindings: [
      { label: 'Unilateral absent/reduced breath sounds + hyperresonance', matchTags: ['resp:resp_dec_left', 'resp:resp_dec_right'] },
      { label: 'Sudden ipsilateral pleuritic chest pain & dyspnea', matchTags: ['sym:cp_pleuritic', 'sym:sob_acute_sudden'] },
      { label: 'Hypotension, tachycardia, raised JVP, tracheal deviation (Tension)', matchTags: ['resp:resp_trach_shift', 'bp:any_hypo', 'cvs:cvs_jvp'] }
    ],
    redFlags: [
      'Tension pneumothorax is a CLINICAL diagnosis — never delay decompression for imaging',
      'Subcutaneous emphysema or persistent hypoxia after chest trauma',
      'Sudden deterioration immediately after positive-pressure ventilation'
    ],
    tests: {
      physical: ['Percuss chest bilaterally (hyperresonance)', 'Palpate trachea & neck/chest wall for crepitus', 'Verify bilateral air entry symmetry'],
      ancillary: ['Bedside Lung POCUS (absent lung sliding / barcode sign)', 'Erect Chest X-ray (ONLY if hemodynamically stable)']
    }
  },
  {
    id: 'cardiac_tamponade',
    name: 'Cardiac Tamponade',
    severity: 'CRITICAL',
    chiefComplaints: ['chest_pain', 'sob', 'syncope', 'trauma'],
    crossCutting: false,
    basePrior: 8,
    signals: [
      { tag: 'pocus:pocus_pericardial', weight: 40, label: 'Pericardial effusion on POCUS', redFlag: true },
      { tag: 'cvs:cvs_muffled', weight: 26, label: 'Muffled heart sounds', redFlag: true },
      { tag: 'cvs:cvs_jvp', weight: 22, label: 'Raised JVP' },
      { tag: 'bp:any_hypo', weight: 18, label: 'Hypotension (Beck triad)' },
      { tags: ['ecg:ecg_low_volt', 'ecg:ecg_alternans'], weight: 22, label: 'Low voltage / electrical alternans' },
      { tag: 'sym:tr_chest_impact', weight: 16, label: 'Penetrating/blunt chest trauma' },
      { tag: 'sym:cp_positional', weight: 10, label: 'Positional chest pain' },
      { tag: 'hx:hx_malignancy', weight: 10, label: 'Malignancy (effusion risk)' },
      { tag: 'hx:hx_ckd', weight: 10, label: 'Uremia / CKD pericarditis' }
    ],
    summary: 'Fluid or blood compressing cardiac chambers inside the pericardial sac, restricting ventricular filling and causing obstructive shock.',
    stabilization: 'Gentle IV fluid bolus to maintain preload, avoid diuretics/vasodilators; urgent ultrasound-guided pericardiocentesis (or surgical window in trauma).',
    commonFindings: [
      { label: 'Beck triad: hypotension, raised JVP, muffled heart sounds', matchTags: ['bp:any_hypo', 'cvs:cvs_jvp', 'cvs:cvs_muffled'] },
      { label: 'Pulsus paradoxus (>10 mmHg inspiratory SBP drop)', matchTags: ['bp:any_hypo'] },
      { label: 'Low-voltage QRS or electrical alternans on ECG', matchTags: ['ecg:ecg_low_volt', 'ecg:ecg_alternans'] }
    ],
    redFlags: [
      'Penetrating chest trauma + hypotension + clear lungs',
      'PEA arrest or rapid hemodynamic collapse',
      'Type A aortic dissection causing hemopericardium (avoid full decompression before OR unless arresting)'
    ],
    tests: {
      physical: ['Check pulsus paradoxus with manual BP cuff', 'Inspect JVP & auscultate heart tones'],
      ancillary: ['STAT Bedside Cardiac POCUS (RV diastolic collapse, IVC plethora)', '12-lead ECG', 'CXR (globular cardiac silhouette)']
    }
  },
  {
    id: 'pericarditis',
    name: 'Acute Pericarditis',
    severity: 'URGENT',
    chiefComplaints: ['chest_pain'],
    crossCutting: false,
    basePrior: 10,
    signals: [
      { tag: 'sym:cp_positional', weight: 28, label: 'Better leaning forward' },
      { tag: 'sym:cp_pleuritic', weight: 16, label: 'Pleuritic sharp chest pain' },
      { tag: 'ecg:ecg_ste', weight: 14, label: 'Diffuse ST elevation' },
      { tag: 'temp:any_fever', weight: 10, label: 'Low-grade fever' },
      { tag: 'hx:hx_ckd', weight: 10, label: 'CKD / uremia' }
    ],
    summary: 'Inflammation of the pericardial sac (often viral, post-MI, or uremic) causing positional pleuritic chest pain.',
    stabilization: 'NSAIDs + Colchicine once ACS/tamponade excluded; urgent echo if effusion suspected.',
    commonFindings: [
      { label: 'Sharp pleuritic pain relieved by sitting up & leaning forward', matchTags: ['sym:cp_positional', 'sym:cp_pleuritic'] },
      { label: 'Pericardial friction rub on auscultation', matchTags: [] },
      { label: 'Diffuse concave ST elevation + PR depression', matchTags: ['ecg:ecg_ste'] }
    ],
    redFlags: ['Evolution into cardiac tamponade', 'Elevated troponin (myopericarditis)', 'Large pericardial effusion or fever >100.4°F'],
    tests: {
      physical: ['Auscultate left lower sternal border leaning forward in expiration for friction rub'],
      ancillary: ['12-lead ECG', 'Troponin & CRP/ESR', 'Bedside Echo (check effusion)']
    }
  },
  {
    id: 'gerd_gastritis',
    name: 'GERD / Gastritis',
    severity: 'STANDARD',
    chiefComplaints: ['chest_pain', 'vomiting', 'abd_pain'],
    crossCutting: false,
    basePrior: 12,
    signals: [
      { tag: 'sym:cp_post_meal', weight: 24, label: 'Burning reflux pain' },
      { tag: 'grid:epigastric', weight: 12, label: 'Epigastric discomfort' },
      { tag: 'bp:normal', weight: 6, label: 'Stable vitals' },
      { tag: 'ecg:ecg_ste', weight: -25, label: 'ST elevation argues against GERD' },
      { tag: 'bp:any_hypo', weight: -20, label: 'Hypotension argues against benign GERD' }
    ],
    summary: 'Acid-peptic reflux or gastritis mimicking cardiac chest pain; strictly a diagnosis of exclusion after ACS and aortic/PE emergencies are ruled out.',
    stabilization: 'Oral antacid/PPI trial ONLY after ECG & troponin/risk assessment exclude cardiac ischemia.',
    commonFindings: [
      { label: 'Burning retrosternal/epigastric pain after meals or lying flat', matchTags: ['sym:cp_post_meal', 'grid:epigastric'] }
    ],
    redFlags: ['Response to GI cocktail NEVER rules out ACS!', 'Forceful retching + severe pain + subcut emphysema = esophageal rupture'],
    tests: {
      physical: ['Confirm normal cardiac/pulmonary exam & stable vitals'],
      ancillary: ['12-lead ECG (mandatory in adult chest pain)', 'Troponin if any cardiac risk factors']
    }
  },
  {
    id: 'msk_chest_pain',
    name: 'Musculoskeletal Chest Pain (Costochondritis)',
    severity: 'STANDARD',
    chiefComplaints: ['chest_pain'],
    crossCutting: false,
    basePrior: 11,
    signals: [
      { tag: 'sym:cp_reproducible', weight: 26, label: 'Reproducible on palpation' },
      { tag: 'bp:normal', weight: 5, label: 'Normal vitals' },
      { tag: 'spo2:hypoxic', weight: -18, label: 'Hypoxia argues against MSK' },
      { tag: 'ecg:ecg_ste', weight: -25, label: 'ST elevation argues against MSK' }
    ],
    summary: 'Chest wall strain or costochondral inflammation; diagnosis of exclusion in adults with cardiovascular risk factors.',
    stabilization: 'Analgesia after dangerous cardiopulmonary causes are excluded.',
    commonFindings: [
      { label: 'Focal tenderness fully reproduced by palpating costochondral junctions', matchTags: ['sym:cp_reproducible'] },
      { label: 'Normal vitals, clear lungs, normal ECG', matchTags: ['bp:normal', 'resp:resp_clear'] }
    ],
    redFlags: ['Up to 15% of ACS patients have chest wall tenderness—exclude ACS/PE first in high-risk adults'],
    tests: {
      physical: ['Localized palpation of chest wall & thoracic spine'],
      ancillary: ['12-lead ECG (if >35y or risk factors)', 'CXR if post-trauma (rib fracture/PTX)']
    }
  },

  // ======================== RESPIRATORY & AIRWAY ========================
  {
    id: 'ad_heart_failure',
    name: 'Acute Decompensated Heart Failure (Pulmonary Edema)',
    severity: 'CRITICAL',
    chiefComplaints: ['sob', 'chest_pain'],
    crossCutting: true,
    basePrior: 18,
    signals: [
      { tag: 'sym:sob_orthopnea', weight: 22, label: 'Orthopnea / PND' },
      { tag: 'resp:resp_creps', weight: 24, label: 'Bilateral basal/diffuse creps' },
      { tag: 'pocus:pocus_blines', weight: 28, label: 'Diffuse B-lines on POCUS', redFlag: true },
      { tag: 'cvs:cvs_jvp', weight: 18, label: 'Raised JVP' },
      { tag: 'pic:pic_edema', weight: 16, label: 'Peripheral edema' },
      { tag: 'hx:hx_hf', weight: 20, label: 'Known heart failure' },
      { tag: 'hx:hx_htn', weight: 10, label: 'Hypertension' },
      { tag: 'bp:sev_hyper', weight: 14, label: 'Flash pulmonary edema (SCAPE)' },
      { tag: 'spo2:hypoxic', weight: 14, label: 'Hypoxia' },
      { tag: 'rhythm:afib', weight: 10, label: 'AFib trigger' }
    ],
    summary: 'Acute fluid overload or sympathetic crashing pulmonary edema (SCAPE) causing alveolar flooding and severe hypoxemia.',
    stabilization: 'Sit upright, NIV (CPAP/BiPAP) early, IV Nitroglycerin if hypertensive (SCAPE), IV Furosemide; check for ACS trigger.',
    commonFindings: [
      { label: 'Orthopnea, pink frothy sputum, severe air hunger', matchTags: ['sym:sob_orthopnea'] },
      { label: 'Bilateral crackles, raised JVP, peripheral edema, S3', matchTags: ['resp:resp_creps', 'cvs:cvs_jvp', 'pic:pic_edema'] },
      { label: 'Diffuse bilateral B-lines on lung ultrasound', matchTags: ['pocus:pocus_blines'] }
    ],
    redFlags: [
      'Hypotensive cardiogenic shock (avoid nitrates/excessive diuretics — needs inotropes)',
      'Silent ACS or acute valve rupture triggering flash pulmonary edema'
    ],
    tests: {
      physical: ['Check JVP, S3 gallop, basal-to-apical crepitations, sacral/pedal edema'],
      ancillary: ['12-lead ECG + Troponin (ACS trigger)', 'Bedside Lung + Cardiac POCUS', 'CXR (cephalization, Kerley B, bat-wing)', 'BNP/NT-proBNP, RFT, Electrolytes, ABG']
    }
  },
  {
    id: 'pneumonia',
    name: 'Community-Acquired / Severe Pneumonia',
    severity: 'URGENT',
    chiefComplaints: ['sob', 'fever', 'chest_pain', 'ams'],
    crossCutting: true,
    basePrior: 16,
    signals: [
      { tags: ['sym:sob_productive_cough', 'sym:fev_cough'], weight: 22, label: 'Productive cough' },
      { tag: 'temp:any_fever', weight: 18, label: 'Fever' },
      { tag: 'resp:resp_bronchial', weight: 18, label: 'Bronchial breathing' },
      { tag: 'resp:resp_dullness', weight: 14, label: 'Percussion dullness' },
      { tag: 'resp:resp_creps', weight: 18, label: 'Focal crackles' },
      { tag: 'sym:cp_pleuritic', weight: 12, label: 'Pleuritic chest pain' },
      { tag: 'spo2:hypoxic', weight: 14, label: 'Hypoxia' },
      { tag: 'rr:any_tachy', weight: 10, label: 'Tachypnea' },
      { tag: 'demo:elderly', weight: 10, label: 'Elderly (atypical sepsis)' }
    ],
    summary: 'Acute lower respiratory tract parenchymal infection; major cause of sepsis, hypoxemia, and delirium in older adults.',
    stabilization: 'Oxygen to target SpO₂ ≥94% (88–92% if COPD), early empiric IV antibiotics if septic/CURB-65 ≥2, blood cultures.',
    commonFindings: [
      { label: 'Fever, productive cough, dyspnea, pleuritic pain', matchTags: ['temp:any_fever', 'sym:fev_cough', 'sym:sob_productive_cough'] },
      { label: 'Focal crackles, dullness to percussion, bronchial breath sounds', matchTags: ['resp:resp_creps', 'resp:resp_bronchial', 'resp:resp_dullness'] }
    ],
    redFlags: ['Sepsis / hypotension or SpO₂ <90%', 'Confusion in elderly (CURB-65)', 'Parapneumonic empyema or multilobar collapse'],
    tests: {
      physical: ['Percuss & auscultate all lung zones for focal consolidation', 'Calculate CURB-65 score'],
      ancillary: ['Chest X-ray', 'CBC, CRP/Procalcitonin, RFT, Electrolytes', 'VBG/ABG + Lactate if tachypneic/hypoxic', 'Blood & sputum cultures']
    }
  },
  {
    id: 'copd_exacerbation',
    name: 'Acute COPD Exacerbation',
    severity: 'URGENT',
    chiefComplaints: ['sob'],
    crossCutting: false,
    basePrior: 15,
    signals: [
      { tag: 'hx:hx_copd', weight: 28, label: 'Known COPD' },
      { tag: 'resp:resp_wheeze', weight: 20, label: 'Expiratory wheeze / rhonchi' },
      { tag: 'abg:abg_resp_acidosis', weight: 26, label: 'Hypercapnic resp acidosis', redFlag: true },
      { tag: 'sym:sob_productive_cough', weight: 14, label: 'Increased sputum / cough' },
      { tag: 'demo:elderly', weight: 10, label: 'Older adult' },
      { tag: 'spo2:hypoxic', weight: 12, label: 'Hypoxia' }
    ],
    summary: 'Acute worsening of airflow obstruction and hypercapnic respiratory failure, commonly triggered by viral/bacterial infection or air pollution.',
    stabilization: 'Controlled O₂ targeting SpO₂ 88–92% (avoid hyperoxia!), nebulized SABA + ipratropium, systemic corticosteroids, early BiPAP if pH <7.35 with ↑pCO₂.',
    commonFindings: [
      { label: 'Prolonged expiration, diffuse wheeze, barrel chest, accessory muscle use', matchTags: ['resp:resp_wheeze'] },
      { label: 'Hypercapnia / respiratory acidosis on ABG/VBG', matchTags: ['abg:abg_resp_acidosis'] }
    ],
    redFlags: ['Silent chest or declining GCS (CO₂ narcosis — needs immediate BiPAP or intubation)', 'Underlying pneumothorax or PE mimicking exacerbation'],
    tests: {
      physical: ['Assess work of breathing, silent chest, asterixis (CO₂ retention)'],
      ancillary: ['ABG / VBG (check pH & pCO₂ immediately)', 'CXR (exclude pneumothorax, pneumonia, pulmonary edema)', 'ECG']
    }
  },
  {
    id: 'acute_severe_asthma',
    name: 'Acute Severe Asthma',
    severity: 'CRITICAL',
    chiefComplaints: ['sob'],
    crossCutting: false,
    basePrior: 16,
    signals: [
      { tag: 'hx:hx_asthma', weight: 28, label: 'Known Asthma' },
      { tag: 'sym:sob_wheeze_hx', weight: 22, label: 'Audible wheeze' },
      { tag: 'resp:resp_wheeze', weight: 22, label: 'Diffuse wheeze' },
      { tag: 'rr:sev_tachy', weight: 14, label: 'Severe tachypnea' },
      { tag: 'hr:sev_tachy', weight: 12, label: 'Severe tachycardia' },
      { tag: 'spo2:sev_hypoxia', weight: 18, label: 'Severe hypoxia' },
      { tag: 'abg:abg_resp_acidosis', weight: 24, label: 'Normal/high pCO₂ = tiring!', redFlag: true },
      { tag: 'demo:young', weight: 8, label: 'Young adult' }
    ],
    summary: 'Severe bronchospasm and airway inflammation; a rising pCO₂ or silent chest signals impending respiratory arrest.',
    stabilization: 'High-flow O₂, continuous nebulized Salbutamol + Ipratropium, early IV Hydrocortisone/Methylprednisolone, IV Magnesium Sulfate (2 g) if poor response.',
    commonFindings: [
      { label: 'Unable to speak full sentences, diffuse expiratory wheeze', matchTags: ['resp:resp_wheeze', 'sym:sob_wheeze_hx'] },
      { label: 'Silent chest, exhaustion, normal/elevated pCO₂ = life-threatening', matchTags: ['abg:abg_resp_acidosis'] }
    ],
    redFlags: ['Silent chest (too little airflow to wheeze)', 'Normal or rising pCO₂ on ABG (imminent crash)', 'Pneumothorax complicating severe air-trapping'],
    tests: {
      physical: ['Check ability to speak sentences, silent chest, cyanosis, exhaustion'],
      ancillary: ['ABG/VBG (rising pCO₂ is an emergency)', 'Peak flow if able (never delay meds)', 'CXR only if focal signs/suspected PTX']
    }
  },
  {
    id: 'anaphylaxis',
    name: 'Anaphylaxis',
    severity: 'CRITICAL',
    chiefComplaints: ['anaphylaxis_swelling', 'sob', 'syncope', 'rash'],
    crossCutting: true,
    basePrior: 18,
    signals: [
      { tag: 'sym:ana_allergen', weight: 28, label: 'Rapid onset post-allergen', redFlag: true },
      { tag: 'skin:gen_stridor', weight: 32, label: 'Stridor / airway threat', redFlag: true },
      { tag: 'po:po_angioedema', weight: 28, label: 'Tongue / lip / uvular swelling', redFlag: true },
      { tag: 'skin:gen_angioedema', weight: 24, label: 'Angioedema', redFlag: true },
      { tags: ['skin:gen_urticaria', 'sym:ana_hives'], weight: 22, label: 'Generalized urticaria' },
      { tags: ['sym:ana_wheeze', 'resp:resp_wheeze'], weight: 18, label: 'Bronchospasm / wheeze' },
      { tag: 'sym:ana_hoarse', weight: 22, label: 'Hoarse voice (laryngeal edema)', redFlag: true },
      { tag: 'sym:ana_throat_tight', weight: 24, label: 'Throat tightness', redFlag: true },
      { tag: 'bp:any_hypo', weight: 20, label: 'Distributive shock', redFlag: true }
    ],
    summary: 'Rapid systemic mast-cell reaction causing airway edema, bronchospasm, and distributive shock.',
    stabilization: 'IM Epinephrine 0.5 mg (1:1000) anterolateral thigh IMMEDIATELY (repeat q5–15 min); supine with legs up, high-flow O₂, IV crystalloid bolus; prepare early airway if stridor.',
    commonFindings: [
      { label: 'Acute urticaria/angioedema + respiratory compromise or hypotension', matchTags: ['skin:gen_urticaria', 'bp:any_hypo'] },
      { label: 'Stridor, hoarseness, tongue/uvular swelling', matchTags: ['skin:gen_stridor', 'po:po_angioedema', 'sym:ana_hoarse'] }
    ],
    redFlags: ['Up to 10–20% lack skin hives initially!', 'Stridor or rapid tongue swelling = early intubation before complete airway closure', 'Biphasic reaction recurrence after 4–8 hours'],
    tests: {
      physical: ['Inspect oropharynx/uvula, listen for stridor over neck, check lungs & BP'],
      ancillary: ['Clinical diagnosis — NEVER delay IM Epinephrine for labs', 'Serum Tryptase if diagnosis uncertain after stabilization']
    }
  },
  {
    id: 'isolated_angioedema',
    name: 'Isolated Angioedema (Drug / ACEi)',
    severity: 'URGENT',
    chiefComplaints: ['anaphylaxis_swelling', 'sob'],
    crossCutting: false,
    basePrior: 12,
    signals: [
      { tag: 'sym:ana_acei', weight: 32, label: 'On ACE-inhibitor medication', redFlag: true },
      { tags: ['skin:gen_angioedema', 'po:po_angioedema'], weight: 26, label: 'Lip / tongue / facial swelling' },
      { tag: 'skin:gen_stridor', weight: 24, label: 'Airway stridor!', redFlag: true },
      { tag: 'sym:ana_hives', weight: -12, label: 'Hives shift likelihood toward true anaphylaxis' }
    ],
    summary: 'Bradykinin-mediated (e.g., ACEi) or idiopathic mucosal/submucosal swelling without urticaria or hypotension; antihistamines and steroids often fail in bradykinin angioedema.',
    stabilization: 'Assess airway IMMEDIATELY! Early awake fiberoptic intubation if tongue base/floor of mouth/larynx involved; stop ACEi permanently (consider FFP/icatibant if severe bradykinin angioedema).',
    commonFindings: [
      { label: 'Painless asymmetric lip, tongue, or facial swelling without hives or shock', matchTags: ['skin:gen_angioedema', 'po:po_angioedema', 'sym:ana_acei'] }
    ],
    redFlags: ['Voice change, drooling, or stridor = impending airway obstruction requiring urgent ENT/anesthesia backup'],
    tests: {
      physical: ['Inspect tongue, floor of mouth, uvula; nasopharyngoscopy if hoarse/throat tight'],
      ancillary: ['Medication review (ACEi/ARB/NSAID); C4/C1-inhibitor levels only if recurrent unexplained']
    }
  },
  {
    id: 'pulmonary_tb',
    name: 'Pulmonary Tuberculosis / TB Pleural Effusion',
    severity: 'URGENT',
    chiefComplaints: ['sob', 'chest_pain', 'fever'],
    crossCutting: false,
    basePrior: 13,
    signals: [
      { tag: 'sym:sob_chronic_tb', weight: 26, label: 'Chronic cough (>2 wks)', redFlag: true },
      { tag: 'sym:sob_weight_loss', weight: 16, label: 'Weight loss' },
      { tag: 'sym:sob_night_sweats', weight: 16, label: 'Night sweats' },
      { tag: 'sym:cp_hemoptysis', weight: 18, label: 'Hemoptysis' },
      { tag: 'dur:gt3d', weight: 12, label: 'Prolonged duration (> 3 days)' },
      { tags: ['resp:resp_dec_left', 'resp:resp_dec_right', 'resp:resp_dullness'], weight: 14, label: 'Unilateral effusion / dullness / dec air entry' },
      { tag: 'hx:hx_immuno', weight: 12, label: 'Immunocompromised / HIV' },
      { tag: 'hx:hx_dm', weight: 8, label: 'Diabetes (TB risk)' }
    ],
    summary: 'High-prevalence respiratory emergency in India presenting with subacute/chronic cough, large unilateral pleural effusion, or miliary TB.',
    stabilization: 'Isolate/mask immediately! Drain large symptomatic pleural effusion carefully (avoid re-expansion edema); assess for massive hemoptysis or TB meningitis.',
    commonFindings: [
      { label: 'Chronic cough >2 weeks, evening fever, night sweats, weight loss, stony dullness', matchTags: ['sym:sob_chronic_tb', 'sym:sob_night_sweats', 'resp:resp_dullness'] }
    ],
    redFlags: ['Look for TB meningitis if headache/altered sensorium coexists', 'Large pleural effusion causing mediastinal shift / hypoxia'],
    tests: {
      physical: ['Check percussion dullness (effusion), bronchial breath sounds, cervical lymphadenopathy, cachexia'],
      ancillary: ['Chest X-ray', 'Sputum AFB + CBNAAT (GeneXpert)', 'Diagnostic pleural tap (lymphocytic, ADA) if effusion', 'CBC, RFT, LFT, HIV screen']
    }
  },
  {
    id: 'massive_hemoptysis',
    name: 'Massive Hemoptysis (Airway Emergency)',
    severity: 'CRITICAL',
    chiefComplaints: ['sob', 'chest_pain'],
    crossCutting: true,
    basePrior: 10,
    signals: [
      { tag: 'sym:cp_hemoptysis', weight: 40, label: 'Frank hemoptysis', redFlag: true },
      { tag: 'spo2:hypoxic', weight: 16, label: 'Hypoxia' },
      { tag: 'bp:any_hypo', weight: 14, label: 'Shock' },
      { tag: 'sym:sob_chronic_tb', weight: 16, label: 'Chronic TB / bronchiectasis risk' },
      { tag: 'hx:hx_malignancy', weight: 12, label: 'Lung malignancy' },
      { tag: 'hx:hx_anticoag', weight: 12, label: 'Anticoagulant use' }
    ],
    summary: 'Life-threatening airway flooding (>200–300 mL/24h or any hemoptysis causing hypoxia/instability) from TB/aspergilloma, bronchiectasis, lung cancer, or PE.',
    stabilization: 'AIRWAY PROTECTION FIRST! Lay patient LATERAL DECUBITUS WITH BLEEDING LUNG DOWN to keep good lung clear! High-flow O₂, large-bore IVs, IV Tranexamic acid + nebulized TXA, reverse anticoagulants, urgent single-lumen large ETT (≥8.0) / pulmonology / IR bronchial artery embolization.',
    commonFindings: [
      { label: 'Coughing frank bright red blood + hypoxia/gurgling + asymmetric lung creps', matchTags: ['sym:cp_hemoptysis', 'spo2:hypoxic'] }
    ],
    redFlags: ['Massive hemoptysis kills by ASPHYXIATION, not exsanguination — never lay bleeding lung up!'],
    tests: {
      physical: ['Identify bleeding side (chest exam/prior CXR), airway patency, suction readiness'],
      ancillary: ['Type & crossmatch PRBC, CBC, Coag/INR', 'CXR / CT Chest Angiogram (bronchial arteries) once airway secure']
    }
  },
  {
    id: 'peritonsillar_abscess',
    name: 'Peritonsillar Abscess (Quinsy)',
    severity: 'URGENT',
    chiefComplaints: ['fever', 'anaphylaxis_swelling'],
    crossCutting: false,
    basePrior: 9,
    signals: [
      { tag: 'po:po_trismus', weight: 28, label: 'Trismus', redFlag: true },
      { tag: 'po:po_uvular_shift', weight: 32, label: 'Uvular deviation', redFlag: true },
      { tag: 'po:po_exudate', weight: 20, label: 'Tonsillar exudate' },
      { tag: 'sym:ana_fever', weight: 14, label: 'Fever / sore throat' },
      { tag: 'temp:any_fever', weight: 12, label: 'Fever' }
    ],
    summary: 'Suppurative collection in the peritonsillar space causing severe unilateral odynophagia, trismus, "hot potato" voice, and uvular shift.',
    stabilization: 'IV fluids, IV Amoxicillin-Clavulanate / Ceftriaxone + Metronidazole + single-dose IV Dexamethasone, ENT urgent needle aspiration / I&D.',
    commonFindings: [
      { label: 'Unilateral tonsillar bulge pushing uvula to opposite side + trismus + fever', matchTags: ['po:po_uvular_shift', 'po:po_trismus', 'temp:any_fever'] }
    ],
    redFlags: ['Stridor, drooling, or neck stiffness/swelling = progression to parapharyngeal/retropharyngeal deep neck abscess!'],
    tests: {
      physical: ['Inspect oropharynx gently for uvular deviation & asymmetric tonsil bulge, measure mouth opening'],
      ancillary: ['Point-of-care intraoral/submandibular ultrasound or CT Neck if deep space extension suspected', 'CBC']
    }
  },
  {
    id: 'ludwig_deep_neck',
    name: 'Ludwig Angina / Deep Neck Space Airway Threat',
    severity: 'CRITICAL',
    chiefComplaints: ['fever', 'sob', 'anaphylaxis_swelling'],
    crossCutting: true,
    basePrior: 8,
    signals: [
      { tag: 'skin:gen_stridor', weight: 34, label: 'Stridor / airway threat', redFlag: true },
      { tag: 'po:po_trismus', weight: 26, label: 'Trismus', redFlag: true },
      { tag: 'po:po_angioedema', weight: 24, label: 'Floor-of-mouth / tongue elevation' },
      { tag: 'sym:ana_hoarse', weight: 18, label: 'Muffled / hoarse voice' },
      { tag: 'temp:any_fever', weight: 14, label: 'Fever' }
    ],
    summary: 'Rapidly spreading cellulitis/abscess of submandibular/retropharyngeal spaces pushing tongue upward/backward into the airway and threatening descending mediastinitis.',
    stabilization: 'Sit upright, call Anesthesia + ENT IMMEDIATELY for awake fiberoptic intubation or surgical airway (DO NOT paralyze blindly!), IV broad-spectrum antibiotics (Pip-Tazo/Meropenem + Clindamycin).',
    commonFindings: [
      { label: 'Woody brawny submandibular swelling, elevated floor of mouth, drooling, trismus, stridor', matchTags: ['po:po_trismus', 'po:po_angioedema', 'skin:gen_stridor'] }
    ],
    redFlags: ['Stridor or inability to handle secretions = immediate controlled surgical/awake airway!'],
    tests: {
      physical: ['Palpate submandibular space for woody induration, check tongue elevation & stridor'],
      ancillary: ['CT Neck with contrast ONLY after airway is secured or cleared by ENT', 'Blood cultures, CBC, Lactate']
    }
  },

  // ======================== ABDOMINAL, GI & HEPATOBILIARY ========================
  {
    id: 'ectopic_pregnancy',
    name: 'Ruptured / Unruptured Ectopic Pregnancy',
    severity: 'CRITICAL',
    chiefComplaints: ['abd_pain', 'syncope', 'presyncope', 'flank_pain', 'dysuria', 'vomiting'],
    crossCutting: true,
    requiresFemale: true,
    requiresPregnancy: true,
    basePrior: 14,
    signals: [
      { tag: 'demo:preg_possible', weight: 24, label: 'Chance of pregnancy / Pregnant', redFlag: true },
      { tag: 'sym:abd_missed_menses', weight: 22, label: 'Missed period (amenorrhea)' },
      { tag: 'pv:pv_bleeding', weight: 18, label: 'PV bleeding' },
      { tag: 'sym:syn_bleed', weight: 16, label: 'Heavy PV/PR bleeding' },
      { tags: ['pv:pv_cmt', 'pv:pv_adnexal', 'pv:pv_mass'], weight: 26, label: 'Cervical motion / adnexal tenderness', redFlag: true },
      { tag: 'pocus:pocus_fast_pos', weight: 28, label: 'FAST free fluid (+)', redFlag: true },
      { tags: ['grid:rif', 'grid:lif', 'grid:hypogastric'], weight: 16, label: 'Lower abdominal / iliac localization' },
      { tag: 'bp:any_hypo', weight: 16, label: 'Hemorrhagic shock' },
      { tag: 'phys:shock_index_high', weight: 14, label: 'Elevated Shock Index' },
      { tag: 'pic:pic_pallor', weight: 10, label: 'Pallor' },
      { tag: 'demo:elderly', weight: -30, label: 'Post-menopausal age' }
    ],
    summary: 'Implantation outside the uterine cavity; rupture leads to rapid intraperitoneal hemorrhage and hemorrhagic shock in reproductive-age females.',
    stabilization: '2 large-bore IVs, type & crossmatch, immediate Urine/Serum β-hCG + bedside FAST/pelvic US, emergent OB/GYN laparoscopy if ruptured.',
    commonFindings: [
      { label: 'Lower abdominal/pelvic pain + PV bleeding + missed period', matchTags: ['grid:hypogastric', 'pv:pv_bleeding', 'sym:abd_missed_menses'] },
      { label: 'Unexplained syncope or shock in reproductive-age female', matchTags: ['bp:any_hypo', 'phys:shock_index_high'] },
      { label: 'Free fluid in pouch of Douglas / Morison pouch on POCUS', matchTags: ['pocus:pocus_fast_pos'] }
    ],
    redFlags: ['Shoulder-tip pain (diaphragmatic irritation from hemoperitoneum)', 'Syncope + mild lower abdominal pain + tachycardia before BP drops'],
    tests: {
      physical: ['Gentle abdominal palpation & pelvic/speculum exam if stable'],
      ancillary: ['STAT Urine / Serum β-hCG', 'Bedside FAST + Transabdominal/TVS Pelvic Ultrasound', 'CBC, Blood group & crossmatch, VBG/Lactate']
    }
  },
  {
    id: 'testicular_torsion',
    name: 'Testicular Torsion (Acute Scrotum)',
    severity: 'CRITICAL',
    chiefComplaints: ['abd_pain', 'flank_pain', 'dysuria'],
    crossCutting: false,
    requiresMale: true,
    basePrior: 6,
    signals: [
      { tag: 'sym:abd_scrotal_groin', weight: 42, label: 'Acute scrotal / groin pain', redFlag: true },
      { tag: 'demo:male', weight: 12, label: 'Male patient' },
      { tag: 'demo:young', weight: 14, label: 'Young male' },
      { tag: 'sym:abd_sudden_severe', weight: 14, label: 'Sudden severe onset' },
      { tags: ['grid:rif', 'grid:lif', 'grid:hypogastric'], weight: 10, label: 'Referred lower abdominal pain' },
      { tag: 'demo:female', weight: -45, label: 'Female excludes testicular torsion' }
    ],
    summary: 'Twisting of spermatic cord causing testicular ischemia; frequently presents as sudden lower abdominal pain and vomiting in young males.',
    stabilization: 'NPO + IMMEDIATE Urology surgical detorsion (salvage rate drops steeply after 6 hours!). Do NOT delay OR for ultrasound if clinical exam is classic!',
    commonFindings: [
      { label: 'Sudden severe unilateral scrotal/lower-quadrant pain + nausea/vomiting + high-riding transverse testis + absent cremasteric reflex', matchTags: ['sym:abd_scrotal_groin', 'sym:abd_sudden_severe'] }
    ],
    redFlags: ['Always examine external genitalia in EVERY young male with lower abdominal or flank pain!'],
    tests: {
      physical: ['Check testicular lie (high-riding/horizontal), Prehn sign, and cremasteric reflex'],
      ancillary: ['Color Doppler Scrotal Ultrasound ONLY if equivocal & immediately available (never delay >6h window)']
    }
  },
  {
    id: 'ruptured_aaa',
    name: 'Ruptured / Symptomatic Abdominal Aortic Aneurysm (AAA)',
    severity: 'CRITICAL',
    chiefComplaints: ['abd_pain', 'back_pain', 'flank_pain', 'syncope', 'presyncope'],
    crossCutting: true,
    basePrior: 10,
    signals: [
      { tag: 'pocus:pocus_aaa', weight: 40, label: 'Dilated aorta >3 cm on POCUS', redFlag: true },
      { tag: 'demo:elderly', weight: 18, label: 'Age ≥ 65' },
      { tag: 'demo:male', weight: 8, label: 'Male risk' },
      { tag: 'bp:any_hypo', weight: 18, label: 'Hypotension' },
      { tag: 'sym:abd_sudden_severe', weight: 16, label: 'Sudden catastrophic onset' },
      { tags: ['sym:abd_radiate_back', 'sym:bp_radiate_abd'], weight: 16, label: 'Back / flank / abdominal radiation' },
      { tags: ['sym:bp_tearing_sudden', 'sym:flk_tearing_sudden'], weight: 18, label: 'Sudden tearing back/flank pain' },
      { tag: 'abd:abd_mass', weight: 18, label: 'Pulsatile abdominal mass' },
      { tags: ['grid:umbilical', 'grid:epigastric'], weight: 12, label: 'Central / epigastric localization' },
      { tag: 'hx:hx_htn', weight: 10, label: 'HTN / atherosclerosis' }
    ],
    summary: 'Acute aneurysmal rupture into retroperitoneum or peritoneum; classically mimics renal colic, low back pain, or syncope in older adults.',
    stabilization: '2 large-bore IVs, permissive hypotension (SBP 70–90 if awake), massive transfusion protocol, immediate vascular surgery activation.',
    commonFindings: [
      { label: 'Sudden abdominal/flank/back pain + hypotension/syncope in age >60', matchTags: ['demo:elderly', 'bp:any_hypo', 'sym:abd_radiate_back'] },
      { label: 'Pulsatile periumbilical mass + decreased femoral pulses', matchTags: ['abd:abd_mass'] },
      { label: 'Aortic diameter >3 cm on bedside ultrasound', matchTags: ['pocus:pocus_aaa'] }
    ],
    redFlags: ['FIRST-TIME "renal colic" or acute LBP + hypotension in age >60 = AAA until proven otherwise!', 'Transient syncope followed by apparent recovery'],
    tests: {
      physical: ['Palpate central abdomen gently for pulsatile mass + check bilateral femoral pulses'],
      ancillary: ['STAT Bedside Aorta POCUS + FAST', 'CT Angiogram Abdomen/Pelvis (ONLY if stable!)', 'Type & crossmatch 6 units PRBC']
    }
  },
  {
    id: 'mesenteric_ischemia',
    name: 'Acute Mesenteric Ischemia',
    severity: 'CRITICAL',
    chiefComplaints: ['abd_pain', 'vomiting'],
    crossCutting: false,
    basePrior: 10,
    signals: [
      { tag: 'rhythm:afib', weight: 26, label: 'AFib (embolic source)', redFlag: true },
      { tag: 'sym:abd_sudden_severe', weight: 20, label: 'Sudden severe pain' },
      { tag: 'abd:abd_soft', weight: 12, label: 'Pain out of proportion to soft abdomen' },
      { tag: 'abg:abg_crit_lactate', weight: 22, label: 'Markedly elevated lactate', redFlag: true },
      { tag: 'abg:abg_met_acidosis', weight: 14, label: 'Metabolic acidosis' },
      { tag: 'demo:elderly', weight: 14, label: 'Elderly' },
      { tag: 'hx:hx_cad', weight: 10, label: 'Vascular disease' },
      { tag: 'pr:pr_fresh_bleed', weight: 10, label: 'Late bloody stool' }
    ],
    summary: 'Embolic or thrombotic occlusion of mesenteric vessels leading to bowel infarction; early exam is famously benign compared to severe pain.',
    stabilization: 'NPO, NG tube, IV crystalloids, broad-spectrum antibiotics, IV heparin if no bleed, emergent CT angiogram + vascular/general surgery.',
    commonFindings: [
      { label: 'Severe acute abdominal pain OUT OF PROPORTION to soft benign exam', matchTags: ['sym:abd_sudden_severe', 'abd:abd_soft'] },
      { label: 'Atrial fibrillation or vascular disease + unexplained lactic acidosis', matchTags: ['rhythm:afib', 'abg:abg_crit_lactate'] }
    ],
    redFlags: ['Normal initial lactate does NOT exclude early mesenteric ischemia', 'Late peritonitis + shock indicates transmural bowel necrosis'],
    tests: {
      physical: ['Document pain severity vs mild tenderness, check rhythm & peripheral pulses'],
      ancillary: ['CT Angiogram Abdomen/Pelvis (arterial + venous phase)', 'VBG/ABG + Lactate + WBC + D-dimer']
    }
  },
  {
    id: 'perforated_viscus',
    name: 'Perforated Hollow Viscus (Peptic Ulcer / Bowel)',
    severity: 'CRITICAL',
    chiefComplaints: ['abd_pain'],
    crossCutting: false,
    basePrior: 14,
    signals: [
      { tag: 'abd:abd_rigidity', weight: 32, label: 'Board-like rigidity', redFlag: true },
      { tag: 'abd:abd_peritonism', weight: 24, label: 'Diffuse peritonism / rebound', redFlag: true },
      { tag: 'sym:abd_sudden_severe', weight: 18, label: 'Sudden severe onset' },
      { tag: 'abd:abd_bs_absent', weight: 14, label: 'Absent bowel sounds' },
      { tag: 'grid:epigastric', weight: 12, label: 'Epigastric onset' },
      { tag: 'sym:gib_nsaid', weight: 12, label: 'NSAID / steroid use' },
      { tag: 'bp:any_hypo', weight: 10, label: 'Septic / hypovolemic shock' }
    ],
    summary: 'Perforation of stomach, duodenum, or bowel releasing caustic contents and air into the peritoneal cavity.',
    stabilization: 'NPO, IV crystalloids, broad-spectrum IV antibiotics + PPI, NG decompression, urgent surgical consult.',
    commonFindings: [
      { label: 'Abrupt severe abdominal pain + rigid "board-like" abdomen', matchTags: ['sym:abd_sudden_severe', 'abd:abd_rigidity'] },
      { label: 'Patient lies completely still; rebound tenderness & absent bowel sounds', matchTags: ['abd:abd_peritonism', 'abd:abd_bs_absent'] }
    ],
    redFlags: ['Elderly or steroid users may have blunted rigidity despite perforation', 'Free air under diaphragm on erect CXR (absent in ~20%)'],
    tests: {
      physical: ['Test cough/percussion tenderness & involuntary guarding across all 9 regions'],
      ancillary: ['Erect CXR (pneumoperitoneum) or CT Abdomen/Pelvis', 'VBG/Lactate, CBC, Amylase/Lipase, LFT, Type & screen']
    }
  },
  {
    id: 'appendicitis',
    name: 'Acute Appendicitis',
    severity: 'URGENT',
    chiefComplaints: ['abd_pain'],
    crossCutting: false,
    basePrior: 16,
    signals: [
      { tag: 'grid:rif', weight: 28, label: 'RIF localization', redFlag: true },
      { tag: 'sym:abd_migratory_rif', weight: 24, label: 'Periumbilical → RIF migration' },
      { tags: ['abd:abd_guarding', 'abd:abd_rebound'], weight: 18, label: 'Localized guarding / rebound' },
      { tag: 'abd:abd_tenderness', weight: 12, label: 'Tenderness' },
      { tag: 'temp:any_fever', weight: 10, label: 'Low-grade fever' },
      { tag: 'demo:young', weight: 8, label: 'Young adult' }
    ],
    summary: 'Acute inflammation of the appendix; risk of perforation and peritonitis increases significantly after 24–36 hours.',
    stabilization: 'NPO, IV fluids, analgesia (does NOT mask exam), surgical review; antibiotics if perforated or pre-op.',
    commonFindings: [
      { label: 'Periumbilical pain migrating to RIF (McBurney point)', matchTags: ['sym:abd_migratory_rif', 'grid:rif'] },
      { label: 'Anorexia, nausea, low-grade fever, Rovsing/Psoas signs', matchTags: ['temp:any_fever'] }
    ],
    redFlags: ['Sudden transient pain relief followed by diffuse peritonism = perforation', 'Always exclude ectopic pregnancy in reproductive-age females'],
    tests: {
      physical: ['McBurney tenderness, Rovsing sign, Psoas/Obturator signs, rebound'],
      ancillary: ['Urine β-hCG (all reproductive females)', 'CBC, CRP, Urinalysis', 'Ultrasound Abdomen / CT Abdomen-Pelvis']
    }
  },
  {
    id: 'acute_cholecystitis',
    name: 'Acute Cholecystitis',
    severity: 'URGENT',
    chiefComplaints: ['abd_pain', 'vomiting', 'fever'],
    crossCutting: false,
    basePrior: 14,
    signals: [
      { tag: 'abd:abd_murphy', weight: 32, label: "Murphy's sign (+)", redFlag: true },
      { tag: 'grid:rhc', weight: 24, label: 'RHC localization' },
      { tag: 'pocus:pocus_gallbladder', weight: 28, label: 'Gallstones / wall thickening on POCUS' },
      { tag: 'sym:abd_post_fatty', weight: 18, label: 'Worse after fatty meal' },
      { tag: 'sym:fev_ruq_pain', weight: 14, label: 'RUQ pain' },
      { tag: 'temp:any_fever', weight: 10, label: 'Low-grade fever' }
    ],
    summary: 'Gallbladder inflammation caused by cystic duct stone impaction; risk of gangrenous cholecystitis or empyema if untreated.',
    stabilization: 'NPO, IV fluids, analgesia (NSAID/opioid), IV Ceftriaxone + Metronidazole if febrile/leukocytosis, surgical consult for laparoscopic cholecystectomy.',
    commonFindings: [
      { label: 'Constant RUQ / epigastric pain after fatty meal + positive Murphy sign', matchTags: ['grid:rhc', 'sym:abd_post_fatty', 'abd:abd_murphy'] },
      { label: 'Gallstones + gallbladder wall >3 mm + pericholecystic fluid on POCUS', matchTags: ['pocus:pocus_gallbladder'] }
    ],
    redFlags: ['Jaundice + rigors + hypotension/confusion = Ascending Cholangitis (needs emergent ERCP!)', 'Elderly diabetic = emphysematous cholecystitis'],
    tests: {
      physical: ["Check Murphy's sign, confirm absence of jaundice/shock"],
      ancillary: ['Bedside RUQ Ultrasound', 'CBC, LFT, Lipase']
    }
  },
  {
    id: 'ascending_cholangitis',
    name: 'Ascending Cholangitis (Biliary Sepsis)',
    severity: 'CRITICAL',
    chiefComplaints: ['fever', 'abd_pain', 'ams'],
    crossCutting: true,
    basePrior: 10,
    signals: [
      { tag: 'pic:pic_icterus', weight: 26, label: 'Icterus (Charcot triad)', redFlag: true },
      { tag: 'sym:fev_ruq_pain', weight: 20, label: 'RUQ pain' },
      { tag: 'sym:abd_jaundice', weight: 22, label: 'Jaundice / dark urine' },
      { tag: 'temp:any_fever', weight: 18, label: 'High fever' },
      { tag: 'sym:fev_rigors', weight: 16, label: 'Chills / rigors' },
      { tag: 'grid:rhc', weight: 18, label: 'RHC localization' },
      { tag: 'bp:any_hypo', weight: 18, label: 'Reynolds pentad shock', redFlag: true },
      { tag: 'gcs:altered', weight: 16, label: 'Reynolds pentad AMS', redFlag: true }
    ],
    summary: 'Life-threatening infected biliary obstruction (Charcot triad: Fever + Jaundice + RUQ pain; Reynolds pentad adds shock + confusion).',
    stabilization: 'Fluid resuscitation, blood cultures, broad-spectrum IV antibiotics (Pip-Tazo/Cefoperazone-Sulbactam/Meropenem), URGENT biliary decompression (ERCP / PTBD)!',
    commonFindings: [
      { label: 'Charcot triad: Fever/rigors + jaundice + RUQ pain', matchTags: ['temp:any_fever', 'pic:pic_icterus', 'grid:rhc'] },
      { label: 'Reynolds pentad: + hypotension + altered mental status', matchTags: ['bp:any_hypo', 'gcs:altered'] }
    ],
    redFlags: ['Antibiotics alone DO NOT cure obstructed cholangitis — arrange urgent ERCP/PTBD'],
    tests: {
      physical: ['Check scleral icterus, RUQ tenderness, BP, mental status'],
      ancillary: ['RUQ Ultrasound (CBD dilation/stone)', 'LFT (conjugated hyperbilirubinemia + ↑ALP), CBC, Coag, Lactate, Blood cultures']
    }
  },
  {
    id: 'pancreatitis',
    name: 'Acute Pancreatitis',
    severity: 'URGENT',
    chiefComplaints: ['abd_pain', 'vomiting', 'back_pain'],
    crossCutting: false,
    basePrior: 14,
    signals: [
      { tag: 'grid:epigastric', weight: 22, label: 'Epigastric localization' },
      { tags: ['sym:abd_radiate_back', 'sym:vom_epigastric'], weight: 24, label: 'Epigastric pain radiating to back' },
      { tag: 'sym:bp_radiate_abd', weight: 16, label: 'Back pain radiating from abdomen' },
      { tag: 'hx:hx_etoh', weight: 18, label: 'Alcohol use' },
      { tag: 'pocus:pocus_gallbladder', weight: 14, label: 'Gallstones on POCUS' },
      { tag: 'abd:abd_tenderness', weight: 10, label: 'Epigastric tenderness' },
      { tag: 'hr:any_tachy', weight: 8, label: 'Third-spacing tachycardia' }
    ],
    summary: 'Acute pancreatic inflammation (most commonly gallstones or alcohol) causing severe third-spacing and systemic inflammatory response.',
    stabilization: 'Goal-directed Ringers Lactate resuscitation, IV opioids/antiemetics, NPO briefly then early enteral nutrition once tolerated.',
    commonFindings: [
      { label: 'Severe epigastric pain boring straight through to back + persistent vomiting', matchTags: ['grid:epigastric', 'sym:abd_radiate_back'] },
      { label: 'Gallstone or alcohol history, tachycardia, mild fever', matchTags: ['hx:hx_etoh', 'hr:any_tachy'] }
    ],
    redFlags: ['Hypotension, oliguria, hypocalcemia, or hypoxia (ARDS) = severe pancreatitis', 'Always exclude inferior STEMI & perforated ulcer in epigastric pain'],
    tests: {
      physical: ['Assess hydration status, epigastric tenderness, respiratory rate'],
      ancillary: ['Serum Lipase (>3x ULN)', 'LFTs, Triglycerides, Calcium, BUN/Cr, CBC', 'RUQ Ultrasound (check gallstones)', 'ECG (exclude inferior MI)']
    }
  },
  {
    id: 'bowel_obstruction',
    name: 'Acute Bowel Obstruction (SBO / LBO)',
    severity: 'URGENT',
    chiefComplaints: ['abd_pain', 'vomiting'],
    crossCutting: false,
    basePrior: 14,
    signals: [
      { tag: 'sym:abd_obstipation', weight: 26, label: 'Unable to pass flatus / stool', redFlag: true },
      { tags: ['sym:abd_vomit', 'sym:vom_bilious'], weight: 22, label: 'Bilious / feculent vomiting', redFlag: true },
      { tag: 'abd:abd_hernia', weight: 28, label: 'Irreducible / tender hernia', redFlag: true },
      { tag: 'abd:abd_distension', weight: 20, label: 'Abdominal distension' },
      { tag: 'abd:abd_bs_hyper', weight: 16, label: 'High-pitched / hyperactive bowel sounds' },
      { tag: 'abd:abd_bs_absent', weight: 14, label: 'Absent sounds (late/strangulated)' },
      { tag: 'pr:pr_mass_stool', weight: 12, label: 'Impacted stool / palpable rectal mass' },
      { tag: 'hx:hx_surgery', weight: 10, label: 'Prior surgical adhesions risk' },
      { tag: 'hx:hx_malignancy', weight: 10, label: 'Malignancy (LBO risk)' }
    ],
    summary: 'Mechanical blockage of small or large bowel (adhesions, hernia, volvulus, tumor) risking strangulation and perforation.',
    stabilization: 'NPO, IV fluid resuscitation + electrolyte correction, NG tube decompression, urgent surgery consult (especially if strangulated/hernia).',
    commonFindings: [
      { label: 'Colicky pain, bilious/feculent vomiting, obstipation, abdominal distension', matchTags: ['sym:abd_obstipation', 'abd:abd_distension'] },
      { label: 'Previous abdominal scars or incarcerated inguinal/femoral hernia', matchTags: ['abd:abd_hernia', 'hx:hx_surgery'] }
    ],
    redFlags: ['Fever, tachycardia, constant pain, peritonism, or high lactate = strangulation / closed-loop obstruction!'],
    tests: {
      physical: ['Inspect ALL surgical scars & hernial orifices (inguinal/femoral/umbilical) + PR exam'],
      ancillary: ['CT Abdomen/Pelvis with contrast (or erect/supine abdominal X-ray)', 'VBG + Lactate + Electrolytes (K⁺/Cl⁻) + RFT']
    }
  },
  {
    id: 'acute_gastroenteritis',
    name: 'Acute Gastroenteritis / Infectious Diarrhea',
    severity: 'STANDARD',
    chiefComplaints: ['diarrhea', 'vomiting', 'abd_pain', 'fever'],
    crossCutting: false,
    basePrior: 13,
    signals: [
      { tags: ['sym:abd_watery_diarrhea', 'sym:fev_diarrhea'], weight: 22, label: 'Watery diarrhea' },
      { tags: ['sym:abd_bloody_diarrhea', 'sym:dia_bloody'], weight: 18, label: 'Bloody / mucoid diarrhea' },
      { tag: 'sym:dia_sick_contacts', weight: 12, label: 'Outside food / sick contacts' },
      { tag: 'sym:fev_abd_cramps', weight: 12, label: 'Abdominal cramps' },
      { tag: 'skin:gen_dehydrated', weight: 10, label: 'Dehydration' },
      { tag: 'abd:abd_bs_hyper', weight: 10, label: 'Hyperactive bowel sounds' },
      { tag: 'abd:abd_peritonism', weight: -20, label: 'Peritonism argues against simple AGE' }
    ],
    summary: 'Acute viral or bacterial GI infection causing vomiting and/or diarrhea; assess volume status and rule out surgical/metabolic mimics.',
    stabilization: 'Oral or IV Ringers Lactate rehydration, antiemetic, electrolyte replacement; avoid antimotility agents in bloody/febrile dysentery.',
    commonFindings: [
      { label: 'Watery/bloody diarrhea, crampy generalized pain, hyperactive bowel sounds', matchTags: ['sym:abd_watery_diarrhea', 'abd:abd_bs_hyper'] },
      { label: 'Signs of dehydration (dry mucosa, tachycardia)', matchTags: ['skin:gen_dehydrated'] }
    ],
    redFlags: ['Elderly vomiting + epigastric discomfort = check ECG for Inferior MI', 'High anion gap metabolic acidosis = check HGT/ketones for DKA'],
    tests: {
      physical: ['Confirm soft non-peritonitic abdomen & assess dehydration'],
      ancillary: ['HGT (exclude DKA)', 'Electrolytes + RFT if dehydrated/elderly', 'ECG if epigastric/age >50']
    }
  },
  {
    id: 'ovarian_torsion',
    name: 'Ovarian Torsion',
    severity: 'CRITICAL',
    chiefComplaints: ['abd_pain', 'vomiting', 'flank_pain'],
    crossCutting: false,
    requiresFemale: true,
    basePrior: 10,
    signals: [
      { tag: 'sym:abd_sudden_severe', weight: 26, label: 'Sudden severe unilateral onset', redFlag: true },
      { tags: ['pv:pv_adnexal', 'pv:pv_mass'], weight: 28, label: 'Unilateral adnexal tenderness / mass', redFlag: true },
      { tags: ['grid:rif', 'grid:lif', 'grid:hypogastric'], weight: 18, label: 'Lower quadrant / pelvic pain' },
      { tag: 'sym:abd_vomit', weight: 14, label: 'Severe nausea / vomiting' },
      { tag: 'demo:young', weight: 8, label: 'Reproductive age' }
    ],
    summary: 'Twisting of ovary/fallopian tube compromising ovarian blood flow; surgical emergency requiring urgent detorsion to salvage the ovary.',
    stabilization: 'NPO, IV fluids, IV analgesia/antiemetic, STAT β-hCG + Pelvic Doppler Ultrasound, EMERGENT OB/GYN laparoscopy (preserved Doppler flow does NOT fully exclude intermittent torsion!).',
    commonFindings: [
      { label: 'Sudden severe unilateral iliac pain + persistent vomiting + tender adnexal mass', matchTags: ['sym:abd_sudden_severe', 'pv:pv_adnexal', 'sym:abd_vomit'] }
    ],
    redFlags: ['Normal Doppler flow does NOT exclude torsion (dual blood supply!) — clinical suspicion warrants laparoscopy'],
    tests: {
      physical: ['Abdominal + gentle bimanual exam for tender unilateral adnexal mass'],
      ancillary: ['STAT Urine β-hCG (exclude ectopic)', 'Pelvic Ultrasound with Color Doppler (whirlpool sign / enlarged ovary)']
    }
  },
  {
    id: 'pid',
    name: 'Pelvic Inflammatory Disease (PID) / Tubo-Ovarian Abscess',
    severity: 'URGENT',
    chiefComplaints: ['abd_pain', 'fever', 'dysuria'],
    crossCutting: false,
    requiresFemale: true,
    basePrior: 10,
    signals: [
      { tag: 'pv:pv_cmt', weight: 28, label: 'Cervical motion tenderness', redFlag: true },
      { tag: 'pv:pv_discharge', weight: 22, label: 'Purulent cervical/vaginal discharge' },
      { tag: 'sym:dys_discharge', weight: 18, label: 'Vaginal discharge' },
      { tags: ['grid:rif', 'grid:lif', 'grid:hypogastric'], weight: 16, label: 'Bilateral lower abdominal pain' },
      { tag: 'temp:any_fever', weight: 14, label: 'Fever' }
    ],
    summary: 'Ascending polymicrobial infection of uterus, tubes, and ovaries; monitor for ruptured tubo-ovarian abscess causing septic shock.',
    stabilization: 'Exclude ectopic pregnancy first (β-hCG)! Empiric Ceftriaxone + Doxycycline + Metronidazole; IV inpatient antibiotics + imaging if febrile/TOA suspected.',
    commonFindings: [
      { label: 'Lower pelvic pain + fever + cervical motion tenderness + purulent discharge', matchTags: ['pv:pv_cmt', 'pv:pv_discharge', 'temp:any_fever'] }
    ],
    redFlags: ['High fever + adnexal mass + peritonism = Ruptured Tubo-Ovarian Abscess (surgical emergency!)'],
    tests: {
      physical: ['Speculum + bimanual exam for CMT & discharge'],
      ancillary: ['STAT β-hCG', 'Pelvic Ultrasound (rule out TOA)', 'CBC, CRP, endocervical swabs / NAAT']
    }
  },

  // ======================== GI BLEEDING ========================
  {
    id: 'variceal_ugib',
    name: 'Variceal Upper GI Bleed',
    severity: 'CRITICAL',
    chiefComplaints: ['gi_bleed', 'syncope', 'presyncope'],
    crossCutting: true,
    basePrior: 14,
    signals: [
      { tag: 'hx:hx_cld', weight: 30, label: 'CLD / Cirrhosis', redFlag: true },
      { tag: 'sym:gib_cirrhosis', weight: 28, label: 'Known varices / liver disease', redFlag: true },
      { tags: ['sym:gib_hematemesis', 'sym:gib_coffee_ground', 'po:po_hematemesis'], weight: 28, label: 'Hematemesis', redFlag: true },
      { tags: ['sym:gib_melena', 'sym:syn_melena', 'pr:pr_melena'], weight: 22, label: 'Melena' },
      { tag: 'pic:pic_icterus', weight: 16, label: 'Icterus' },
      { tag: 'abd:abd_ascites', weight: 14, label: 'Ascites' },
      { tag: 'bp:any_hypo', weight: 16, label: 'Hemorrhagic shock' },
      { tag: 'phys:shock_index_high', weight: 14, label: 'Shock Index ≥ 1.0' }
    ],
    summary: 'High-pressure gastroesophageal variceal hemorrhage in portal hypertension/cirrhosis; high mortality from exsanguination, aspiration, and SBP.',
    stabilization: '2 large-bore IVs, airway intubation early if massive hematemesis/encephalopathy, IV Octreotide/Terlipressin STAT + IV Ceftriaxone 1 g + IV PPI, restrictive transfusion (target Hb 7–8), urgent GI banding (<12h).',
    commonFindings: [
      { label: 'Massive hematemesis/melena + known cirrhosis, jaundice, ascites, splenomegaly', matchTags: ['hx:hx_cld', 'pic:pic_icterus', 'abd:abd_ascites'] }
    ],
    redFlags: ['Over-transfusion raises portal pressure and worsens variceal rebleeding!', 'Always give prophylactic IV Ceftriaxone (prevents SBP & mortality)'],
    tests: {
      physical: ['Check CLD stigmata, ascites, asterixis, PR melena, airway safety'],
      ancillary: ['Type & crossmatch PRBC, CBC, INR/PT, LFT, RFT, Lactate', 'Urgent Upper GI Endoscopy (EVL banding)']
    }
  },
  {
    id: 'non_variceal_ugib',
    name: 'Non-Variceal Upper GI Bleed (Peptic Ulcer / Gastritis)',
    severity: 'CRITICAL',
    chiefComplaints: ['gi_bleed', 'syncope', 'presyncope'],
    crossCutting: true,
    basePrior: 16,
    signals: [
      { tags: ['sym:gib_hematemesis', 'sym:gib_coffee_ground', 'po:po_hematemesis'], weight: 28, label: 'Hematemesis / coffee-ground', redFlag: true },
      { tags: ['sym:gib_melena', 'sym:syn_melena', 'pr:pr_melena'], weight: 26, label: 'Melena', redFlag: true },
      { tag: 'sym:gib_nsaid', weight: 18, label: 'NSAID / steroid exposure' },
      { tag: 'hx:hx_anticoag', weight: 16, label: 'Anticoagulant / antiplatelet use' },
      { tag: 'sym:syn_bleed', weight: 16, label: 'Syncope + bleeding' },
      { tag: 'pic:pic_pallor', weight: 12, label: 'Pallor' },
      { tag: 'abg:abg_low_hb', weight: 18, label: 'Hb < 8 g/dL' },
      { tag: 'bp:any_hypo', weight: 16, label: 'Hemorrhagic shock' },
      { tag: 'hx:hx_cld', weight: -10, label: 'CLD shifts toward Variceal bleed' }
    ],
    summary: 'Bleeding from gastric/duodenal peptic ulcer or erosive gastritis proximal to the ligament of Treitz.',
    stabilization: '2 large-bore IVs, IV crystalloid + PRBC if unstable/Hb <7, IV Pantoprazole bolus + infusion, reverse anticoagulants if life-threatening bleed, GI endoscopy within 24h.',
    commonFindings: [
      { label: 'Melena or coffee-ground/hematemesis + epigastric pain + NSAID/anticoagulant use', matchTags: ['pr:pr_melena', 'sym:gib_nsaid', 'hx:hx_anticoag'] }
    ],
    redFlags: ['Sudden board-like rigidity + UGIB = perforated bleeding ulcer', 'Shock + bright red PR bleed can still be a brisk duodenal ulcer bleed!'],
    tests: {
      physical: ['PR exam for melena, orthostatic vitals, abdominal palpation'],
      ancillary: ['Type & crossmatch, CBC, INR/APTT, BUN/Cr (↑BUN:Cr), VBG + Lactate', 'Upper GI Endoscopy']
    }
  },
  {
    id: 'lgib',
    name: 'Lower GI Bleed (Colitis / Diverticular / Anorectal)',
    severity: 'URGENT',
    chiefComplaints: ['gi_bleed'],
    crossCutting: false,
    basePrior: 14,
    signals: [
      { tags: ['sym:gib_bright_pr', 'pr:pr_fresh_bleed'], weight: 28, label: 'Bright red PR bleed' },
      { tag: 'sym:gib_painless_mass', weight: 14, label: 'Painless outlet bleeding' },
      { tag: 'hx:hx_anticoag', weight: 14, label: 'Anticoagulant use' },
      { tag: 'demo:elderly', weight: 10, label: 'Older adult' },
      { tag: 'bp:any_hypo', weight: 14, label: 'Hemodynamic instability' },
      { tag: 'abg:abg_low_hb', weight: 14, label: 'Low Hb' },
      { tag: 'sym:gib_dizzy', weight: 12, label: 'Dizziness on standing' }
    ],
    summary: 'Colonic or anorectal bleeding; note that brisk upper GI bleeding can also present with bright red blood per rectum.',
    stabilization: 'IV access, fluid resuscitation, crossmatch, reverse coagulopathy if unstable; exclude brisk UGIB first if hypotensive!',
    commonFindings: [
      { label: 'Hematochezia / clots per rectum confirmed on PR exam', matchTags: ['pr:pr_fresh_bleed'] }
    ],
    redFlags: ['Shock + bright red PR bleed = exclude brisk UGIB early', 'Abdominal pain + bloody diarrhea in vascular patient = ischemic colitis'],
    tests: {
      physical: ['Digital rectal exam + anoscopy, abdominal exam for tenderness'],
      ancillary: ['CBC, Type & crossmatch, INR, BUN/Cr, VBG', 'CT Angiogram if active unstable bleed; colonoscopy once stabilized']
    }
  },
  {
    id: 'mallory_weiss_tear',
    name: 'Mallory-Weiss Tear',
    severity: 'URGENT',
    chiefComplaints: ['gi_bleed', 'vomiting'],
    crossCutting: false,
    basePrior: 10,
    signals: [
      { tag: 'sym:gib_retching_first', weight: 32, label: 'Forceful retching before hematemesis' },
      { tag: 'hx:hx_etoh', weight: 14, label: 'Alcohol binge / retching' },
      { tags: ['sym:gib_hematemesis', 'sym:gib_coffee_ground'], weight: 14, label: 'Hematemesis' }
    ],
    summary: 'Mucosal tear at gastroesophageal junction after violent retching/vomiting; usually self-limited unless coagulopathic.',
    stabilization: 'Antiemetic, IV PPI, IV fluids; if unstable or ongoing bleed → crossmatch & urgent endoscopy (also rule out Boerhaave chest pain/subcut emphysema!).',
    commonFindings: [
      { label: 'Non-bloody vomiting/retching followed by bright red streaks or hematemesis', matchTags: ['sym:gib_retching_first', 'sym:gib_hematemesis'] }
    ],
    redFlags: ['Severe chest/epigastric pain + subcutaneous emphysema + pleural effusion after retching = Esophageal rupture!'],
    tests: {
      physical: ['Palpate neck/chest for subcutaneous emphysema, assess orthostatics'],
      ancillary: ['CBC, Type & screen, INR, CXR if chest pain']
    }
  },

  // ======================== METABOLIC, RENAL & TOXICOLOGY ========================
  {
    id: 'hypoglycemia',
    name: 'Severe Hypoglycemia',
    severity: 'CRITICAL',
    chiefComplaints: ['ams', 'neuro_deficit', 'syncope', 'presyncope', 'palpitations', 'vertigo'],
    crossCutting: true,
    basePrior: 16,
    signals: [
      { tag: 'hgt:sev_hypo', weight: 48, label: 'HGT < 40 mg/dL', redFlag: true },
      { tag: 'hgt:hypo', weight: 36, label: 'HGT < 70 mg/dL', redFlag: true },
      { tag: 'hx:hx_dm', weight: 18, label: 'Diabetes (insulin/sulfonylurea)' },
      { tags: ['skin:gen_diaphoresis', 'skin:gen_cold_clammy'], weight: 16, label: 'Diaphoresis / adrenergic signs' },
      { tag: 'gcs:altered', weight: 12, label: 'Altered sensorium' },
      { tag: 'cns:cns_hemiparesis', weight: 10, label: 'Focal deficit (stroke mimic)' },
      { tag: 'cns:cns_seizure', weight: 10, label: 'Hypoglycemic seizure' },
      { tag: 'hx:hx_etoh', weight: 10, label: 'Alcohol / poor intake' },
      { tag: 'hgt:crit_high', weight: -40, label: 'High HGT excludes hypoglycemia' }
    ],
    summary: 'Critical neuroglycopenia causing coma, seizures, dizziness, or focal stroke mimics; rapidly reversible with dextrose.',
    stabilization: 'IV 25% or 50% Dextrose (25 g) STAT (or IM Glucagon 1 mg if no IV); recheck HGT in 15 min & start D10 infusion if sulfonylurea/long-acting insulin overdose.',
    commonFindings: [
      { label: 'HGT < 70 mg/dL with confusion, coma, seizure, or hemiparesis', matchTags: ['hgt:hypo', 'hgt:sev_hypo', 'gcs:altered'] },
      { label: 'Tremor, diaphoresis, tachycardia in diabetic or alcohol-use patient', matchTags: ['skin:gen_diaphoresis', 'hx:hx_dm'] }
    ],
    redFlags: ['Stroke mimic — ALWAYS check HGT before thrombolysis!', 'Sulfonylurea overdose causes recurrent delayed hypoglycemia (admit 24h)'],
    tests: {
      physical: ['Repeat neuro & GCS immediately 5–10 min post-dextrose'],
      ancillary: ['STAT Bedside HGT (repeat q15–30 min)', 'RFT, LFT, Sepsis workup if elderly/spontaneous']
    }
  },
  {
    id: 'dka',
    name: 'Diabetic Ketoacidosis (DKA)',
    severity: 'CRITICAL',
    chiefComplaints: ['ams', 'vomiting', 'abd_pain', 'sob', 'fever', 'presyncope'],
    crossCutting: true,
    basePrior: 14,
    signals: [
      { tag: 'abg:hagma', weight: 32, label: 'High Anion Gap Metabolic Acidosis', redFlag: true },
      { tag: 'abg:abg_met_acidosis', weight: 22, label: 'Metabolic acidosis', redFlag: true },
      { tag: 'hgt:crit_high', weight: 28, label: 'HGT > 250 mg/dL', redFlag: true },
      { tag: 'sym:sob_polyuria', weight: 18, label: 'Polyuria' },
      { tag: 'sym:sob_thirst', weight: 14, label: 'Excessive thirst' },
      { tag: 'hx:hx_dm', weight: 18, label: 'Diabetes Mellitus' },
      { tag: 'skin:gen_dehydrated', weight: 14, label: 'Dehydration' },
      { tag: 'rr:any_tachy', weight: 14, label: 'Kussmaul deep rapid breathing' }
    ],
    summary: 'Acute insulin deficiency crisis with ketoacidosis (HAGMA), Kussmaul breathing, abdominal pain, and dehydration; can occur even with modest glucose (euglycemic DKA on SGLT2i).',
    stabilization: 'Aggressive NS resuscitation (1–1.5 L in 1st hr), CHECK K⁺ BEFORE insulin (hold insulin if K⁺ <3.3, replete K⁺ first!), IV regular insulin 0.1 U/kg/hr + hunt underlying sepsis/MI trigger.',
    commonFindings: [
      { label: 'HAGMA + hyperglycemia (>250) + Kussmaul tachypnea + abdominal pain/vomiting', matchTags: ['abg:hagma', 'hgt:crit_high', 'rr:any_tachy'] }
    ],
    redFlags: ['Giving insulin when K⁺ <3.3 causes fatal hypokalemic arrest', 'Euglycemic DKA (HGT <250) in SGLT2 inhibitor users or pregnancy!'],
    tests: {
      physical: ['Kussmaul breathing, dehydration, occult infection screen'],
      ancillary: ['VBG/ABG (pH, HCO₃⁻, AG, K⁺)', 'Blood/Urine Ketones', 'Electrolytes, RFT, ECG, Troponin/Cultures']
    }
  },
  {
    id: 'hhs',
    name: 'Hyperosmolar Hyperglycemic State (HHS)',
    severity: 'CRITICAL',
    chiefComplaints: ['ams', 'presyncope', 'fever'],
    crossCutting: true,
    basePrior: 10,
    signals: [
      { tag: 'hgt:crit_high', weight: 34, label: 'Marked hyperglycemia (>250 / >600 mg/dL)', redFlag: true },
      { tag: 'gcs:altered', weight: 22, label: 'Profound lethargy / coma', redFlag: true },
      { tag: 'skin:gen_dehydrated', weight: 20, label: 'Severe volume depletion' },
      { tag: 'demo:elderly', weight: 14, label: 'Older T2DM adult' },
      { tag: 'hx:hx_dm', weight: 16, label: 'Diabetes Mellitus' },
      { tag: 'abg:hagma', weight: -10, label: 'Severe acidosis shifts toward DKA' }
    ],
    summary: 'Extreme hyperglycemia (typically >600 mg/dL) and serum hyperosmolarity (>320 mOsm/kg) causing profound dehydration and altered sensorium without severe ketoacidosis.',
    stabilization: 'Slow, massive IV isotonic fluid resuscitation FIRST (deficit often 8–10 L!) before low-dose insulin; monitor Na⁺ (corrected Na⁺) and K⁺ closely to prevent cerebral edema/thrombosis.',
    commonFindings: [
      { label: 'Elderly T2DM + extreme HGT + profound dehydration + obtundation/seizures without Kussmaul acidosis', matchTags: ['hgt:crit_high', 'skin:gen_dehydrated', 'gcs:altered'] }
    ],
    redFlags: ['High risk of arterial/venous thrombosis (DVT/PE/Stroke) and hidden sepsis precipitating HHS'],
    tests: {
      physical: ['Volume status, focal neuro signs, search for pneumonia/UTI trigger'],
      ancillary: ['HGT + formal glucose, Serum Osmolality, Electrolytes (corrected Na⁺, K⁺), RFT, VBG, Ketones, Cultures']
    }
  },
  {
    id: 'hyperkalemia',
    name: 'Severe Hyperkalemia (Arrhythmic Emergency)',
    severity: 'CRITICAL',
    chiefComplaints: ['palpitations', 'ams', 'syncope', 'presyncope', 'vomiting'],
    crossCutting: true,
    basePrior: 10,
    signals: [
      { tag: 'abg:abg_hyper_k', weight: 40, label: 'K⁺ ≥ 5.5 mmol/L', redFlag: true },
      { tags: ['ecg:ecg_peaked_t', 'ecg:ecg_wide_qrs'], weight: 36, label: 'Peaked T waves / wide QRS', redFlag: true },
      { tags: ['hx:hx_ckd', 'hx:hx_dialysis'], weight: 24, label: 'CKD / Dialysis patient' },
      { tags: ['sym:ams_missed_dialysis', 'sym:ams_oliguria'], weight: 24, label: 'Missed dialysis / oliguria' },
      { tag: 'hr:any_brady', weight: 14, label: 'Bradycardia / conduction block' },
      { tag: 'rhythm:av_block', weight: 14, label: 'AV block' }
    ],
    summary: 'Life-threatening potassium elevation causing fatal ventricular fibrillation or sine-wave asystole.',
    stabilization: 'If ECG changes or K⁺ ≥6.5: IV Calcium Gluconate 10% (10 mL over 2–5 min) FIRST to stabilize myocardium; then Insulin (10 U) + 25 g Dextrose, nebulized Salbutamol, loop diuretic/emergent dialysis.',
    commonFindings: [
      { label: 'Peaked T waves, flattened P, wide QRS, or bizarre bradycardia', matchTags: ['ecg:ecg_peaked_t', 'ecg:ecg_wide_qrs', 'hr:any_brady'] },
      { label: 'Missed hemodialysis, AKI/oliguria, generalized weakness', matchTags: ['hx:hx_dialysis', 'sym:ams_missed_dialysis'] }
    ],
    redFlags: ['ECG can progress from peaked T → sine wave → VF within minutes', 'Normal ECG does NOT exclude dangerous hyperkalemia'],
    tests: {
      physical: ['Check fistula/dialysis access, bladder distension (post-renal AKI), muscle weakness'],
      ancillary: ['STAT 12-lead ECG + continuous monitor', 'VBG K⁺ (instant) + formal BMP/RFT']
    }
  },
  {
    id: 'severe_hyponatremia',
    name: 'Severe Hyponatremia',
    severity: 'URGENT',
    chiefComplaints: ['ams', 'vomiting', 'vertigo', 'presyncope'],
    crossCutting: true,
    basePrior: 11,
    signals: [
      { tag: 'abg:abg_hypo_na', weight: 40, label: 'Na⁺ < 130 mmol/L', redFlag: true },
      { tag: 'cns:cns_seizure', weight: 16, label: 'Hyponatremic seizure' },
      { tag: 'gcs:altered', weight: 14, label: 'Confusion / lethargy' },
      { tag: 'sym:ams_gradual', weight: 14, label: 'Gradual / progressive AMS' },
      { tag: 'demo:elderly', weight: 10, label: 'Elderly (thiazide/SIADH risk)' }
    ],
    summary: 'Acute or chronic low serum sodium causing cerebral edema, confusion, unsteadiness, vomiting, and seizures.',
    stabilization: 'If seizing or coma with severe symptomatic hyponatremia: 3% hypertonic saline 100 mL bolus (cap total 24h rise ≤6–8 mEq/L to avoid osmotic demyelination!).',
    commonFindings: [
      { label: 'Na⁺ <125–130 + confusion, vomiting, falls/unsteadiness, or seizures', matchTags: ['abg:abg_hypo_na', 'gcs:altered', 'cns:cns_seizure'] }
    ],
    redFlags: ['Over-rapid Na⁺ correction causes Osmotic Demyelination Syndrome (locked-in syndrome!)'],
    tests: {
      physical: ['Assess volume status (euvolemic SIADH vs hypovolemic vs cirrhotic/HF overload)'],
      ancillary: ['Serum Na⁺/K⁺, Serum & Urine Osmolality, Urine Na⁺, TSH, Cortisol']
    }
  },
  {
    id: 'aki_uremia',
    name: 'Acute Kidney Injury (AKI) / Uremic Encephalopathy',
    severity: 'URGENT',
    chiefComplaints: ['ams', 'vomiting', 'sob', 'dysuria'],
    crossCutting: true,
    basePrior: 11,
    signals: [
      { tags: ['sym:ams_oliguria', 'sym:ams_missed_dialysis'], weight: 26, label: 'Oliguria / missed dialysis', redFlag: true },
      { tags: ['hx:hx_ckd', 'hx:hx_dialysis'], weight: 22, label: 'CKD / Dialysis baseline' },
      { tag: 'abg:abg_met_acidosis', weight: 16, label: 'Uremic metabolic acidosis' },
      { tag: 'abg:abg_hyper_k', weight: 20, label: 'Hyperkalemia', redFlag: true },
      { tag: 'resp:resp_creps', weight: 12, label: 'Fluid overload creps' },
      { tag: 'gcs:altered', weight: 12, label: 'Uremic encephalopathy' }
    ],
    summary: 'Acute decline in renal function or missed dialysis causing hyperkalemia, refractory metabolic acidosis, pulmonary edema, uremic pericarditis, or encephalopathy.',
    stabilization: 'Check K⁺ & ECG immediately! Rule out post-renal obstruction (bladder POCUS!), stop nephrotoxins, treat fluid overload/acidosis/hyperkalemia → urgent hemodialysis for AEIOU indications.',
    commonFindings: [
      { label: 'Oliguria/anuria, missed dialysis, asterixis, nausea, pulmonary edema, hyperkalemia', matchTags: ['sym:ams_oliguria', 'hx:hx_dialysis', 'abg:abg_hyper_k'] }
    ],
    redFlags: ['AEIOU emergency dialysis triggers: Acidosis (severe), Electrolytes (K⁺), Intoxication, Overload, Uremia (pericarditis/encephalopathy)'],
    tests: {
      physical: ['Volume status, pericardial friction rub, asterixis, suprapubic bladder palpation'],
      ancillary: ['Bedside Renal & Bladder POCUS (rule out obstruction!)', 'RFT (BUN/Cr), Electrolytes, VBG/ABG, ECG, Urinalysis']
    }
  },
  {
    id: 'acute_urinary_retention',
    name: 'Acute Urinary Retention (AUR)',
    severity: 'URGENT',
    chiefComplaints: ['abd_pain', 'dysuria', 'flank_pain', 'ams'],
    crossCutting: false,
    basePrior: 12,
    signals: [
      { tag: 'sym:abd_urinary_retention', weight: 38, label: 'Unable to pass urine', redFlag: true },
      { tag: 'sym:dys_suprapubic', weight: 20, label: 'Suprapubic pain' },
      { tag: 'grid:hypogastric', weight: 24, label: 'Hypogastric / suprapubic localization' },
      { tag: 'abd:abd_mass', weight: 22, label: 'Palpable distended bladder' },
      { tag: 'demo:elderly', weight: 10, label: 'Elderly (BPH / catheter block)' },
      { tag: 'pocus:pocus_hydro', weight: 16, label: 'Bilateral hydronephrosis on POCUS' }
    ],
    summary: 'Painful acute bladder outlet obstruction (BPH, clots, stricture, stones, anticholinergics) or neurogenic retention causing suprapubic distress and agitation in elderly.',
    stabilization: 'Gentle Foley catheterization (coude tip if BPH; urology SPC if blood at meatus/stricture); monitor for post-obstructive diuresis & check RFT/K⁺.',
    commonFindings: [
      { label: 'Suprapubic pain + tender dull midline bladder dome + inability to void', matchTags: ['sym:abd_urinary_retention', 'grid:hypogastric', 'abd:abd_mass'] }
    ],
    redFlags: ['Urinary retention + back pain + saddle numbness/lax anal tone = CAUDA EQUINA SYNDROME!'],
    tests: {
      physical: ['Percuss/palpate suprapubic bladder, PR exam for prostate/stool impaction, brief lower limb + saddle neuro check'],
      ancillary: ['Bedside Bladder POCUS (>300–400 mL)', 'RFT, Electrolytes (K⁺), Urinalysis']
    }
  },
  {
    id: 'opioid_sedative_overdose',
    name: 'Opioid / Sedative Overdose (Toxidrome)',
    severity: 'CRITICAL',
    chiefComplaints: ['ams'],
    crossCutting: true,
    basePrior: 14,
    signals: [
      { tag: 'eye:pup_pinpoint', weight: 34, label: 'Pinpoint pupils (miosis)', redFlag: true },
      { tag: 'rr:brady', weight: 32, label: 'Bradypnea (<10/min)', redFlag: true },
      { tag: 'sym:ams_substance', weight: 24, label: 'Pill / sedative ingestion' },
      { tag: 'hx:hx_toxin', weight: 18, label: 'Drug / toxin exposure' },
      { tag: 'ecg:ecg_wide_qrs', weight: 14, label: 'Wide QRS (co-ingestant TCA/tox)' },
      { tag: 'gcs:severe', weight: 18, label: 'GCS ≤ 8' },
      { tag: 'spo2:hypoxic', weight: 14, label: 'Hypoventilation hypoxia' },
      { tag: 'abg:abg_resp_acidosis', weight: 16, label: 'Respiratory acidosis' }
    ],
    summary: 'CNS and respiratory depression from opioids, benzodiazepines, or sedative co-ingestants causing hypoventilation and hypoxic arrest.',
    stabilization: 'Airway + BVM ventilation immediately! IV/IN Naloxone titrated (0.04–0.4 mg to restore respiratory drive); check HGT & co-ingestants (paracetamol/TCA).',
    commonFindings: [
      { label: 'Classic triad: Coma + respiratory depression (RR <10) + pinpoint pupils', matchTags: ['gcs:severe', 'rr:brady', 'eye:pup_pinpoint'] },
      { label: 'Hypoxia + hypercapnic respiratory acidosis', matchTags: ['spo2:hypoxic', 'abg:abg_resp_acidosis'] }
    ],
    redFlags: ['Long-acting opioids outlast naloxone — observe ≥4–6 hours', 'Pinpoint pupils + coma + hypertension can ALSO be a Pontine Hemorrhage!'],
    tests: {
      physical: ['Check respiratory effort, pupils, needle tracks, skin temp, bowel sounds, clonus'],
      ancillary: ['STAT HGT', '12-lead ECG (QRS width & QTc)', 'VBG/ABG', 'Paracetamol level if intentional ingestion']
    }
  },
  {
    id: 'alcohol_withdrawal_dt',
    name: 'Severe Alcohol Withdrawal / Delirium Tremens',
    severity: 'CRITICAL',
    chiefComplaints: ['ams', 'palpitations'],
    crossCutting: false,
    basePrior: 10,
    signals: [
      { tag: 'sym:ams_alcohol_cessation', weight: 34, label: 'Alcohol cessation / tremor', redFlag: true },
      { tag: 'hx:hx_etoh', weight: 22, label: 'Alcohol history' },
      { tag: 'sym:ams_fluctuating', weight: 14, label: 'Fluctuating delirium' },
      { tag: 'hr:any_tachy', weight: 12, label: 'Autonomic tachycardia' },
      { tag: 'bp:any_hyper', weight: 12, label: 'Autonomic hypertension' },
      { tag: 'temp:any_fever', weight: 10, label: 'Hyperthermia / fever' },
      { tag: 'skin:gen_diaphoresis', weight: 12, label: 'Diaphoresis' },
      { tag: 'cns:cns_seizure', weight: 14, label: 'Withdrawal seizure' }
    ],
    summary: 'Life-threatening autonomic hyperactivity, hallucinations, and seizures occurring 48–96 hours after alcohol cessation.',
    stabilization: 'High-dose symptom-triggered IV Benzodiazepines (Diazepam/Lorazepam) + IV Thiamine 500 mg BEFORE glucose; correct Mg²⁺/K⁺ & exclude head trauma/meningitis.',
    commonFindings: [
      { label: 'Agitation, hallucinations, tremor, tachycardia, hypertension, diaphoresis', matchTags: ['sym:ams_alcohol_cessation', 'hr:any_tachy', 'skin:gen_diaphoresis'] }
    ],
    redFlags: ['Wernicke encephalopathy (ataxia, ophthalmoplegia, confusion) — give IV Thiamine early', 'Always exclude subdural hematoma or sepsis in alcoholic patients with AMS'],
    tests: {
      physical: ['Check cranial nerves (nystagmus/gaze palsy), head trauma signs, CIWA-Ar score'],
      ancillary: ['HGT, Electrolytes (Mg²⁺, K⁺, PO₄³⁻), LFT, VBG', 'CT Head if head trauma/first seizure/focal signs']
    }
  },

  // ======================== SEPSIS, INFECTIOUS & UROLOGY ========================
  {
    id: 'sepsis_septic_shock',
    name: 'Sepsis / Septic Shock',
    severity: 'CRITICAL',
    chiefComplaints: ['fever', 'ams', 'sob', 'abd_pain', 'flank_pain', 'dysuria'],
    crossCutting: true,
    basePrior: 18,
    signals: [
      { tag: 'phys:sirs', weight: 18, label: 'SIRS criteria (≥2)' },
      { tag: 'temp:any_fever', weight: 14, label: 'Fever' },
      { tag: 'temp:hypo', weight: 20, label: 'Hypothermic sepsis (<95°F)', redFlag: true },
      { tag: 'bp:any_hypo', weight: 20, label: 'Hypotension (Septic shock)', redFlag: true },
      { tag: 'abg:abg_crit_lactate', weight: 26, label: 'Lactate ≥ 4 mmol/L', redFlag: true },
      { tag: 'abg:abg_high_lactate', weight: 16, label: 'Elevated Lactate (>2)' },
      { tag: 'gcs:altered', weight: 14, label: 'Septic encephalopathy' },
      { tag: 'skin:gen_warm_flushed', weight: 12, label: 'Warm flushed extremities' },
      { tag: 'cvs:cvs_crt_prolonged', weight: 16, label: 'Prolonged capillary refill (>3s)' },
      { tags: ['hx:hx_immuno', 'hx:hx_steroids'], weight: 16, label: 'Immunocompromised / chronic steroids' },
      { tag: 'demo:elderly', weight: 10, label: 'Elderly' },
      { tags: ['skin:gen_petechiae', 'skin:gen_purpura'], weight: 18, label: 'Petechiae / purpura' }
    ],
    summary: 'Dysregulated host response to infection causing life-threatening organ dysfunction, vasoplegic shock, and lactic acidosis.',
    stabilization: 'Hour-1 Bundle: Blood cultures x2, Broad-spectrum IV antibiotics WITHIN 1 hour, 30 mL/kg balanced crystalloid if hypotensive/lactate ≥4, early Norepinephrine if MAP <65.',
    commonFindings: [
      { label: 'Fever or hypothermia + tachycardia + tachypnea + altered mentation', matchTags: ['phys:sirs', 'gcs:altered'] },
      { label: 'Hypotension, elevated lactate, warm extremities or prolonged CRT', matchTags: ['bp:any_hypo', 'abg:abg_high_lactate'] }
    ],
    redFlags: ['Afebrile/hypothermic sepsis in elderly/immunocompromised carries higher mortality', 'Hidden source: check urine, lungs, indwelling lines, perineum (Fournier), biliary tree'],
    tests: {
      physical: ['Head-to-toe source hunt (lungs, abdomen, skin/perineum, back, IV lines)'],
      ancillary: ['VBG/ABG + Lactate (repeat in 2h)', '2 sets Blood Cultures + Urine/Sputum cultures', 'CBC, CRP/Procalcitonin, RFT, LFT, Coag, CXR, Urinalysis']
    }
  },
  {
    id: 'obstructed_infected_stone',
    name: 'Obstructed Infected Kidney Stone (Urosepsis)',
    severity: 'CRITICAL',
    chiefComplaints: ['flank_pain', 'dysuria', 'fever', 'abd_pain'],
    crossCutting: false,
    basePrior: 10,
    signals: [
      { tag: 'pocus:pocus_hydro', weight: 32, label: 'Hydronephrosis on POCUS', redFlag: true },
      { tag: 'temp:any_fever', weight: 18, label: 'Fever', redFlag: true },
      { tag: 'sym:dys_flank', weight: 18, label: 'Flank pain' },
      { tag: 'sym:dys_burning', weight: 14, label: 'Burning micturition' },
      { tag: 'abd:abd_renal_punch', weight: 20, label: 'CVA punch tenderness' },
      { tag: 'bp:any_hypo', weight: 18, label: 'Septic shock' }
    ],
    summary: 'Ureteric stone obstructing an infected renal pelvis; pus under pressure causes fulminant urosepsis and antibiotics alone will fail without drainage.',
    stabilization: 'IV fluids, blood/urine cultures, IV broad-spectrum antibiotics + EMERGENT Urology decompression (DJ stent or percutaneous nephrostomy)!',
    commonFindings: [
      { label: 'Flank colic/CVA tenderness + high fever/rigors + hydronephrosis on renal POCUS', matchTags: ['pocus:pocus_hydro', 'temp:any_fever', 'abd:abd_renal_punch'] }
    ],
    redFlags: ['NEVER discharge or rely on antibiotics alone when fever + obstructing stone coexist!'],
    tests: {
      physical: ['Check CVA tenderness, hemodynamic status'],
      ancillary: ['Bedside Renal POCUS (hydronephrosis)', 'Non-contrast CT KUB if needed, Blood & Urine cultures, RFT, Lactate']
    }
  },
  {
    id: 'pyelonephritis',
    name: 'Acute Pyelonephritis',
    severity: 'URGENT',
    chiefComplaints: ['fever', 'flank_pain', 'dysuria', 'back_pain', 'ams'],
    crossCutting: false,
    basePrior: 15,
    signals: [
      { tag: 'sym:dys_burning', weight: 18, label: 'Burning micturition (dysuria)' },
      { tag: 'sym:dys_flank', weight: 18, label: 'Flank pain' },
      { tag: 'abd:abd_renal_punch', weight: 26, label: 'Renal / CVA tenderness', redFlag: true },
      { tag: 'temp:any_fever', weight: 18, label: 'Fever' },
      { tag: 'sym:fev_rigors', weight: 14, label: 'Chills / rigors' },
      { tag: 'hx:hx_dm', weight: 10, label: 'Diabetes (emphysematous risk)' },
      { tag: 'demo:female', weight: 6, label: 'Female risk' }
    ],
    summary: 'Upper urinary tract parenchymal infection causing fever, rigors, flank pain, and vomiting.',
    stabilization: 'IV fluids, blood + urine cultures, IV Ceftriaxone/Piperacillin-tazobactam; perform bedside POCUS to rule out stone obstruction.',
    commonFindings: [
      { label: 'Fever, rigors, flank pain, burning micturition, CVA punch tenderness', matchTags: ['temp:any_fever', 'abd:abd_renal_punch', 'sym:dys_burning'] }
    ],
    redFlags: ['Hydronephrosis + fever = Obstructed infected stone (needs urgent stent/PCN!)', 'Diabetic with severe sepsis = emphysematous pyelonephritis'],
    tests: {
      physical: ['Check CVA tenderness, suprapubic tenderness, exclude abdominal peritonism'],
      ancillary: ['Bedside Renal POCUS (rule out obstruction)', 'Urinalysis + Urine & Blood Cultures', 'CBC, RFT, Lactate']
    }
  },
  {
    id: 'uncomplicated_uti',
    name: 'Uncomplicated UTI / Acute Cystitis',
    severity: 'STANDARD',
    chiefComplaints: ['dysuria', 'abd_pain'],
    crossCutting: false,
    basePrior: 15,
    signals: [
      { tag: 'sym:dys_burning', weight: 28, label: 'Burning micturition' },
      { tag: 'sym:dys_frequency', weight: 22, label: 'Frequency / urgency' },
      { tag: 'sym:dys_suprapubic', weight: 16, label: 'Suprapubic discomfort' },
      { tag: 'grid:hypogastric', weight: 12, label: 'Hypogastric tenderness' },
      { tag: 'temp:any_fever', weight: -20, label: 'Fever shifts toward pyelonephritis / prostatitis' },
      { tag: 'abd:abd_renal_punch', weight: -22, label: 'CVA pain excludes simple cystitis' }
    ],
    summary: 'Lower urinary tract mucosal infection without systemic fever or flank involvement.',
    stabilization: 'Oral hydration + targeted oral antibiotic (Nitrofurantoin / Fosfomycin) once pyelonephritis, pregnancy/ectopic, and retention are ruled out.',
    commonFindings: [
      { label: 'Afebrile burning micturition, frequency, urgency, mild suprapubic tenderness', matchTags: ['sym:dys_burning', 'sym:dys_frequency'] }
    ],
    redFlags: ['Any fever, rigors, or flank/CVA tenderness = Pyelonephritis', 'Pregnancy + UTI = higher risk of pyelonephritis (use pregnancy-safe antibiotics & check urine culture)'],
    tests: {
      physical: ['Confirm absence of CVA punch tenderness, costovertebral pain, and high fever'],
      ancillary: ['Urinalysis (nitrites/leukocyte esterase)', 'Urine β-hCG in reproductive-age females']
    }
  },
  {
    id: 'acute_prostatitis',
    name: 'Acute Bacterial Prostatitis / Urethritis',
    severity: 'URGENT',
    chiefComplaints: ['dysuria', 'fever'],
    crossCutting: false,
    requiresMale: true,
    basePrior: 10,
    signals: [
      { tag: 'demo:male', weight: 12, label: 'Male patient' },
      { tag: 'pr:pr_prostate_tender', weight: 34, label: 'Tender boggy prostate on PR', redFlag: true },
      { tag: 'sym:dys_perineal', weight: 24, label: 'Perineal / deep pelvic pain' },
      { tag: 'sym:dys_discharge', weight: 18, label: 'Urethral discharge' },
      { tag: 'sym:dys_burning', weight: 16, label: 'Burning micturition' },
      { tag: 'temp:any_fever', weight: 14, label: 'Fever' },
      { tag: 'demo:female', weight: -40, label: 'Female excludes prostatitis' }
    ],
    summary: 'Acute prostate infection (or STI urethritis if afebrile urethral discharge) in males presenting with dysuria, perineal pain, and fever.',
    stabilization: 'Gentle PR exam only (NEVER vigorous prostate massage — risks bacteremia!); IV Ceftriaxone/Ciprofloxacin if febrile; treat urethritis with Ceftriaxone IM + Doxycycline.',
    commonFindings: [
      { label: 'Male with fever + dysuria + perineal pain + exquisitely tender warm prostate on PR', matchTags: ['demo:male', 'sym:dys_perineal', 'pr:pr_prostate_tender'] }
    ],
    redFlags: ['Avoid aggressive Foley catheterization if prostatitis with retention (urology suprapubic catheter preferred if severe)'],
    tests: {
      physical: ['Gentle PR exam for prostate tenderness/fluctuance, inspect urethral meatus for discharge'],
      ancillary: ['Urine + Blood cultures before antibiotics', 'STI NAAT / urethral swab if discharge']
    }
  },
  {
    id: 'renal_colic',
    name: 'Renal / Ureteric Colic',
    severity: 'STANDARD',
    chiefComplaints: ['flank_pain', 'abd_pain', 'dysuria', 'back_pain'],
    crossCutting: false,
    basePrior: 15,
    signals: [
      { tags: ['sym:flk_colicky_groin', 'sym:abd_colicky_groin'], weight: 26, label: 'Loin-to-groin colicky pain' },
      { tag: 'sym:flk_hematuria', weight: 18, label: 'Hematuria' },
      { tag: 'abd:abd_renal_punch', weight: 20, label: 'CVA / renal punch tenderness' },
      { tag: 'pocus:pocus_hydro', weight: 24, label: 'Hydronephrosis on POCUS' },
      { tags: ['grid:right_lumbar', 'grid:left_lumbar'], weight: 14, label: 'Lumbar / flank localization' },
      { tag: 'temp:any_fever', weight: -15, label: 'Fever shifts concern to infected stone/pyelonephritis' },
      { tag: 'bp:any_hypo', weight: -15, label: 'Hypotension argues for AAA or urosepsis' }
    ],
    summary: 'Acute ureteric obstruction by calculus causing severe undulating flank-to-groin pain.',
    stabilization: 'IV Ketorolac / Diclofenac + antiemetic; if febrile + hydronephrosis, treat immediately as OBSTRUCTED INFECTED STONE!',
    commonFindings: [
      { label: 'Restless writhing patient with waves of severe flank-to-groin pain', matchTags: ['sym:flk_colicky_groin'] },
      { label: 'CVA tenderness, microscopic/gross hematuria', matchTags: ['abd:abd_renal_punch', 'sym:flk_hematuria'] }
    ],
    redFlags: ['Fever + obstructing stone = septic obstructive uropathy (urologic emergency!)', 'Age >60 with first-time "renal colic" = rule out Ruptured AAA!'],
    tests: {
      physical: ['Test CVA tenderness, palpate abdomen to rule out pulsatile AAA / peritonism'],
      ancillary: ['Urinalysis + Urine β-hCG', 'Bedside Renal POCUS (hydronephrosis + check aorta!)', 'Non-contrast CT KUB if atypical/first episode, RFT']
    }
  },
  {
    id: 'bacterial_meningitis',
    name: 'Bacterial Meningitis',
    severity: 'CRITICAL',
    chiefComplaints: ['fever', 'headache', 'ams', 'rash'],
    crossCutting: true,
    basePrior: 14,
    signals: [
      { tag: 'cns:cns_meningism', weight: 32, label: 'Neck stiffness / meningism', redFlag: true },
      { tag: 'sym:ha_neck_stiffness', weight: 28, label: 'Neck stiffness', redFlag: true },
      { tag: 'sym:ha_photophobia', weight: 22, label: 'Photophobia', redFlag: true },
      { tag: 'sym:ams_headache', weight: 14, label: 'Headache' },
      { tag: 'sym:ha_neck_pain', weight: 16, label: 'Neck pain' },
      { tags: ['skin:gen_petechiae', 'skin:gen_purpura', 'sym:rsh_nonblanching'], weight: 32, label: 'Non-blanching petechiae / purpura', redFlag: true },
      { tag: 'temp:any_fever', weight: 16, label: 'Fever' },
      { tag: 'gcs:altered', weight: 18, label: 'Altered consciousness' },
      { tags: ['cns:cns_seizure', 'cns:cns_post_ictal'], weight: 12, label: 'Seizures' }
    ],
    summary: 'Acute purulent CNS infection causing rapid cerebral edema, herniation, or meningococcal septic shock.',
    stabilization: 'DO NOT delay IV antibiotics + IV Dexamethasone 10 mg for CT/LP! Give immediately after blood cultures (Ceftriaxone 2 g + Vancomycin ± Ampicillin if elderly/immunocompromised).',
    commonFindings: [
      { label: 'Classic triad: Fever + Neck stiffness + Altered mental status', matchTags: ['temp:any_fever', 'cns:cns_meningism', 'gcs:altered'] },
      { label: 'Severe headache, photophobia, petechial/purpuric rash', matchTags: ['sym:ha_photophobia', 'skin:gen_petechiae'] }
    ],
    redFlags: ['Non-blanching petechiae = Meningococcemia (give IM/IV Ceftriaxone immediately)', 'Never do LP before CT if focal neuro deficit, papilledema, GCS <12, or new seizure'],
    tests: {
      physical: ['Kernig/Brudzinski/neck stiffness, full skin exam for petechiae, fundoscopy/CN exam'],
      ancillary: ['Blood cultures x2 STAT → Immediate IV Antibiotics + Dexamethasone', 'CT Head (if high ICP risk) → Lumbar Puncture (CSF gram stain, cell count, glucose, protein)']
    }
  },
  {
    id: 'viral_encephalitis',
    name: 'Viral Encephalitis (HSV / Japanese Encephalitis)',
    severity: 'CRITICAL',
    chiefComplaints: ['ams', 'fever', 'headache'],
    crossCutting: true,
    basePrior: 11,
    signals: [
      { tag: 'temp:any_fever', weight: 18, label: 'Fever' },
      { tag: 'gcs:altered', weight: 24, label: 'Altered behavior / encephalopathy', redFlag: true },
      { tags: ['cns:cns_seizure', 'cns:cns_post_ictal'], weight: 20, label: 'New seizures' },
      { tags: ['cns:cns_aphasia', 'cns:cns_hemiparesis'], weight: 16, label: 'Focal temporal signs (aphasia/deficit)' },
      { tag: 'sym:ams_headache', weight: 14, label: 'Headache' }
    ],
    summary: 'Acute brain parenchymal inflammation (HSV-1, Japanese Encephalitis, Dengue/chikungunya encephalopathy) causing fever, bizarre behavior, seizures, and focal temporal deficits.',
    stabilization: 'Start IV Acyclovir 10 mg/kg TID IMMEDIATELY alongside bacterial meningitis cover while awaiting LP/MRI; control seizures & raised ICP.',
    commonFindings: [
      { label: 'Fever + altered behavior/personality change + seizures + focal temporal signs (aphasia)', matchTags: ['temp:any_fever', 'gcs:altered', 'cns:cns_seizure'] }
    ],
    redFlags: ['Unlike pure meningitis, encephalitis causes early behavior change, confusion, and seizures—NEVER omit IV Acyclovir!'],
    tests: {
      physical: ['Mental status, focal neuro exam, seizures, check for skin eschar/petechiae'],
      ancillary: ['CT/MRI Brain (temporal lobe FLAIR signal in HSV)', 'Lumbar Puncture (CSF viral PCR panel / JE IgM)', 'Blood cultures, Malaria RDT']
    }
  },
  {
    id: 'viral_tropical_febrile',
    name: 'Acute Tropical Febrile Illness (Dengue / Malaria / Scrub Typhus / Leptospirosis)',
    severity: 'URGENT',
    chiefComplaints: ['fever', 'headache', 'rash'],
    crossCutting: false,
    basePrior: 16,
    signals: [
      { tag: 'sym:fev_myalgia', weight: 18, label: 'Severe myalgia' },
      { tag: 'sym:fev_retro_orbital', weight: 22, label: 'Retro-orbital pain' },
      { tag: 'sym:fev_headache', weight: 12, label: 'Headache' },
      { tag: 'sym:fev_eschar', weight: 28, label: 'Eschar (Scrub Typhus)', redFlag: true },
      { tag: 'sym:fev_red_eyes', weight: 16, label: 'Conjunctival suffusion (Lepto)' },
      { tag: 'sym:fev_calf_pain', weight: 16, label: 'Calf tenderness (Lepto)' },
      { tag: 'temp:any_fever', weight: 16, label: 'High fever' },
      { tag: 'sym:fev_rigors', weight: 14, label: 'Rigors / chills' },
      { tag: 'pic:pic_icterus', weight: 14, label: 'Icterus (malaria / leptospirosis)' },
      { tags: ['skin:gen_petechiae', 'skin:gen_purpura'], weight: 14, label: 'Petechiae / capillary leak' },
      { tag: 'bp:any_hypo', weight: 12, label: 'Dengue shock / warning signs' }
    ],
    summary: 'Classic Indian monsoon/tropical acute febrile quartet (Dengue, Malaria, Scrub Typhus, Leptospirosis); screen for plasma leak/shock, severe falciparum malaria, ARDS, and Weil syndrome.',
    stabilization: 'Careful IV crystalloid titration in Dengue shock (avoid fluid overload); IV Artesunate for severe malaria; early Doxycycline + Ceftriaxone if Scrub Typhus / Leptospirosis suspected.',
    commonFindings: [
      { label: 'High fever, severe myalgia, retro-orbital pain, flushing/petechiae (Dengue)', matchTags: ['temp:any_fever', 'sym:fev_myalgia', 'sym:fev_retro_orbital'] },
      { label: 'Eschar (groin/axilla/beltline), conjunctival suffusion, calf tenderness, jaundice (Scrub/Lepto/Malaria)', matchTags: ['sym:fev_eschar', 'sym:fev_red_eyes', 'pic:pic_icterus'] }
    ],
    redFlags: ['Dengue warning signs: persistent vomiting, RUQ/abd pain, mucosal bleed, rising HCT + falling platelets', 'Cerebral malaria (altered GCS + fever + jaundice)', 'Weil syndrome (jaundice + AKI + pulmonary hemorrhage)'],
    tests: {
      physical: ['Search axillae/groin/skin folds for eschar, check tourniquet test, conjunctival suffusion, calf tenderness, hepatosplenomegaly'],
      ancillary: ['CBC (platelets/HCT), Dengue NS1/IgM, Malaria RDT + Smear', 'Scrub Typhus IgM, Leptospira IgM (if >4–5d), LFT, RFT, VBG/Lactate, CXR']
    }
  },
  {
    id: 'enteric_typhoid',
    name: 'Enteric Fever (Typhoid) & Ileal Perforation Watch',
    severity: 'URGENT',
    chiefComplaints: ['fever', 'abd_pain', 'diarrhea'],
    crossCutting: false,
    basePrior: 12,
    signals: [
      { tag: 'dur:gt3d', weight: 16, label: 'Fever > 3 days' },
      { tag: 'temp:any_fever', weight: 14, label: 'High sustained fever' },
      { tag: 'hr:brady', weight: 14, label: 'Relative bradycardia (Faget sign)' },
      { tags: ['grid:rif', 'grid:umbilical'], weight: 14, label: 'RIF / central abdominal tenderness' },
      { tag: 'abd:abd_peritonism', weight: 22, label: 'Peritonism (ileal perforation!)', redFlag: true },
      { tag: 'sym:fev_diarrhea', weight: 10, label: 'Diarrhea / abdominal pain' }
    ],
    summary: 'Salmonella Typhi/Paratyphi systemic illness common in India; main ER life threats are 2nd/3rd-week ileal perforation and severe GI hemorrhage.',
    stabilization: 'IV fluids, blood cultures → IV Ceftriaxone/Azithromycin; if ANY guarding/rigidity or free air → immediate NPO + surgical laparotomy for ileal perforation.',
    commonFindings: [
      { label: 'Prolonged high fever (>5 days), coated tongue, headache, abdominal tenderness, relative bradycardia', matchTags: ['dur:gt3d', 'temp:any_fever', 'hr:brady'] },
      { label: 'Sudden worsening RIF pain + guarding in week 2–3 = Ileal Perforation!', matchTags: ['grid:rif', 'abd:abd_peritonism'] }
    ],
    redFlags: ['Sudden abdominal guarding/rigidity or melena in a typhoid fever patient = surgical emergency!'],
    tests: {
      physical: ['Check RIF tenderness/guarding, hepatosplenomegaly, coated tongue'],
      ancillary: ['Blood Culture (gold standard week 1; start antibiotics after drawing)', 'CBC, LFT, Erect CXR / AXR immediately if abdominal guarding (free air)']
    }
  },

  // ======================== HEPATIC & INDIAN ER TOXICOLOGY ========================
  {
    id: 'acute_viral_hepatitis',
    name: 'Acute Viral / Toxic Hepatitis',
    severity: 'URGENT',
    chiefComplaints: ['fever', 'abd_pain', 'vomiting'],
    crossCutting: false,
    basePrior: 13,
    signals: [
      { tag: 'pic:pic_icterus', weight: 26, label: 'Icterus (jaundice)', redFlag: true },
      { tag: 'sym:abd_jaundice', weight: 24, label: 'Jaundice or dark urine' },
      { tag: 'sym:abd_anorexia', weight: 12, label: 'Anorexia' },
      { tag: 'sym:abd_nausea', weight: 10, label: 'Nausea' },
      { tag: 'sym:fev_ruq_pain', weight: 14, label: 'RUQ pain' },
      { tags: ['grid:rhc', 'abd:abd_organomegaly'], weight: 18, label: 'Tender RUQ / hepatomegaly' },
      { tags: ['hx:hx_etoh', 'hx:hx_toxin'], weight: 12, label: 'Alcohol / hepatotoxin exposure' },
      { tag: 'temp:any_fever', weight: 8, label: 'Prodromal fever' }
    ],
    summary: 'Acute hepatocellular inflammation (Hep A/E/B, paracetamol, alcohol, or herbal toxins) causing jaundice, anorexia, vomiting, and RUQ tenderness.',
    stabilization: 'Check HGT & INR immediately to screen for Acute Liver Failure! Supportive IV hydration/antiemetics; IV N-Acetylcysteine (NAC) if paracetamol toxicity suspected; avoid hepatotoxins.',
    commonFindings: [
      { label: 'Jaundice, dark tea-colored urine, anorexia, nausea, tender hepatomegaly', matchTags: ['pic:pic_icterus', 'sym:abd_jaundice', 'abd:abd_organomegaly'] }
    ],
    redFlags: ['ANY asterixis, confusion, hypoglycemia, or INR ≥1.5 = progression to Acute Liver Failure!', 'Pregnant female + Hep E = fulminant liver failure risk'],
    tests: {
      physical: ['Check scleral icterus, tender liver span, exclude asterixis/confusion (ALF)'],
      ancillary: ['STAT HGT + LFT (AST/ALT often >1000) + PT/INR', 'Anti-HAV IgM, Anti-HEV IgM, HBsAg, Anti-HCV', 'Paracetamol level if ingestion']
    }
  },
  {
    id: 'acute_liver_failure',
    name: 'Acute Liver Failure (ALF)',
    severity: 'CRITICAL',
    chiefComplaints: ['ams', 'vomiting', 'abd_pain', 'fever'],
    crossCutting: true,
    basePrior: 10,
    signals: [
      { tag: 'pic:pic_icterus', weight: 24, label: 'Icterus', redFlag: true },
      { tag: 'gcs:altered', weight: 28, label: 'Hepatic encephalopathy', redFlag: true },
      { tag: 'hgt:any_hypo', weight: 26, label: 'Hypoglycemia (ALF)', redFlag: true },
      { tag: 'sym:abd_jaundice', weight: 18, label: 'Jaundice / dark urine' },
      { tags: ['hx:hx_toxin', 'hx:hx_etoh'], weight: 14, label: 'Paracetamol / toxin / alcohol' },
      { tag: 'demo:pregnant', weight: 10, label: 'Pregnancy + Hep E / AFLP risk' },
      { tag: 'abg:abg_crit_lactate', weight: 16, label: 'High lactate' }
    ],
    summary: 'Rapid hepatic necrosis causing coagulopathy (INR ≥1.5) PLUS hepatic encephalopathy in a patient without prior cirrhosis; carries high risk of cerebral edema and hypoglycemia.',
    stabilization: 'STAT IV Dextrose if hypoglycemic, IV N-Acetylcysteine (NAC) even in non-paracetamol ALF, airway intubation if GCS ≤8, head 30°, Lactulose, treat sepsis empirically, ICU / liver-transplant center alert.',
    commonFindings: [
      { label: 'Jaundice + confusion/asterixis + hypoglycemia + coagulopathy (no prior CLD)', matchTags: ['pic:pic_icterus', 'gcs:altered', 'hgt:any_hypo'] }
    ],
    redFlags: ['Cerebral edema & herniation are the leading causes of death in hyperacute ALF', 'Check HGT hourly!'],
    tests: {
      physical: ['Serial GCS, pupils (cerebral edema), asterixis, pregnancy status'],
      ancillary: ['STAT HGT, INR/PT, LFT, VBG/Lactate, Ammonia, RFT', 'Viral hepatitis panel, Paracetamol level']
    }
  },
  {
    id: 'sbp_peritonitis',
    name: 'Spontaneous Bacterial Peritonitis (SBP)',
    severity: 'CRITICAL',
    chiefComplaints: ['abd_pain', 'fever', 'ams'],
    crossCutting: true,
    basePrior: 10,
    signals: [
      { tag: 'hx:hx_cld', weight: 28, label: 'CLD / Cirrhosis', redFlag: true },
      { tags: ['abd:abd_ascites', 'abd:abd_distension'], weight: 24, label: 'Ascites / shifting dullness', redFlag: true },
      { tag: 'temp:any_fever', weight: 20, label: 'Fever (or subtle hypothermia)' },
      { tag: 'abd:abd_tenderness', weight: 18, label: 'Abdominal tenderness' },
      { tag: 'abd:abd_rebound', weight: 14, label: 'Rebound tenderness' },
      { tag: 'gcs:altered', weight: 14, label: 'Worsening encephalopathy' },
      { tag: 'abg:abg_high_lactate', weight: 12, label: 'Elevated lactate' }
    ],
    summary: 'Acute bacterial infection of ascitic fluid in cirrhosis without a perforated viscus; high mortality if diagnostic paracentesis and antibiotics are delayed.',
    stabilization: 'Diagnostic paracentesis IMMEDIATELY before antibiotics! Start IV Cefotaxime 2 g (or Ceftriaxone) + IV Albumin (1.5 g/kg day 1) to prevent hepatorenal syndrome.',
    commonFindings: [
      { label: 'Cirrhosis + ascites + new fever, abdominal tenderness, or sudden worsening encephalopathy/AKI', matchTags: ['hx:hx_cld', 'abd:abd_ascites', 'temp:any_fever'] }
    ],
    redFlags: ['Wait-and-watch kills in cirrhosis: tap ANY decompensated cirrhotic admitted with ascites!', 'Polymicrobial ascitic fluid = secondary peritonitis (perforated viscus — needs CT & surgery)'],
    tests: {
      physical: ['Check shifting dullness, abdominal tenderness, fever, asterixis'],
      ancillary: ['STAT Diagnostic Ascitic Tap (PMN ≥250 cells/mm³, inoculation into blood-culture bottles, ascitic protein/LDH/glucose)', 'Blood cultures, CBC, RFT, LFT, INR']
    }
  },
  {
    id: 'dcld_hepatic_enceph',
    name: 'Decompensated CLD / Hepatic Encephalopathy',
    severity: 'URGENT',
    chiefComplaints: ['ams', 'abd_pain'],
    crossCutting: false,
    basePrior: 12,
    signals: [
      { tag: 'hx:hx_cld', weight: 30, label: 'Known CLD / Cirrhosis', redFlag: true },
      { tag: 'gcs:altered', weight: 18, label: 'Encephalopathy / confusion' },
      { tag: 'pic:pic_icterus', weight: 14, label: 'Icterus' },
      { tag: 'pic:pic_edema', weight: 12, label: 'Pedal edema' },
      { tags: ['abd:abd_ascites', 'abd:abd_distension'], weight: 14, label: 'Ascites / distension' },
      { tag: 'hx:hx_etoh', weight: 10, label: 'Alcohol history' }
    ],
    summary: 'Acute-on-chronic hepatic decompensation (encephalopathy, tense ascites, HRS) — almost always precipitated by GI bleed, SBP/infection, constipation, diuretics, or hypokalemia.',
    stabilization: 'Search for the precipitant (tap ascites for SBP, PR exam for melena, check K⁺/Na⁺)! Start oral/NG/rectal Lactulose (target 2–3 soft stools/day) + Rifaximin; protect airway if Grade III/IV coma.',
    commonFindings: [
      { label: 'Known cirrhosis + flapping tremor (asterixis) + day-night reversal/confusion + ascites/edema', matchTags: ['hx:hx_cld', 'gcs:altered', 'abd:abd_ascites'] }
    ],
    redFlags: ['NEVER diagnose pure hepatic encephalopathy without tapping ascites (SBP), checking PR (occult bleed), and checking HGT/Na⁺!'],
    tests: {
      physical: ['Test asterixis, PR exam for melena, check shifting dullness, exclude head trauma'],
      ancillary: ['Diagnostic Ascitic Tap (exclude SBP)', 'Electrolytes (Na⁺, K⁺), RFT, LFT, INR, HGT, Ammonia']
    }
  },
  {
    id: 'liver_abscess',
    name: 'Amoebic / Pyogenic Liver Abscess',
    severity: 'URGENT',
    chiefComplaints: ['fever', 'abd_pain'],
    crossCutting: false,
    basePrior: 13,
    signals: [
      { tag: 'grid:rhc', weight: 26, label: 'RHC / RUQ pain & tenderness', redFlag: true },
      { tag: 'sym:fev_ruq_pain', weight: 20, label: 'RUQ pain' },
      { tag: 'temp:any_fever', weight: 18, label: 'High swinging fever' },
      { tag: 'sym:fev_rigors', weight: 14, label: 'Chills / rigors' },
      { tag: 'hx:hx_etoh', weight: 16, label: 'Alcohol history (amoebic risk)' },
      { tag: 'resp:resp_dec_right', weight: 14, label: 'Right basal effusion / dec air entry' },
      { tag: 'resp:resp_dullness', weight: 10, label: 'Right basal dullness' },
      { tag: 'abd:abd_organomegaly', weight: 14, label: 'Tender hepatomegaly' },
      { tag: 'abd:abd_murphy', weight: 10, label: 'RUQ intercostal punch tenderness' }
    ],
    summary: 'Very common hepatic abscess in Indian ERs (Entamoeba histolytica or pyogenic); risks rupture into peritoneum, pleura, or pericardium (left lobe).',
    stabilization: 'IV Metronidazole (750 mg TID) + Ceftriaxone if pyogenic/septic; urgent ultrasound-guided pigtail drainage if >5–10 cm, left-lobe (pericardial rupture risk), or impending rupture.',
    commonFindings: [
      { label: 'High fever with rigors + localized RHC/intercostal tenderness + right basal creps/effusion', matchTags: ['temp:any_fever', 'grid:rhc', 'resp:resp_dec_right'] }
    ],
    redFlags: ['Sudden generalized peritonism or shock = intraperitoneal rupture', 'Left-lobe abscess + chest pain/muffled sounds = pericardial rupture!'],
    tests: {
      physical: ['Test right lower intercostal tenderness & liver span, auscultate right lung base'],
      ancillary: ['Bedside Liver Ultrasound / CECT Abdomen', 'CBC, LFT (raised ALP), PT/INR, Blood cultures']
    }
  },
  {
    id: 'op_poisoning',
    name: 'Organophosphate (OP) / Carbamate Pesticide Poisoning',
    severity: 'CRITICAL',
    chiefComplaints: ['ams', 'sob', 'vomiting'],
    crossCutting: true,
    basePrior: 12,
    signals: [
      { tag: 'sym:ams_op_salivation', weight: 28, label: 'Excess salivation', redFlag: true },
      { tag: 'sym:sob_bronchorrhea', weight: 28, label: 'Copious frothy bronchorrhea', redFlag: true },
      { tag: 'sym:ams_garlic_odor', weight: 26, label: 'Garlic / chemical odor', redFlag: true },
      { tag: 'sym:ams_pesticide', weight: 34, label: 'Pesticide ingestion / exposure', redFlag: true },
      { tag: 'eye:pup_pinpoint', weight: 28, label: 'Pinpoint pupils (miosis)', redFlag: true },
      { tags: ['skin:gen_diaphoresis', 'skin:gen_cold_clammy'], weight: 20, label: 'Profuse sweating' },
      { tag: 'resp:resp_creps', weight: 20, label: 'Bronchorrhea / pulmonary creps', redFlag: true },
      { tag: 'hr:any_brady', weight: 18, label: 'Muscarinic bradycardia' },
      { tag: 'sym:ams_substance', weight: 14, label: 'Suspected ingestion' },
      { tag: 'hx:hx_toxin', weight: 18, label: 'Pesticide / toxin exposure' }
    ],
    summary: 'Cholinergic crisis (DUMBELS + nicotinic weakness) from pesticide ingestion/skin exposure; death occurs rapidly from bronchorrhea, laryngospasm, and respiratory muscle paralysis.',
    stabilization: 'Remove contaminated clothes & wash skin (wear PPE!), airway suctioning + O₂; IV Atropine 2–5 mg bolus, DOUBLING every 3–5 min until lungs are clear/dry (do NOT chase pupil dilation!) → Atropine infusion + IV Pralidoxime (PAM) 1–2 g.',
    commonFindings: [
      { label: 'SLUDGE/DUMBELS: Salivation, bronchorrhea, pinpoint pupils, bradycardia, sweating, vomiting/diarrhea', matchTags: ['eye:pup_pinpoint', 'resp:resp_creps', 'skin:gen_diaphoresis', 'hr:any_brady'] },
      { label: 'Garlic/kerosene odor + fasciculations + neck flexor weakness (Intermediate Syndrome)', matchTags: ['sym:ams_garlic_odor', 'sym:ams_pesticide'] }
    ],
    redFlags: ['Atropinize aggressively until chest secretions dry — under-atropinization causes hypoxic arrest', 'Avoid succinylcholine if intubating', 'Watch 24–72h for Intermediate Syndrome (respiratory muscle paralysis)'],
    tests: {
      physical: ['Check lung fields for bronchorrhea, pupil size, fasciculations, neck flexor strength, garlic smell'],
      ancillary: ['VBG/ABG + Lactate + Electrolytes', 'ECG (QTc prolongation)', 'Serum Pseudocholinesterase (confirmatory — NEVER delay Atropine!)']
    }
  },
  {
    id: 'corrosive_ingestion',
    name: 'Corrosive / Acid-Alkali Ingestion',
    severity: 'CRITICAL',
    chiefComplaints: ['abd_pain', 'gi_bleed', 'vomiting'],
    crossCutting: false,
    basePrior: 8,
    signals: [
      { tag: 'sym:gib_caustic', weight: 38, label: 'Acid / corrosive ingestion', redFlag: true },
      { tag: 'po:po_caustic_burn', weight: 34, label: 'Oral caustic burns', redFlag: true },
      { tag: 'po:po_ulcer', weight: 20, label: 'Oral ulcers' },
      { tag: 'skin:gen_stridor', weight: 28, label: 'Stridor / laryngeal edema', redFlag: true },
      { tag: 'po:po_hematemesis', weight: 14, label: 'Hematemesis' },
      { tag: 'abd:abd_peritonism', weight: 16, label: 'Peritonism (gastric perforation!)' }
    ],
    summary: 'Chemical burn of oropharynx, esophagus, and stomach (toilet cleaner/acid/alkali); immediate threats are airway edema and acute gastroesophageal perforation.',
    stabilization: 'Early awake/video intubation if stridor, drooling, or hoarseness; NPO, IV fluids + IV PPI. NEVER induce emesis, NEVER give activated charcoal/neutralizers, NEVER pass a blind NG tube!',
    commonFindings: [
      { label: 'Drooling, odynophagia, oral burns, stridor, epigastric/retrosternal pain', matchTags: ['po:po_caustic_burn', 'skin:gen_stridor', 'sym:gib_caustic'] }
    ],
    redFlags: ['Absence of oral burns does NOT exclude severe esophageal/gastric necrosis!', 'Subcutaneous emphysema, rigid abdomen, or severe acidosis = perforation (emergent OR)'],
    tests: {
      physical: ['Inspect lips/palate/uvula gently, listen for stridor, palpate neck for crepitus & abdomen for peritonism'],
      ancillary: ['Erect CXR (pneumomediastinum / free air)', 'VBG + Lactate (acidosis predicts necrosis), CBC, Type & crossmatch', 'Upper GI Endoscopy within 12–24h if no perforation']
    }
  },
  {
    id: 'heat_stroke',
    name: 'Heat Stroke / Severe Hyperthermia',
    severity: 'CRITICAL',
    chiefComplaints: ['ams', 'fever', 'syncope', 'presyncope'],
    crossCutting: true,
    basePrior: 8,
    signals: [
      { tag: 'sym:ams_heat_exposure', weight: 28, label: 'Heat wave exposure', redFlag: true },
      { tag: 'sym:ams_exertion', weight: 18, label: 'Heavy exertion' },
      { tag: 'temp:high_fever', weight: 30, label: 'Temp ≥ 103°F (Hyperthermia)', redFlag: true },
      { tag: 'gcs:altered', weight: 20, label: 'CNS dysfunction (delirium / coma)', redFlag: true },
      { tag: 'hr:any_tachy', weight: 10, label: 'Marked tachycardia' },
      { tag: 'bp:any_hypo', weight: 10, label: 'Hypotension' }
    ],
    summary: 'Core hyperthermia (typically ≥104–105°F) WITH CNS dysfunction causing multiorgan failure (rhabdomyolysis, DIC, AKI, liver injury); common in Indian summers.',
    stabilization: 'COOL FIRST, TRANSPORT/TEST SECOND! Strip clothing, ice packs to neck/axillae/groin + cold water misting + high-speed fans (or cold-water immersion); IV cooled NS; stop active cooling around 101–102°F.',
    commonFindings: [
      { label: 'Temp ≥103–105°F + delirium/seizure/coma during heat exposure', matchTags: ['temp:high_fever', 'gcs:altered', 'sym:ams_heat_exposure'] }
    ],
    redFlags: ['Antipyretics (paracetamol/NSAIDs) DO NOT WORK in heat stroke and worsen liver/renal injury!', 'Watch for hyperkalemia, rhabdomyolysis, and DIC'],
    tests: {
      physical: ['Measure core temp, serial GCS, check muscle rigidity (NMS/serotonin mimic)'],
      ancillary: ['STAT HGT, Electrolytes (K⁺, Na⁺), RFT, LFT, CK, Coag/INR, VBG/Lactate']
    }
  },
  {
    id: 'snakebite_envenomation',
    name: 'Snakebite Envenomation (Viper Vasculotoxic / Elapid Neurotoxic)',
    severity: 'CRITICAL',
    chiefComplaints: ['limb_pain', 'neuro_deficit', 'ams', 'gi_bleed'],
    crossCutting: true,
    basePrior: 8,
    signals: [
      { tag: 'sym:lp_snake_bite', weight: 40, label: 'Snakebite / fang marks', redFlag: true },
      { tag: 'sym:nd_ptosis', weight: 32, label: 'Drooping eyelids (ptosis)', redFlag: true },
      { tags: ['sym:nd_diplopia', 'sym:nd_dysphagia'], weight: 20, label: 'Diplopia / dysphagia / bulbar palsy' },
      { tag: 'sym:lp_local_bleed', weight: 22, label: 'Active local bleeding / coagulopathy' },
      { tag: 'sym:lp_warm_erythema', weight: 10, label: 'Rapid local limb swelling' },
      { tags: ['skin:gen_petechiae', 'skin:gen_purpura'], weight: 12, label: 'Bleeding / ecchymosis' },
      { tag: 'bp:any_hypo', weight: 12, label: 'Envenomation shock' }
    ],
    summary: 'Common rural/peri-urban Indian ER emergency: Viper causes local necrosis, coagulopathy/DIC, and AKI; Cobra/Krait causes descending neuroparalysis (ptosis → respiratory arrest).',
    stabilization: 'Immobilize limb cleanly (NO tourniquet, NO cutting/sucking!), airway readiness; perform 20-min Whole Blood Clotting Test (20WBCT). If incoagulable OR neurotoxicity OR systemic/rapid swelling → Polyvalent Anti-Snake Venom (ASV, 10 vials IV over 1h) + Neostigmine/Atropine trial if neurotoxic!',
    commonFindings: [
      { label: 'Bite marks + rapid limb swelling + gum/venipuncture bleeding (Viper)', matchTags: ['sym:lp_snake_bite', 'sym:lp_local_bleed'] },
      { label: 'Early morning painless krait bite → ptosis, diplopia, dysphagia, broken-neck sign (Elapid)', matchTags: ['sym:nd_ptosis', 'sym:nd_diplopia', 'sym:nd_dysphagia'] }
    ],
    redFlags: ['Krait bites during sleep are often PAINLESS with minimal local swelling — unexplained acute ptosis/bulbar palsy in India = Krait until proven otherwise!', 'Watch closely for ASV anaphylaxis (keep Epinephrine drawn up!)'],
    tests: {
      physical: ['Check ptosis (upward gaze test), single-breath count (<20 = impending resp failure), gum bleeding, mark limb swelling edge hourly'],
      ancillary: ['20-Minute Whole Blood Clotting Test (20WBCT) STAT', 'CBC, PT/INR, RFT, Electrolytes (K⁺), Urine output/hematuria, VBG']
    }
  },

  // ======================== NEUROLOGY, HEADACHE, VERTIGO & SPINE ========================
  {
    id: 'ischemic_stroke',
    name: 'Acute Ischemic Stroke (Anterior / Posterior Circulation)',
    severity: 'CRITICAL',
    chiefComplaints: ['neuro_deficit', 'vertigo', 'ams', 'headache'],
    crossCutting: true,
    basePrior: 20,
    signals: [
      { tag: 'cns:cns_hemiparesis', weight: 32, label: 'Hemiparesis', redFlag: true },
      { tag: 'cns:cns_facial_droop', weight: 26, label: 'Facial droop', redFlag: true },
      { tags: ['cns:cns_aphasia', 'cns:cns_dysarthria'], weight: 26, label: 'Aphasia / dysarthria', redFlag: true },
      { tag: 'sym:nd_facial_droop', weight: 22, label: 'Facial droop' },
      { tag: 'sym:nd_limb_weakness', weight: 28, label: 'Arm or leg weakness', redFlag: true },
      { tags: ['sym:nd_dysarthria', 'sym:nd_aphasia'], weight: 24, label: 'Slurred speech / aphasia' },
      { tags: ['sym:nd_sudden', 'sym:ams_sudden'], weight: 20, label: 'Sudden onset' },
      { tags: ['sym:nd_vertigo', 'sym:nd_ataxia', 'cns:cns_ataxia'], weight: 18, label: 'Vertigo / truncal ataxia (posterior)', redFlag: true },
      { tag: 'sym:nd_diplopia', weight: 20, label: 'Diplopia (brainstem)', redFlag: true },
      { tag: 'sym:nd_dysphagia', weight: 18, label: 'Dysphagia (brainstem)', redFlag: true },
      { tag: 'sym:ver_neck_pain', weight: 14, label: 'Neck pain (vertebral dissection risk)' },
      { tag: 'rhythm:afib', weight: 18, label: 'Atrial fibrillation (cardioembolic)' },
      { tag: 'hx:hx_htn', weight: 10, label: 'HTN' },
      { tag: 'hx:hx_dm', weight: 8, label: 'DM' },
      { tag: 'hgt:sev_hypo', weight: -25, label: 'Severe hypoglycemia explains deficit' }
    ],
    summary: 'Acute cerebral or brainstem/cerebellar arterial occlusion; posterior strokes frequently present with acute vertigo, ataxia, diplopia, or neck pain.',
    stabilization: 'STAT HGT first! Activate Stroke Code → Non-contrast CT Head in <20 min; do NOT aggressively lower BP (<220/120 unless tPA candidate <185/110).',
    commonFindings: [
      { label: 'Sudden focal weakness (face/arm/leg), aphasia, or dysarthria', matchTags: ['cns:cns_hemiparesis', 'cns:cns_aphasia', 'sym:nd_limb_weakness'] },
      { label: 'Posterior stroke: Acute continuous vertigo + inability to walk + diplopia/dysphagia/HINTS central', matchTags: ['sym:nd_vertigo', 'sym:nd_ataxia', 'sym:nd_diplopia'] }
    ],
    redFlags: ['Always check HGT immediately to rule out hypoglycemic mimic', 'Acute vertigo + unable to walk unaided or vertical/direction-changing nystagmus = Cerebellar/Brainstem Stroke until MRI!'],
    tests: {
      physical: ['Calculate NIHSS, test gait/truncal ataxia, perform HINTS exam if continuous vertigo (Head Impulse, Nystagmus, Test of Skew)'],
      ancillary: ['STAT HGT', 'STAT Non-Contrast CT Head (+ CT Angiogram / MRI Brain if posterior stroke suspected)', 'ECG, CBC, Coag (INR/PT), Electrolytes']
    }
  },
  {
    id: 'intracerebral_hemorrhage',
    name: 'Intracerebral / Cerebellar Hemorrhage (ICH)',
    severity: 'CRITICAL',
    chiefComplaints: ['neuro_deficit', 'headache', 'ams', 'vertigo', 'vomiting'],
    crossCutting: true,
    basePrior: 14,
    signals: [
      { tag: 'bp:sev_hyper', weight: 26, label: 'Severe hypertension (≥180/120)', redFlag: true },
      { tag: 'hx:hx_anticoag', weight: 22, label: 'On anticoagulants', redFlag: true },
      { tag: 'hx:hx_htn', weight: 12, label: 'Hypertension history' },
      { tags: ['cns:cns_hemiparesis', 'cns:cns_facial_droop', 'sym:nd_limb_weakness'], weight: 20, label: 'Focal deficit' },
      { tags: ['sym:nd_severe_headache', 'sym:ams_headache', 'sym:ha_projectile_vomit', 'sym:vom_projectile'], weight: 20, label: 'Severe headache / projectile vomit' },
      { tags: ['sym:nd_vomiting', 'sym:ams_vomit', 'sym:ha_vomit'], weight: 10, label: 'Vomiting' },
      { tag: 'sym:ams_sudden', weight: 14, label: 'Sudden neurological decline' },
      { tag: 'gcs:severe', weight: 18, label: 'GCS ≤ 8' },
      { tag: 'hr:any_brady', weight: 12, label: 'Cushing bradycardia' }
    ],
    summary: 'Spontaneous parenchymal bleed (basal ganglia, thalamus, pons, cerebellum) often triggered by hypertension or anticoagulants; cerebellar bleeds mimic vertigo with severe headache/ataxia.',
    stabilization: 'Airway protection if GCS ≤8, head-of-bed 30°, reverse anticoagulants IMMEDIATELY (PCC + Vit K / idarucizumab), target SBP ~140 mmHg with IV Labetalol/Nicardipine, urgent neurosurgery (especially cerebellar bleed >3 cm!).',
    commonFindings: [
      { label: 'Sudden focal deficit + severe headache + vomiting + severe hypertension', matchTags: ['cns:cns_hemiparesis', 'sym:nd_severe_headache', 'bp:sev_hyper'] }
    ],
    redFlags: ['Cushing reflex (HTN + bradycardia) + blown pupil = impending herniation', 'Cerebellar bleed causes sudden occipital headache + vomiting + inability to walk → rapid brainstem compression!'],
    tests: {
      physical: ['Serial GCS, pupils, gait/ataxia if safe, cranial nerves'],
      ancillary: ['STAT Non-Contrast CT Head', 'INR / PT / APTT, CBC (platelets), Type & screen']
    }
  },
  {
    id: 'traumatic_sdh_edh',
    name: 'Traumatic Subdural / Epidural Hematoma (SDH / EDH)',
    severity: 'CRITICAL',
    chiefComplaints: ['trauma', 'headache', 'ams', 'neuro_deficit'],
    crossCutting: true,
    basePrior: 12,
    signals: [
      { tags: ['hx:hx_head_injury', 'hx:hx_trauma', 'sym:tr_head_injury', 'sym:ha_trauma'], weight: 28, label: 'Head trauma / fall', redFlag: true },
      { tag: 'sym:tr_lucid', weight: 32, label: 'Lucid interval then decline (EDH)', redFlag: true },
      { tag: 'sym:tr_loc', weight: 20, label: 'Loss of consciousness' },
      { tag: 'eye:pup_anisocoria', weight: 34, label: 'Anisocoria (herniation!)', redFlag: true },
      { tags: ['eye:pup_fixed', 'eye:pup_sluggish'], weight: 22, label: 'Fixed / sluggish pupil', redFlag: true },
      { tag: 'hx:hx_anticoag', weight: 24, label: 'On anticoagulants (SDH risk!)', redFlag: true },
      { tag: 'demo:elderly', weight: 10, label: 'Elderly (chronic SDH after minor fall)' },
      { tag: 'hx:hx_etoh', weight: 8, label: 'Alcohol fall risk' },
      { tag: 'gcs:severe', weight: 16, label: 'GCS ≤ 8' }
    ],
    summary: 'Extra-axial hematoma from trauma: Epidural (middle meningeal artery, lucid interval) or Subdural (bridging veins, elderly/anticoagulated/alcoholics even after trivial bump).',
    stabilization: 'Airway/C-spine protection, head 30°, reverse anticoagulants STAT, Mannitol / 3% Saline if herniating (blown pupil), EMERGENT neurosurgical craniotomy/burr hole.',
    commonFindings: [
      { label: 'Head injury (or minor fall in elderly/anticoagulated) + declining GCS + anisocoria', matchTags: ['sym:tr_head_injury', 'hx:hx_anticoag', 'eye:pup_anisocoria'] },
      { label: 'Brief LOC → lucid interval → rapid coma + ipsilateral dilated pupil (EDH)', matchTags: ['sym:tr_lucid', 'eye:pup_anisocoria'] }
    ],
    redFlags: ['Anticoagulated elderly patient with ANY head bump needs CT Head even if initial GCS is 15!'],
    tests: {
      physical: ['Serial GCS & pupils q15min, check hemotympanum/Battle sign/raccoon eyes, C-spine'],
      ancillary: ['STAT Non-Contrast CT Head (+ C-spine CT)', 'INR / PT / APTT, CBC, Type & crossmatch']
    }
  },
  {
    id: 'sah',
    name: 'Subarachnoid Hemorrhage (SAH)',
    severity: 'CRITICAL',
    chiefComplaints: ['headache', 'ams', 'syncope'],
    crossCutting: true,
    basePrior: 14,
    signals: [
      { tag: 'sym:ha_thunderclap', weight: 38, label: 'Thunderclap onset (<1 min)', redFlag: true },
      { tag: 'sym:ha_worst_life', weight: 28, label: 'Worst headache of life', redFlag: true },
      { tags: ['cns:cns_meningism', 'sym:ha_neck_stiffness'], weight: 22, label: 'Neck stiffness' },
      { tag: 'sym:ha_neck_pain', weight: 14, label: 'Neck pain' },
      { tag: 'sym:ha_photophobia', weight: 16, label: 'Photophobia' },
      { tag: 'sym:ha_nausea', weight: 8, label: 'Nausea' },
      { tag: 'gcs:altered', weight: 12, label: 'Transient LOC / altered GCS' },
      { tag: 'bp:any_hyper', weight: 10, label: 'Hypertension' },
      { tag: 'hx:hx_htn', weight: 8, label: 'Hypertension history' }
    ],
    summary: 'Aneurysmal bleed into subarachnoid space; high risk of catastrophic rebleeding and vasospasm.',
    stabilization: 'Keep quiet, analgesia, control severe SBP (<160 via labetalol/nicardipine), oral Nimodipine 60 mg, urgent neurosurgery.',
    commonFindings: [
      { label: 'Abrupt maximal-at-onset "thunderclap" occipital headache', matchTags: ['sym:ha_thunderclap', 'sym:ha_worst_life'] },
      { label: 'Transient syncope at onset, vomiting, photophobia, meningism', matchTags: ['sym:ha_photophobia', 'cns:cns_meningism'] }
    ],
    redFlags: ['CT sensitivity drops after 6 hours — if >6h negative with high suspicion, proceed to LP (xanthochromia) or CTA!'],
    tests: {
      physical: ['Check CN III palsy (blown pupil = PCom aneurysm), meningism, focal signs'],
      ancillary: ['STAT Non-Contrast CT Head (within 6h very sensitive)', 'CT Angiogram Brain / Lumbar Puncture if CT negative >6h']
    }
  },
  {
    id: 'status_epilepticus',
    name: 'Status Epilepticus',
    severity: 'CRITICAL',
    chiefComplaints: ['ams', 'syncope'],
    crossCutting: true,
    basePrior: 14,
    signals: [
      { tag: 'cns:cns_seizure', weight: 40, label: 'Active seizure', redFlag: true },
      { tag: 'sym:syn_convulsions', weight: 30, label: 'Witnessed convulsions', redFlag: true },
      { tag: 'po:po_tongue_bite', weight: 24, label: 'Lateral tongue bite' },
      { tag: 'pr:pr_lax_tone', weight: 10, label: 'Incontinence / lax tone' },
      { tag: 'gcs:altered', weight: 12, label: 'Unresponsive' }
    ],
    summary: 'Continuous seizure >5 min or recurrent seizures without recovery of consciousness between episodes; causes neuronal injury, hyperthermia, and rhabdomyolysis.',
    stabilization: 'Airway/O₂, STAT HGT! 1st-line: IV Lorazepam 4 mg (or IM Midazolam 10 mg); 2nd-line: IV Levetiracetam 60 mg/kg (max 4.5 g) or Valproate/Fosphenytoin; if pregnant ≥20 wks → IV Magnesium Sulfate 4–6 g (Eclampsia!).',
    commonFindings: [
      { label: 'Active tonic-clonic/focal convulsions, lateral tongue bite, incontinence', matchTags: ['cns:cns_seizure', 'sym:syn_convulsions', 'po:po_tongue_bite'] }
    ],
    redFlags: ['Pregnant patient seizing = ECLAMPSIA until proven otherwise (IV MgSO₄!)', 'Always check HGT, Na⁺, and non-convulsive status if failing to wake up'],
    tests: {
      physical: ['Assess airway, lateral tongue bite, trauma, pregnancy status'],
      ancillary: ['STAT HGT + Electrolytes (Na⁺, Ca²⁺, Mg²⁺) + VBG/Lactate', 'Antiepileptic drug levels, CT Head once stabilized if first seizure/focal/trauma']
    }
  },
  {
    id: 'post_ictal_todd',
    name: 'Post-Ictal State / Todd Paresis',
    severity: 'URGENT',
    chiefComplaints: ['ams', 'neuro_deficit', 'syncope'],
    crossCutting: false,
    basePrior: 11,
    signals: [
      { tag: 'cns:cns_post_ictal', weight: 32, label: 'Post-ictal state', redFlag: true },
      { tag: 'sym:nd_seizure_prior', weight: 30, label: 'Focal deficit post-seizure' },
      { tag: 'sym:syn_post_ictal', weight: 26, label: 'Post-ictal confusion' },
      { tag: 'po:po_tongue_bite', weight: 20, label: 'Lateral tongue bite' },
      { tag: 'gcs:altered', weight: 10, label: 'Slowly clearing confusion' }
    ],
    summary: 'Post-seizure confusion or transient focal weakness (Todd paresis) resolving over hours; important stroke mimic, though a structural stroke/bleed can also provoke a seizure.',
    stabilization: 'Protect airway (recovery position), check STAT HGT + electrolytes; if focal deficit persists or first seizure → CT Head to exclude stroke/ICH/mass!',
    commonFindings: [
      { label: 'Gradually improving confusion, lateral tongue bite, muscle aches, transient focal weakness after witnessed fit', matchTags: ['cns:cns_post_ictal', 'sym:nd_seizure_prior', 'po:po_tongue_bite'] }
    ],
    redFlags: ['Not improving over 30–60 min = suspect ongoing non-convulsive status epilepticus or structural hemorrhage!'],
    tests: {
      physical: ['Check lateral tongue bite, serial GCS & motor power recovery'],
      ancillary: ['STAT HGT, Electrolytes, VBG', 'CT Head if first seizure, trauma, fever, or non-resolving deficit']
    }
  },
  {
    id: 'vestibular_neuritis',
    name: 'Vestibular Neuritis / Labyrinthitis',
    severity: 'URGENT',
    chiefComplaints: ['vertigo'],
    crossCutting: false,
    basePrior: 14,
    signals: [
      { tag: 'sym:ver_continuous', weight: 26, label: 'Continuous severe vertigo (>24 hrs)' },
      { tag: 'sym:ver_spinning', weight: 20, label: 'Room spinning sensation' },
      { tag: 'sym:ver_hearing_loss', weight: 18, label: 'Hearing loss / tinnitus (labyrinthitis)' },
      { tag: 'eye:eye_nystagmus', weight: 18, label: 'Unidirectional horizontal nystagmus' },
      { tag: 'sym:ver_vomiting', weight: 12, label: 'Vomiting' },
      { tags: ['sym:ver_diplopia', 'sym:ver_dysarthria', 'sym:ver_dysphagia', 'sym:ver_limb_weakness'], weight: -25, label: 'Brainstem signs = STROKE!' },
      { tag: 'sym:ver_ataxia', weight: -15, label: 'Severe truncal ataxia warns of cerebellar stroke' }
    ],
    summary: 'Acute peripheral vestibular inflammation (often post-viral) causing continuous severe spinning vertigo and vomiting for days; Labyrinthitis adds unilateral hearing loss.',
    stabilization: 'First exclude posterior stroke via HINTS + gait test! Short course IV Dimenhydrinate/Promethazine + Ondansetron + oral Prednisolone taper if acute vestibular neuritis.',
    commonFindings: [
      { label: 'Continuous spinning vertigo + nausea/vomiting + unidirectional horizontal nystagmus + abnormal Head Impulse Test + ability to walk with support', matchTags: ['sym:ver_continuous', 'sym:ver_spinning', 'eye:eye_nystagmus'] }
    ],
    redFlags: ['ANY diplopia, dysarthria, dysphagia, focal weakness, direction-changing nystagmus, skew deviation, or normal Head Impulse Test = CENTRAL STROKE!'],
    tests: {
      physical: ['Full HINTS exam (Head Impulse, Nystagmus, Test of Skew) + finger-nose/heel-shin + stand/walk gait test + cranial nerves & otoscopy'],
      ancillary: ['MRI Brain (DWI) if ANY central HINTS feature, vascular risk factors, or unable to walk unaided']
    }
  },
  {
    id: 'bppv',
    name: 'Benign Paroxysmal Positional Vertigo (BPPV)',
    severity: 'STANDARD',
    chiefComplaints: ['vertigo'],
    crossCutting: false,
    basePrior: 14,
    signals: [
      { tag: 'sym:ver_positional', weight: 30, label: 'Triggered by head roll / looking up' },
      { tag: 'sym:ver_brief', weight: 26, label: 'Brief episodes (< 1 min)' },
      { tag: 'sym:ver_spinning', weight: 16, label: 'Spinning sensation' },
      { tag: 'sym:ver_continuous', weight: -18, label: 'Continuous >24h argues against BPPV' },
      { tags: ['sym:ver_diplopia', 'sym:ver_dysarthria', 'sym:ver_dysphagia', 'sym:ver_limb_weakness', 'sym:ver_headache'], weight: -28, label: 'Central signs exclude benign BPPV!' }
    ],
    summary: 'Otolith canalolithiasis causing brief (<60 sec) recurrent spinning episodes strictly triggered by head position changes (rolling over in bed, looking up).',
    stabilization: 'Confirm peripheral pattern with Dix-Hallpike maneuver → treat directly at bedside with Epley maneuver (avoid long-term vestibular suppressants!).',
    commonFindings: [
      { label: 'Brief (<1 min) positional spinning triggered by turning in bed, completely asymptomatic at rest, normal neuro/gait exam', matchTags: ['sym:ver_positional', 'sym:ver_brief'] }
    ],
    redFlags: ['At rest continuous vertigo, headache, hearing loss, diplopia, ataxia, or vertical nystagmus = NOT BPPV!'],
    tests: {
      physical: ['Dix-Hallpike test (latency + fatigable torsional upbeating nystagmus) + full cranial nerves & gait'],
      ancillary: ['No imaging needed if classic Dix-Hallpike and completely normal neuro/gait exam']
    }
  },
  {
    id: 'acute_glaucoma',
    name: 'Acute Angle-Closure Glaucoma',
    severity: 'URGENT',
    chiefComplaints: ['headache', 'vomiting'],
    crossCutting: false,
    basePrior: 8,
    signals: [
      { tag: 'eye:eye_red_pain', weight: 32, label: 'Red painful eye', redFlag: true },
      { tag: 'eye:eye_hazy_cornea', weight: 32, label: 'Hazy / steamy cornea', redFlag: true },
      { tag: 'sym:vom_eye_pain', weight: 28, label: 'Red painful eye / blurred vision', redFlag: true },
      { tag: 'sym:ha_halos', weight: 28, label: 'Colored halos around lights', redFlag: true },
      { tag: 'sym:ha_blurred_vision', weight: 18, label: 'Blurred vision' },
      { tag: 'sym:ha_nausea', weight: 8, label: 'Nausea' },
      { tag: 'eye:pup_dilated', weight: 20, label: 'Mid-dilated pupil' },
      { tag: 'eye:pup_fixed', weight: 16, label: 'Fixed pupil' },
      { tag: 'demo:elderly', weight: 10, label: 'Older adult' }
    ],
    summary: 'Rapid intraocular pressure spike causing severe unilateral headache, vomiting, and irreversible optic nerve ischemia.',
    stabilization: 'STAT Ophthalmology consult, IV Acetazolamide 500 mg + topical Timolol, Pilocarpine, Brimonidine + IV Mannitol if severe.',
    commonFindings: [
      { label: 'Severe unilateral eye/frontal pain, halos around lights, vomiting, hazy cornea, mid-dilated fixed pupil, rock-hard globe', matchTags: ['eye:eye_red_pain', 'eye:eye_hazy_cornea', 'sym:ha_halos', 'eye:pup_dilated'] }
    ],
    redFlags: ['Often misdiagnosed as migraine or gastroenteritis due to severe nausea/vomiting'],
    tests: {
      physical: ['Penlight check for hazy cornea, mid-dilated fixed pupil, gentle tactile IOP palpation'],
      ancillary: ['Tonometry (IOP typically >40–50 mmHg) + Urgent Ophthalmology slit-lamp']
    }
  },
  {
    id: 'cauda_equina_cord',
    name: 'Cauda Equina / Acute Spinal Cord Compression',
    severity: 'CRITICAL',
    chiefComplaints: ['back_pain', 'neuro_deficit', 'trauma', 'dysuria'],
    crossCutting: false,
    basePrior: 10,
    signals: [
      { tags: ['sym:bp_saddle', 'sym:nd_saddle'], weight: 38, label: 'Saddle anesthesia', redFlag: true },
      { tags: ['sym:bp_urinary_retention', 'sym:nd_urinary_retention'], weight: 32, label: 'Urinary retention / overflow', redFlag: true },
      { tags: ['sym:bp_leg_weakness', 'cns:cns_paraplegia', 'cns:cns_sensory_level'], weight: 28, label: 'Leg weakness / sensory level', redFlag: true },
      { tag: 'sym:bp_sciatica', weight: 16, label: 'Sciatica (especially bilateral)' },
      { tag: 'sym:nd_back_pain', weight: 14, label: 'Severe back pain' },
      { tags: ['sym:tr_neck_pain', 'sym:tr_back_pain'], weight: 26, label: 'Midline spine trauma pain', redFlag: true },
      { tag: 'pr:pr_lax_tone', weight: 28, label: 'Lax anal sphincter tone', redFlag: true },
      { tag: 'hx:hx_malignancy', weight: 14, label: 'Malignancy (metastatic cord)' },
      { tag: 'sym:bp_cancer_hx', weight: 16, label: 'Cancer history' }
    ],
    summary: 'Surgical spine emergency (disc prolapse, trauma, tumor, hematoma) causing irreversible paralysis and bladder/bowel incontinence if decompression is delayed.',
    stabilization: 'STAT Whole-spine / Lumbosacral MRI, Neurosurgery/Ortho spine activation; IV Dexamethasone 10 mg if metastatic cord compression suspected; immobilize C/T/L spine if trauma.',
    commonFindings: [
      { label: 'Severe back pain + bilateral sciatica + saddle numbness + urinary retention + lax anal tone', matchTags: ['sym:bp_saddle', 'pr:pr_lax_tone', 'cns:cns_paraplegia'] }
    ],
    redFlags: ['Painless overflow incontinence in back pain = urinary retention until post-void bladder scan proves otherwise!'],
    tests: {
      physical: ['Saddle pinprick sensation, PR anal tone, lower limb power/reflexes, bladder PVR scan'],
      ancillary: ['Bladder scan (post-void residual >200 mL)', 'STAT MRI Spine']
    }
  },
  {
    id: 'spinal_epidural_abscess',
    name: 'Spinal Epidural Abscess',
    severity: 'CRITICAL',
    chiefComplaints: ['back_pain', 'fever', 'neuro_deficit'],
    crossCutting: false,
    basePrior: 8,
    signals: [
      { tag: 'sym:bp_fever', weight: 26, label: 'Back pain + fever', redFlag: true },
      { tag: 'temp:any_fever', weight: 18, label: 'Fever' },
      { tag: 'sym:bp_ivdu_proc', weight: 32, label: 'IVDU / recent spinal procedure', redFlag: true },
      { tag: 'sym:bp_night_pain', weight: 16, label: 'Progressive severe unremitting pain' },
      { tag: 'hx:hx_dm', weight: 12, label: 'Diabetes (abscess risk)' },
      { tags: ['hx:hx_immuno', 'hx:hx_steroids'], weight: 14, label: 'Immunocompromised' },
      { tags: ['sym:bp_leg_weakness', 'cns:cns_paraplegia'], weight: 20, label: 'Progressive cord deficit', redFlag: true }
    ],
    summary: 'Purulent collection in the epidural space compressing the spinal cord; classic triad (back pain + fever + neuro deficit) is fully present in <20% initially—catch it BEFORE paralysis!',
    stabilization: 'Blood cultures x2, urgent MRI Spine with gadolinium, broad-spectrum IV antibiotics (Vancomycin + Ceftriaxone/Cefepime), emergent Neurosurgery decompression.',
    commonFindings: [
      { label: 'Severe focal midline spinal tenderness + fever + diabetes/IVDU/prior spinal injection', matchTags: ['sym:bp_fever', 'sym:bp_ivdu_proc', 'hx:hx_dm'] }
    ],
    redFlags: ['DO NOT wait for leg weakness or saddle numbness — diagnose at the fever + focal spine pain stage!'],
    tests: {
      physical: ['Percuss spine for focal point tenderness, full lower limb neuro exam'],
      ancillary: ['STAT MRI Spine with contrast', 'Blood cultures x2, CBC, ESR/CRP (ESR almost always markedly elevated!)']
    }
  },
  {
    id: 'vertebral_fracture',
    name: 'Vertebral Fracture (Osteoporotic / Pathologic)',
    severity: 'URGENT',
    chiefComplaints: ['back_pain', 'trauma'],
    crossCutting: false,
    basePrior: 10,
    signals: [
      { tag: 'sym:bp_minor_fall', weight: 28, label: 'Minor fall / osteoporosis', redFlag: true },
      { tag: 'sym:bp_cancer_hx', weight: 22, label: 'History of cancer (pathologic risk)' },
      { tag: 'sym:bp_night_pain', weight: 18, label: 'Worse lying flat / at night' },
      { tag: 'hx:hx_steroids', weight: 16, label: 'Chronic steroid osteoporosis' },
      { tag: 'hx:hx_malignancy', weight: 16, label: 'Active malignancy' },
      { tag: 'demo:elderly', weight: 14, label: 'Elderly' },
      { tag: 'sym:tr_back_pain', weight: 20, label: 'Midline spine tenderness post-trauma' }
    ],
    summary: 'Compression or burst vertebral fracture from trauma, steroid/age-related osteoporosis, or bone metastasis; screen carefully for retropulsed cord compression.',
    stabilization: 'Logroll precautions if acute trauma/unstable, analgesia, check lower limb neuro & bladder PVR to exclude cord compression, spine ortho review.',
    commonFindings: [
      { label: 'Sudden focal midline back pain after minor lift/fall in elderly or chronic steroid/cancer patient', matchTags: ['sym:bp_minor_fall', 'hx:hx_steroids', 'demo:elderly'] }
    ],
    redFlags: ['Any leg weakness, sensory level, or urinary retention = urgent MRI for retropulsion/cord compression!'],
    tests: {
      physical: ['Palpate spinous processes, full motor/sensory/reflex & saddle exam'],
      ancillary: ['Spine X-ray / CT Spine (or MRI if pathologic / neuro signs)']
    }
  },
  {
    id: 'mechanical_back_pain',
    name: 'Acute Mechanical Low Back Strain / Sciatica (Disc Prolapse)',
    severity: 'STANDARD',
    chiefComplaints: ['back_pain'],
    crossCutting: false,
    basePrior: 12,
    signals: [
      { tag: 'sym:bp_mechanical', weight: 26, label: 'Worse on movement / lifting' },
      { tag: 'sym:bp_sciatica', weight: 20, label: 'Unilateral sciatica' },
      { tag: 'bp:normal', weight: 6, label: 'Normal vitals' },
      { tags: ['sym:bp_saddle', 'sym:bp_urinary_retention', 'sym:bp_leg_weakness'], weight: -30, label: 'Red flags = Cauda Equina / Cord compression!' },
      { tag: 'bp:any_hypo', weight: -25, label: 'Hypotension = AAA/dissection until ruled out' },
      { tag: 'temp:any_fever', weight: -20, label: 'Fever warns of epidural abscess or pyelonephritis' }
    ],
    summary: 'Paraspinal muscle strain or uncomplicated lumbar disc radiculopathy; safe to diagnose ONLY after Cauda Equina, Epidural Abscess, AAA, Dissection, and Vertebral Fracture are excluded.',
    stabilization: 'Short course NSAID + muscle relaxant if needed + early mobilization; give strict written Cauda Equina return precautions.',
    commonFindings: [
      { label: 'Pain worse with movement/flexion, unilateral leg radiculopathy (SLR+), normal bowel/bladder/power, afebrile', matchTags: ['sym:bp_mechanical', 'sym:bp_sciatica'] }
    ],
    redFlags: ['Age >60 (AAA), fever/IVDU (epidural abscess), cancer/steroids (fracture/mets), saddle numbness/retention (cauda equina)'],
    tests: {
      physical: ['Check bilateral leg power, knee/ankle reflexes, straight-leg raise (SLR), femoral pulses, CVA punch'],
      ancillary: ['No X-ray/MRI needed in uncomplicated acute mechanical LBP <6 weeks without red flags']
    }
  },
  {
    id: 'htn_emergency',
    name: 'Hypertensive Emergency / Encephalopathy',
    severity: 'CRITICAL',
    chiefComplaints: ['headache', 'ams', 'chest_pain', 'sob'],
    crossCutting: true,
    basePrior: 10,
    signals: [
      { tag: 'bp:sev_hyper', weight: 34, label: 'BP ≥ 180/120 mmHg', redFlag: true },
      { tag: 'hx:hx_htn', weight: 12, label: 'Known HTN' },
      { tag: 'gcs:altered', weight: 14, label: 'Encephalopathy / confusion' },
      { tag: 'sym:ha_blurred_vision', weight: 12, label: 'Blurred vision' },
      { tags: ['sym:ha_projectile_vomit', 'sym:ha_vomit'], weight: 10, label: 'Headache + vomiting' },
      { tag: 'resp:resp_creps', weight: 10, label: 'Pulmonary edema target organ' }
    ],
    summary: 'Severe hypertension (≥180/120) with ACUTE target-organ damage (encephalopathy, stroke, ACS, aortic dissection, pulmonary edema, AKI, eclampsia).',
    stabilization: 'Confirm target-organ damage first! Lower MAP by max 15–25% in 1st hour with titratable IV agents (Labetalol/Nicardipine) — EXCEPT faster in dissection & slower/avoid in ischemic stroke.',
    commonFindings: [
      { label: 'BP ≥180/120 + headache, blurred vision, confusion, chest pain, or dyspnea', matchTags: ['bp:sev_hyper', 'gcs:altered'] }
    ],
    redFlags: ['Never drop BP rapidly in asymptomatic HTN urgency (causes watershed stroke)', 'Pregnant ≥20 wks + BP ≥160/110 + headache/RUQ pain = Severe Preeclampsia/HELLP (IV MgSO₄!)'],
    tests: {
      physical: ['Fundoscopy (papilledema/hemorrhages), bilateral arm BP, neuro & chest exam'],
      ancillary: ['ECG, Troponin, RFT, Urinalysis (protein/RBCs), CXR, CT Head if neuro signs']
    }
  },
  {
    id: 'severe_preeclampsia',
    name: 'Severe Preeclampsia / HELLP Syndrome',
    severity: 'CRITICAL',
    chiefComplaints: ['headache', 'abd_pain', 'sob', 'vomiting'],
    crossCutting: true,
    requiresFemale: true,
    requiresPregnancy: true,
    basePrior: 10,
    signals: [
      { tag: 'demo:pregnant', weight: 28, label: 'Pregnant patient', redFlag: true },
      { tag: 'demo:preg_possible', weight: 14, label: 'Possible pregnancy / postpartum' },
      { tag: 'bp:sev_hyper', weight: 28, label: 'BP ≥ 160 / 110 mmHg', redFlag: true },
      { tag: 'bp:any_hyper', weight: 18, label: 'Hypertension in pregnancy' },
      { tag: 'sym:ha_blurred_vision', weight: 18, label: 'Visual disturbances / scotoma', redFlag: true },
      { tags: ['grid:rhc', 'grid:epigastric'], weight: 16, label: 'RUQ / epigastric liver capsule pain (HELLP)', redFlag: true },
      { tag: 'pic:pic_edema', weight: 10, label: 'Generalized edema' },
      { tag: 'cns:cns_seizure', weight: -10, label: 'Overt seizure indicates Eclampsia' },
      { tag: 'demo:elderly', weight: -35, label: 'Post-menopausal age' }
    ],
    summary: 'Obstetric hypertensive disorder (≥20 weeks gestation up to 6 weeks postpartum) with end-organ dysfunction, liver capsule pain/HELLP, pulmonary edema, or imminent seizure risk.',
    stabilization: 'IV Magnesium Sulfate seizure prophylaxis (4 g IV load + 1 g/hr infusion, or Pritchard IM) + IV Labetalol / oral Nifedipine for BP <160/110 + urgent OB/GYN delivery planning.',
    commonFindings: [
      { label: 'Pregnant/postpartum + BP ≥160/110 + headache, blurred vision, or RUQ/epigastric pain', matchTags: ['demo:pregnant', 'bp:any_hyper', 'sym:ha_blurred_vision'] }
    ],
    redFlags: ['Can present up to 4–6 WEEKS POSTPARTUM', 'Epigastric/RUQ pain + falling platelets + elevated LFTs = HELLP syndrome'],
    tests: {
      physical: ['BP, patellar reflexes & clonus, RUQ tenderness, lung bases, fetal heart'],
      ancillary: ['Urine proteinuria, CBC (platelets), LFT (AST/ALT), LDH, RFT, Coagulation']
    }
  },
  {
    id: 'eclampsia',
    name: 'Eclampsia (Obstetric Seizure Crisis)',
    severity: 'CRITICAL',
    chiefComplaints: ['headache', 'ams', 'neuro_deficit'],
    crossCutting: true,
    requiresFemale: true,
    requiresPregnancy: true,
    basePrior: 10,
    signals: [
      { tag: 'demo:pregnant', weight: 30, label: 'Pregnant / postpartum patient', redFlag: true },
      { tag: 'demo:preg_possible', weight: 14, label: 'Possible pregnancy / postpartum' },
      { tag: 'cns:cns_seizure', weight: 32, label: 'Eclamptic seizure!', redFlag: true },
      { tag: 'sym:nd_seizure', weight: 28, label: 'New seizure activity', redFlag: true },
      { tag: 'bp:sev_hyper', weight: 24, label: 'Severe HTN', redFlag: true },
      { tag: 'bp:any_hyper', weight: 16, label: 'Hypertension in pregnancy' },
      { tag: 'sym:ha_blurred_vision', weight: 14, label: 'Preceding scotoma / headache' },
      { tag: 'gcs:altered', weight: 12, label: 'Post-ictal encephalopathy' },
      { tag: 'demo:elderly', weight: -35, label: 'Post-menopausal age' }
    ],
    summary: 'New-onset tonic-clonic seizures or unexplained coma in pregnancy ≥20 weeks or within 6 weeks postpartum — immediately life-threatening to mother and fetus.',
    stabilization: 'Airway/left-lateral tilt + IV MAGNESIUM SULFATE STAT (4–6 g IV over 15–20 min + 1 g/hr maintenance; NEVER prioritize Phenytoin/Diazepam over MgSO₄!) + IV Labetalol if BP ≥160/110 + emergent delivery once maternal stabilization achieved.',
    commonFindings: [
      { label: 'New seizure in pregnant or postpartum female (even without severe HTN beforehand!)', matchTags: ['demo:pregnant', 'cns:cns_seizure'] }
    ],
    redFlags: ['Magnesium Sulfate is first-line to stop AND prevent recurrent eclamptic fits', 'Monitor patellar reflexes & RR (antidote = IV Calcium Gluconate)'],
    tests: {
      physical: ['Airway, left lateral decubitus tilt, BP, deep tendon reflexes, fetal heart'],
      ancillary: ['CBC (HELLP platelets), LFT, RFT, LDH, Coag, Urine protein, CT Head if refractory/focal deficit']
    }
  },
  {
    id: 'intracranial_sol',
    name: 'Intracranial Mass / Space-Occupying Lesion (Raised ICP)',
    severity: 'URGENT',
    chiefComplaints: ['headache', 'neuro_deficit', 'ams', 'vomiting'],
    crossCutting: false,
    basePrior: 9,
    signals: [
      { tag: 'sym:ha_worse_lying', weight: 28, label: 'Worse lying flat / coughing / Valsalva', redFlag: true },
      { tag: 'sym:ha_morning', weight: 26, label: 'Waking from sleep / morning headache', redFlag: true },
      { tags: ['sym:ha_projectile_vomit', 'sym:vom_projectile'], weight: 20, label: 'Projectile vomiting' },
      { tags: ['sym:ha_focal_deficit', 'cns:cns_hemiparesis', 'cns:cns_aphasia'], weight: 22, label: 'Progressive focal deficit' },
      { tag: 'cns:cns_seizure', weight: 18, label: 'New adult-onset seizure' },
      { tag: 'hx:hx_malignancy', weight: 20, label: 'Known malignancy (brain mets risk)' },
      { tag: 'hx:hx_immuno', weight: 14, label: 'Immunocompromised (abscess/toxoplasmosis)' }
    ],
    summary: 'Brain tumor, metastasis, or cerebral abscess causing progressive focal deficits, seizures, and positional raised intracranial pressure.',
    stabilization: 'Head elevation 30°, IV Dexamethasone 10 mg if symptomatic vasogenic edema on CT/MRI (consult Neurosurgery first if lymphoma/abscess suspected), urgent Contrast CT/MRI Brain.',
    commonFindings: [
      { label: 'Subacute morning/positional headache worse coughing/lying flat + vomiting + focal deficit or new seizure', matchTags: ['sym:ha_morning', 'sym:ha_worse_lying', 'hx:hx_malignancy'] }
    ],
    redFlags: ['DO NOT perform Lumbar Puncture before neuroimaging (herniation risk!)', 'New seizure in an adult >40 yrs or known cancer patient needs brain imaging'],
    tests: {
      physical: ['Fundoscopy (papilledema), cranial nerves, pronator drift, visual fields'],
      ancillary: ['Contrast CT Brain / MRI Brain with Gadolinium (BEFORE any LP)']
    }
  },
  {
    id: 'migraine_primary',
    name: 'Migraine / Benign Primary Headache',
    severity: 'STANDARD',
    chiefComplaints: ['headache'],
    crossCutting: false,
    basePrior: 11,
    signals: [
      { tag: 'sym:ha_unilateral_pulsatile', weight: 26, label: 'Unilateral throbbing' },
      { tag: 'sym:ha_nausea', weight: 8, label: 'Nausea' },
      { tag: 'bp:normal', weight: 6, label: 'Normal BP' },
      { tag: 'temp:any_fever', weight: -20, label: 'Fever warns against primary headache' },
      { tag: 'sym:ha_thunderclap', weight: -25, label: 'Thunderclap = SAH until excluded' },
      { tags: ['cns:cns_meningism', 'sym:ha_neck_stiffness'], weight: -25, label: 'Meningism argues against migraine' }
    ],
    summary: 'Recurrent primary headache disorder; only diagnose in ER once red flags (SAH, meningitis, ICH, glaucoma) are absent.',
    stabilization: 'Dark quiet room, IV fluids, Metoclopramide + Ketorolac (or Sumatriptan if no CAD/HTN).',
    commonFindings: [
      { label: 'Gradual-onset unilateral throbbing headache with nausea/photophobia and normal neuro exam', matchTags: ['sym:ha_unilateral_pulsatile'] }
    ],
    redFlags: ['SNOOP4 red flags: Systemic fever, Neuro deficit, Onset thunderclap, Older age >50, Papilledema, Pregnancy'],
    tests: {
      physical: ['Full cranial nerve, visual field, fundoscopy, neck mobility, and gait exam'],
      ancillary: ['No imaging required if classic prior pattern and completely normal exam']
    }
  },
  {
    id: 'bells_palsy',
    name: "Bell's Palsy (LMN Facial Nerve Palsy)",
    severity: 'STANDARD',
    chiefComplaints: ['neuro_deficit'],
    crossCutting: false,
    basePrior: 8,
    signals: [
      { tag: 'sym:nd_forehead_lmn', weight: 34, label: 'Forehead + lower face LMN paralysis' },
      { tags: ['cns:cns_hemiparesis', 'sym:nd_limb_weakness'], weight: -18, label: 'Limb weakness argues for central stroke!' },
      { tag: 'cns:cns_aphasia', weight: -24, label: 'Aphasia argues for stroke!' }
    ],
    summary: 'Idiopathic peripheral CN VII palsy affecting BOTH upper (forehead) and lower face; must confirm intact limb power, speech, and ear canal.',
    stabilization: 'Oral Prednisolone within 72h + eye protection (lubricating drops + night patch) once central stroke & Ramsay Hunt vesicles are excluded.',
    commonFindings: [
      { label: 'Unable to wrinkle forehead or close eye on affected side, with completely normal limb power/speech', matchTags: ['sym:nd_forehead_lmn'] }
    ],
    redFlags: ['Forehead SPARED = central UMN stroke!', 'Ear vesicles/severe ear pain = Ramsay Hunt syndrome', 'Any diplopia, ataxia, or limb weakness = brainstem stroke!'],
    tests: {
      physical: ['Test forehead wrinkling, otoscopy for zoster vesicles, full cranial nerves & limb motor/cerebellar exam'],
      ancillary: ['No CT/MRI needed if pure isolated LMN CN VII palsy; image immediately if atypical']
    }
  },

  // ======================== ARRHYTHMIAS, SYNCOPE & PRESYNCOPE ========================
  {
    id: 'vt_vf_unstable',
    name: 'Ventricular Tachycardia / VF',
    severity: 'CRITICAL',
    chiefComplaints: ['palpitations', 'syncope', 'presyncope', 'chest_pain'],
    crossCutting: true,
    basePrior: 12,
    signals: [
      { tag: 'rhythm:vt_vf', weight: 46, label: 'VT / VF on monitor', redFlag: true },
      { tag: 'hr:sev_tachy', weight: 20, label: 'HR > 130 bpm' },
      { tag: 'ecg:ecg_long_qt', weight: 20, label: 'Prolonged QTc (Torsades risk)' },
      { tag: 'bp:any_hypo', weight: 16, label: 'Unstable arrhythmia' },
      { tags: ['sym:syn_no_prodrome', 'sym:palp_presyncope'], weight: 18, label: 'Syncope / presyncope' },
      { tag: 'sym:syn_palpitations', weight: 18, label: 'Preceding palpitations' },
      { tag: 'hx:hx_cad', weight: 16, label: 'Prior MI / structural heart disease' },
      { tag: 'hx:hx_hf', weight: 12, label: 'Heart failure' }
    ],
    summary: 'Life-threatening wide-complex ventricular arrhythmia capable of immediate degeneration into VF/cardiac arrest.',
    stabilization: 'Pulseless → CPR + Defibrillate! Pulse present + Unstable → Synchronized DC Cardioversion immediately! Stable monomorphic VT → IV Amiodarone 150 mg; Torsades → IV MgSO₄ 2 g.',
    commonFindings: [
      { label: 'Wide-complex tachycardia, syncope without prodrome, hypotension, chest pain', matchTags: ['rhythm:vt_vf', 'bp:any_hypo', 'sym:syn_no_prodrome'] }
    ],
    redFlags: ['Any wide-complex tachycardia in a patient with prior MI/HF = VT until proven otherwise!'],
    tests: {
      physical: ['Check pulse, consciousness, chest pain, heart failure signs immediately'],
      ancillary: ['STAT 12-lead ECG + defib pads on chest', 'Electrolytes (K⁺, Mg²⁺, Ca²⁺), VBG, Troponin']
    }
  },
  {
    id: 'svt',
    name: 'Supraventricular Tachycardia (SVT)',
    severity: 'URGENT',
    chiefComplaints: ['palpitations', 'presyncope', 'syncope', 'sob'],
    crossCutting: true,
    basePrior: 12,
    signals: [
      { tag: 'rhythm:svt', weight: 40, label: 'SVT (narrow regular) on ECG', redFlag: true },
      { tag: 'sym:palp_sudden_regular', weight: 26, label: 'Sudden rapid regular pounding' },
      { tag: 'hr:sev_tachy', weight: 20, label: 'HR > 130 (typically 150–220)' },
      { tag: 'sym:palp_presyncope', weight: 12, label: 'Presyncope' },
      { tag: 'demo:young', weight: 8, label: 'Younger adult' }
    ],
    summary: 'Abrupt-onset narrow-complex regular tachycardia (AVNRT/AVRT) typically 150–220 bpm.',
    stabilization: 'Unstable (shock/chest pain/edema/AMS) → Synchronized DC Cardioversion! Stable → Modified Valsalva maneuver → IV Adenosine 6 mg rapid push (then 12 mg if needed).',
    commonFindings: [
      { label: 'Sudden on/off rapid regular palpitations at HR >150 without visible P waves', matchTags: ['rhythm:svt', 'sym:palp_sudden_regular', 'hr:sev_tachy'] }
    ],
    redFlags: ['Confirm regular narrow QRS before Adenosine (do NOT give Adenosine to irregular wide-complex WPW-AFib!)'],
    tests: {
      physical: ['Check hemodynamic stability, lung bases, chest pain'],
      ancillary: ['STAT 12-lead ECG (also repeat post-conversion looking for delta wave!)', 'Electrolytes, TSH']
    }
  },
  {
    id: 'afib_rvr',
    name: 'Atrial Fibrillation with RVR',
    severity: 'URGENT',
    chiefComplaints: ['palpitations', 'presyncope', 'syncope', 'sob'],
    crossCutting: true,
    basePrior: 13,
    signals: [
      { tag: 'rhythm:afib', weight: 38, label: 'AFib / Flutter on ECG', redFlag: true },
      { tag: 'sym:palp_irregular', weight: 26, label: 'Irregular chaotic beats' },
      { tag: 'hr:tachy', weight: 14, label: 'Tachycardia' },
      { tag: 'hr:sev_tachy', weight: 16, label: 'HR > 130' },
      { tag: 'demo:elderly', weight: 10, label: 'Older adult' },
      { tag: 'hx:hx_htn', weight: 8, label: 'HTN / structural heart risk' }
    ],
    summary: 'Irregularly irregular tachyarrhythmia; in the ER, always determine whether AFib-RVR is primary OR secondary to sepsis, PE, hypoxia, hypovolemia, or thyrotoxicosis.',
    stabilization: 'Unstable due to primary RVR → Synchronized Cardioversion; Stable → rate control (IV Diltiazem or Metoprolol, or Amiodarone if HF) ONLY after checking for secondary sepsis/hypovolemia/PE; assess stroke anticoagulation risk.',
    commonFindings: [
      { label: 'Irregularly irregular pulse + absent P waves on ECG', matchTags: ['rhythm:afib', 'sym:palp_irregular'] }
    ],
    redFlags: ['NEVER aggressively rate-control AFib-RVR driven by sepsis, GI bleed, or PE without treating the root cause!', 'Irregular wide-complex AFib = WPW (avoid AV-nodal blockers — give Procainamide or DC cardioversion!)'],
    tests: {
      physical: ['Assess stability, look for fever/infection, DVT/PE, heart failure, thyroid goiter'],
      ancillary: ['12-lead ECG', 'Electrolytes (K⁺, Mg²⁺), TSH, Troponin, CBC, Echo']
    }
  },
  {
    id: 'thyroid_storm',
    name: 'Thyroid Storm / Thyrotoxicosis',
    severity: 'CRITICAL',
    chiefComplaints: ['palpitations', 'ams', 'fever'],
    crossCutting: false,
    basePrior: 9,
    signals: [
      { tag: 'sym:palp_heat_intol', weight: 26, label: 'Heat intolerance', redFlag: true },
      { tag: 'sym:palp_tremor', weight: 22, label: 'Tremor', redFlag: true },
      { tag: 'hr:sev_tachy', weight: 18, label: 'HR > 130' },
      { tag: 'temp:any_fever', weight: 16, label: 'Fever (thyroid storm trigger)' },
      { tag: 'gcs:altered', weight: 16, label: 'Agitation / delirium (storm!)' },
      { tag: 'rhythm:afib', weight: 12, label: 'AFib trigger' }
    ],
    summary: 'Severe hypermetabolic thyrotoxicosis; decompensates into fatal Thyroid Storm (fever, delirium, severe tachycardia/HF) after infection, surgery, or stopping antithyroid meds.',
    stabilization: 'IV Propranolol (or Esmolol) → Propylthiouracil (PTU) or Methimazole → IV Hydrocortisone 100 mg → Iodine (Lugol/SSKI 1 hour AFTER thionamide!); treat precipitant infection + cooling.',
    commonFindings: [
      { label: 'Marked tachycardia/AFib + fever + agitation/delirium + tremor + heat intolerance', matchTags: ['sym:palp_heat_intol', 'sym:palp_tremor', 'hr:sev_tachy', 'temp:any_fever'] }
    ],
    redFlags: ['Give thionamide (PTU/methimazole) BEFORE iodine so iodine does not fuel new hormone synthesis!', 'High-output heart failure'],
    tests: {
      physical: ['Check goiter/thyroid bruit, lid lag/proptosis, fine tremor, Burch-Wartofsky score'],
      ancillary: ['TSH, Free T4/T3 (never delay storm treatment waiting for TSH!)', 'ECG, CBC, LFT, Electrolytes, Blood cultures']
    }
  },
  {
    id: 'secondary_sinus_tachy',
    name: 'Secondary Sinus Tachycardia (Fever / Anemia / Stimulant)',
    severity: 'URGENT',
    chiefComplaints: ['palpitations', 'presyncope'],
    crossCutting: false,
    basePrior: 12,
    signals: [
      { tag: 'rhythm:sinus_tachy', weight: 28, label: 'Sinus tachycardia on ECG' },
      { tag: 'sym:palp_stimulant', weight: 22, label: 'Caffeine / stimulant use' },
      { tag: 'hr:tachy', weight: 14, label: 'Tachycardia' },
      { tag: 'pic:pic_pallor', weight: 14, label: 'Pallor (anemia)' },
      { tag: 'temp:any_fever', weight: 12, label: 'Fever' }
    ],
    summary: 'Physiological sinus tachycardia driven by an underlying stressor (fever/sepsis, hypovolemia, anemia, pain, stimulants, or early PE).',
    stabilization: 'Identify and treat the underlying driver (fluids, antipyretic, rule out PE/bleed/infection) — do NOT blindly suppress compensatory sinus tachycardia with beta-blockers!',
    commonFindings: [
      { label: 'Regular P-before-every-QRS tachycardia with fever, dehydration, anemia, or stimulant intake', matchTags: ['rhythm:sinus_tachy', 'sym:palp_stimulant', 'pic:pic_pallor'] }
    ],
    redFlags: ['Persistent resting sinus tachycardia with normal temp = screen actively for PE, occult bleed, or sepsis!'],
    tests: {
      physical: ['Check hydration, pallor, temp, calf/chest exam'],
      ancillary: ['12-lead ECG', 'CBC (Hb), Electrolytes, TSH, β-hCG, Lactate']
    }
  },
  {
    id: 'complete_heart_block',
    name: 'High-Grade AV Block / Symptomatic Bradycardia',
    severity: 'CRITICAL',
    chiefComplaints: ['syncope', 'presyncope', 'palpitations', 'ams', 'vertigo'],
    crossCutting: true,
    basePrior: 12,
    signals: [
      { tag: 'rhythm:av_block', weight: 38, label: '2° / 3° AV Block', redFlag: true },
      { tag: 'hr:sev_brady', weight: 28, label: 'HR < 40 bpm', redFlag: true },
      { tag: 'hr:brady', weight: 16, label: 'HR 40–59 bpm' },
      { tag: 'rhythm:sinus_brady', weight: 14, label: 'Sinus bradycardia' },
      { tag: 'sym:syn_no_prodrome', weight: 16, label: 'Sudden Stokes-Adams syncope' },
      { tag: 'bp:any_hypo', weight: 14, label: 'Hypotension' },
      { tag: 'ecg:ecg_ste', weight: 12, label: 'Inferior STEMI block trigger' }
    ],
    summary: 'Severe bradyarrhythmia or complete AV dissociation causing cerebral hypoperfusion, presyncope, syncope, or cardiogenic shock.',
    stabilization: 'Place transcutaneous pacing pads IMMEDIATELY; IV Atropine 1 mg (often fails in infranodal 3° block) → Transcutaneous pacing + Dopamine/Epinephrine infusion; exclude Inferior MI & Hyperkalemia!',
    commonFindings: [
      { label: 'HR <50 bpm with syncope, presyncope, hypotension, or chest pain', matchTags: ['hr:sev_brady', 'rhythm:av_block', 'bp:any_hypo'] }
    ],
    redFlags: ['BRASH syndrome (Bradycardia, Renal failure, AV-nodal blocker, Shock, Hyperkalemia)', 'Inferior MI causing transient AV block'],
    tests: {
      physical: ['Check perfusion, medication list (beta-blockers, CCBs, digoxin)'],
      ancillary: ['STAT 12-lead ECG', 'VBG K⁺ + RFT + Troponin']
    }
  },
  {
    id: 'vasovagal_syncope',
    name: 'Vasovagal Syncope',
    severity: 'STANDARD',
    chiefComplaints: ['syncope'],
    crossCutting: false,
    basePrior: 12,
    signals: [
      { tag: 'sym:syn_prodrome_vagal', weight: 26, label: 'Warmth / nausea prodrome' },
      { tag: 'sym:syn_postural', weight: 18, label: 'Standing trigger' },
      { tag: 'bp:normal', weight: 8, label: 'Normal vitals' },
      { tag: 'rhythm:sinus', weight: 8, label: 'Normal sinus ECG' },
      { tag: 'demo:young', weight: 8, label: 'Young adult' },
      { tag: 'sym:syn_exertional', weight: -25, label: 'Exertional syncope = cardiac until proven' },
      { tag: 'bp:any_hypo', weight: -15, label: 'Persistent hypotension excludes benign vasovagal' }
    ],
    summary: 'Benign neurally mediated transient loss of consciousness with typical autonomic prodrome; diagnose only after cardiac, PE, GI bleed, and ectopic causes are ruled out.',
    stabilization: 'Supine posture, oral/IV hydration, reassure only after normal ECG + negative red flags.',
    commonFindings: [
      { label: 'Prodrome of lightheadedness, warmth, tunnel vision after prolonged standing/pain/fear', matchTags: ['sym:syn_prodrome_vagal', 'sym:syn_postural'] }
    ],
    redFlags: ['Exertional syncope, supine syncope, family history of sudden death, or abnormal ECG = HIGH-RISK CARDIAC SYNCOPE'],
    tests: {
      physical: ['Orthostatic BP/HR, cardiac murmur check (AS/HOCM), PR/melena check if pale'],
      ancillary: ['12-lead ECG (mandatory in ALL syncope!)', 'HGT, Urine β-hCG (females)']
    }
  },
  {
    id: 'orthostatic_dehydration',
    name: 'Orthostatic Hypotension / Volume Depletion',
    severity: 'STANDARD',
    chiefComplaints: ['presyncope', 'syncope', 'diarrhea', 'vomiting'],
    crossCutting: false,
    basePrior: 13,
    signals: [
      { tag: 'sym:pre_orthostatic', weight: 26, label: 'Worse on standing up' },
      { tag: 'sym:pre_dehydration', weight: 22, label: 'Poor intake / vomiting' },
      { tag: 'skin:gen_dehydrated', weight: 20, label: 'Dry mucosa / dehydrated' },
      { tag: 'hr:tachy', weight: 10, label: 'Compensatory tachycardia' },
      { tag: 'sym:syn_chest_pain', weight: -16, label: 'Chest pain warns of ACS/PE' }
    ],
    summary: 'Postural drop in BP (≥20 mmHg SBP or ≥10 mmHg DBP) from dehydration, vomiting/diarrhea, antihypertensives, or occult bleeding.',
    stabilization: 'IV crystalloid bolus if hypovolemic, review antihypertensive/diuretic meds, ALWAYS check HGT, Hb, and PR/melena before labeling benign!',
    commonFindings: [
      { label: 'Lightheadedness upon standing + dry mucosa + poor oral intake/fluid losses', matchTags: ['sym:pre_orthostatic', 'sym:pre_dehydration', 'skin:gen_dehydrated'] }
    ],
    redFlags: ['Always check Hb/PR exam/β-hCG — occult GI bleed and early ectopic present identically as orthostatic presyncope!'],
    tests: {
      physical: ['Lying-to-standing BP/HR at 1 & 3 min, mucosa check, PR exam if pale'],
      ancillary: ['HGT, ECG, CBC (Hb), RFT + Electrolytes, Urine β-hCG if reproductive female']
    }
  },

  // ======================== TRAUMA, LIMB & SKIN ========================
  {
    id: 'hemorrhagic_shock_trauma',
    name: 'Hemorrhagic Shock / Internal Solid-Organ Injury',
    severity: 'CRITICAL',
    chiefComplaints: ['trauma', 'abd_pain', 'syncope', 'presyncope'],
    crossCutting: true,
    basePrior: 14,
    signals: [
      { tag: 'pocus:pocus_fast_pos', weight: 36, label: 'FAST Free Fluid (+)', redFlag: true },
      { tag: 'sym:tr_blunt_abd', weight: 24, label: 'Blunt abdominal trauma' },
      { tags: ['sym:tr_visible_bleed', 'sym:lp_local_bleed'], weight: 24, label: 'Major external bleeding' },
      { tag: 'sym:tr_pelvis', weight: 20, label: 'Pelvic pain / instability' },
      { tag: 'sym:tr_longbone', weight: 16, label: 'Femur / long-bone deformity' },
      { tag: 'bp:any_hypo', weight: 20, label: 'Hypotension' },
      { tag: 'phys:shock_index_high', weight: 18, label: 'Shock Index ≥ 1.0' },
      { tag: 'abg:abg_low_hb', weight: 16, label: 'Low Hb' },
      { tag: 'abg:abg_high_lactate', weight: 14, label: 'Elevated lactate' }
    ],
    summary: 'Acute blood volume loss into thorax, abdomen, retroperitoneum/pelvis, thighs, or externally.',
    stabilization: 'Direct pressure / tourniquet for external bleed, pelvic binder if unstable pelvis, 2 large-bore IVs, Tranexamic Acid (TXA 1 g IV within 3h), balanced 1:1:1 blood products, urgent OR.',
    commonFindings: [
      { label: 'Tachycardia + narrow pulse pressure/hypotension + pale clammy skin + FAST+', matchTags: ['phys:shock_index_high', 'bp:any_hypo', 'pocus:pocus_fast_pos'] }
    ],
    redFlags: ['"Blood on the floor and four more": Chest, Abdomen, Pelvis/Retroperitoneum, Thighs', 'Elderly on beta-blockers won’t mount tachycardia despite severe shock!'],
    tests: {
      physical: ['Primary survey (ABCDE), eFAST, pelvis stability (gentle compress once), logroll'],
      ancillary: ['STAT eFAST Ultrasound', 'Type & crossmatch / Massive Transfusion', 'VBG + Lactate + Hb, CXR, Pelvic X-ray, Trauma Pan-CT if stable']
    }
  },
  {
    id: 'acute_limb_ischemia',
    name: 'Acute Limb Ischemia (6 Ps)',
    severity: 'CRITICAL',
    chiefComplaints: ['limb_pain'],
    crossCutting: false,
    basePrior: 14,
    signals: [
      { tag: 'sym:lp_cold_pale', weight: 34, label: 'Pale / cold limb', redFlag: true },
      { tag: 'sym:lp_paresthesia', weight: 24, label: 'Limb numbness', redFlag: true },
      { tag: 'cvs:cvs_absent_limb_pulse', weight: 34, label: 'Absent distal pulse', redFlag: true },
      { tag: 'cvs:cvs_cold_extremities', weight: 14, label: 'Cold extremity' },
      { tag: 'rhythm:afib', weight: 18, label: 'Atrial fibrillation (embolus)' },
      { tag: 'hx:hx_cad', weight: 10, label: 'Atherosclerosis' }
    ],
    summary: 'Sudden arterial occlusion threatening limb viability within 4–6 hours; irreversible nerve/muscle necrosis occurs rapidly.',
    stabilization: 'STAT IV Heparin bolus + infusion, keep limb neutral/dependent (do NOT elevate or warm aggressively), emergent Vascular Surgery for embolectomy/thrombolysis.',
    commonFindings: [
      { label: '6 Ps: Pain, Pallor, Pulselessness, Paresthesia, Paralysis, Poikilothermia (cold)', matchTags: ['sym:lp_cold_pale', 'cvs:cvs_absent_limb_pulse'] }
    ],
    redFlags: ['Paresthesia and motor weakness indicate threatened limb requiring IMMEDIATE revascularization'],
    tests: {
      physical: ['Compare bilateral pulses, temperature, CRT, sensation, and motor power; handheld Doppler check'],
      ancillary: ['STAT CT Angiogram of affected limb', 'ECG (AFib), CK, K⁺, Lactate, Coag, Type & screen']
    }
  },
  {
    id: 'dvt',
    name: 'Deep Vein Thrombosis (DVT)',
    severity: 'URGENT',
    chiefComplaints: ['limb_pain'],
    crossCutting: false,
    basePrior: 16,
    signals: [
      { tag: 'pocus:pocus_dvt', weight: 40, label: 'Non-compressible vein on POCUS', redFlag: true },
      { tag: 'cvs:cvs_calf_swell', weight: 26, label: 'Unilateral calf swelling' },
      { tag: 'cvs:cvs_calf_tender', weight: 20, label: 'Calf tenderness' },
      { tag: 'sym:lp_unilateral_swell', weight: 24, label: 'Unilateral leg swelling' },
      { tags: ['hx:hx_surgery', 'hx:hx_immobility'], weight: 22, label: 'Recent surgery / immobility' },
      { tag: 'hx:hx_malignancy', weight: 12, label: 'Active malignancy' },
      { tag: 'demo:preg_possible', weight: 10, label: 'Pregnancy risk' }
    ],
    summary: 'Venous thrombosis of deep lower/upper extremity veins; major risk of embolization to Pulmonary Embolism.',
    stabilization: 'Anticoagulate (LMWH/DOAC) once confirmed (or empirically if high suspicion & no contraindications); screen actively for PE.',
    commonFindings: [
      { label: 'Unilateral calf/thigh swelling (>3 cm difference), warmth, deep calf tenderness', matchTags: ['cvs:cvs_calf_swell', 'cvs:cvs_calf_tender', 'sym:lp_unilateral_swell'] }
    ],
    redFlags: ['Any dyspnea, pleuritic pain, hypoxia, or tachycardia → evaluate for Pulmonary Embolism simultaneously', 'Phlegmasia cerulea dolens (blue swollen painful pulseless leg) = massive iliofemoral emergency'],
    tests: {
      physical: ['Measure calf circumference 10 cm below tibial tuberosity bilaterally, check distal pulses'],
      ancillary: ['Bedside 2-point/3-point Compression Venous Ultrasound', 'D-dimer (if low Wells score)', 'ECG/CTPA if any cardiopulmonary symptoms']
    }
  },
  {
    id: 'necrotizing_fasciitis',
    name: 'Necrotizing Soft Tissue Infection / Gas Gangrene',
    severity: 'CRITICAL',
    chiefComplaints: ['limb_pain', 'fever', 'rash'],
    crossCutting: true,
    basePrior: 8,
    signals: [
      { tag: 'sym:lp_pain_disprop', weight: 32, label: 'Pain out of proportion', redFlag: true },
      { tag: 'sym:lp_crepitus', weight: 30, label: 'Subcutaneous crepitus', redFlag: true },
      { tag: 'sym:lp_tense', weight: 22, label: 'Tense wooden swelling', redFlag: true },
      { tag: 'sym:fev_wound_pain', weight: 26, label: 'Spreading skin / wound pain' },
      { tag: 'abg:abg_crit_lactate', weight: 18, label: 'Elevated lactate' },
      { tag: 'bp:any_hypo', weight: 16, label: 'Toxic/septic shock' },
      { tag: 'hx:hx_dm', weight: 14, label: 'Diabetes (Fournier/NSTI risk)' },
      { tag: 'temp:any_fever', weight: 10, label: 'Fever' }
    ],
    summary: 'Rapidly progressive fascial necrosis with fulminant septic shock; requires emergent surgical debridement.',
    stabilization: 'Immediate broad-spectrum IV antibiotics (Pip-Tazo/Meropenem + Clindamycin + Vancomycin), aggressive resuscitation, EMERGENT surgical debridement (do not wait for MRI!).',
    commonFindings: [
      { label: 'Severe pain out of proportion to erythema, wooden induration, bullae, crepitus', matchTags: ['sym:lp_pain_disprop', 'sym:lp_crepitus', 'sym:lp_tense'] },
      { label: 'Rapidly advancing border + systemic toxicity / shock', matchTags: ['bp:any_hypo', 'sym:fev_wound_pain'] }
    ],
    redFlags: ['Pain extending beyond visible redness or rapid progression over hours = surgical emergency'],
    tests: {
      physical: ['Mark skin erythema border with pen + time, palpate for subcutaneous crepitus, check perineum in diabetics'],
      ancillary: ['Plain X-ray/CT (subcutaneous gas — NEVER delay surgery)', 'VBG/Lactate, CBC, CRP, Na⁺, Cr (LRINEC score), Blood cultures']
    }
  },
  {
    id: 'septic_arthritis',
    name: 'Septic Arthritis',
    severity: 'URGENT',
    chiefComplaints: ['limb_pain', 'fever'],
    crossCutting: false,
    basePrior: 11,
    signals: [
      { tag: 'sym:lp_single_joint', weight: 36, label: 'Hot swollen single joint', redFlag: true },
      { tag: 'temp:any_fever', weight: 16, label: 'Fever' },
      { tag: 'hx:hx_dm', weight: 8, label: 'Diabetes' },
      { tag: 'hx:hx_immuno', weight: 10, label: 'Immunocompromised' }
    ],
    summary: 'Bacterial joint-space infection; rapid enzymatic cartilage destruction occurs within 24–48 hours without urgent aspiration/washout.',
    stabilization: 'Urgent arthrocentesis BEFORE IV antibiotics (unless septic shock!), broad-spectrum IV antibiotics covering Staph/Strep/Gonococcus, Ortho consult for surgical washout.',
    commonFindings: [
      { label: 'Single hot swollen acutely painful joint with severe pain on minimal passive micromotion', matchTags: ['sym:lp_single_joint', 'temp:any_fever'] }
    ],
    redFlags: ['Do NOT treat a single hot swollen joint empirically as gout without aspirating first!'],
    tests: {
      physical: ['Test passive vs active ROM micromotion, check skin breaks/other joints'],
      ancillary: ['Joint aspiration (Gram stain, culture, WBC >50,000, crystals)', 'CBC, CRP/ESR, Blood cultures, X-ray joint']
    }
  },
  {
    id: 'cellulitis',
    name: 'Cellulitis',
    severity: 'STANDARD',
    chiefComplaints: ['limb_pain', 'fever', 'rash'],
    crossCutting: false,
    basePrior: 14,
    signals: [
      { tag: 'sym:lp_warm_erythema', weight: 28, label: 'Warm spreading redness' },
      { tag: 'temp:any_fever', weight: 12, label: 'Fever' },
      { tag: 'hx:hx_dm', weight: 10, label: 'Diabetes' },
      { tag: 'sym:lp_pain_disprop', weight: -16, label: 'Disproportionate pain warns of necrotizing fasciitis!' },
      { tag: 'sym:lp_crepitus', weight: -25, label: 'Crepitus = Necrotizing Fasciitis!' }
    ],
    summary: 'Acute bacterial dermis/subcutaneous tissue infection; diagnose only after ruling out necrotizing fasciitis and DVT.',
    stabilization: 'Oral/IV beta-lactam antibiotics covering Strep/Staph, limb elevation, glycemic control.',
    commonFindings: [
      { label: 'Warm tender poorly demarcated spreading erythema, edema, mild fever', matchTags: ['sym:lp_warm_erythema', 'temp:any_fever'] }
    ],
    redFlags: ['Pain out of proportion, bullae, crepitus, or hypotension = Necrotizing Fasciitis!', 'Bilateral leg redness is almost NEVER bilateral cellulitis (usually venous stasis)!'],
    tests: {
      physical: ['Outline erythema border with pen + time, check interdigital webspaces (tinea entry), check distal pulses & calf'],
      ancillary: ['CBC, CRP, Blood cultures if febrile/systemic; Venous Doppler if DVT mimic']
    }
  }
];
