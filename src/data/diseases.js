export const DISEASES = [
  // ======================== CARDIOVASCULAR / CHEST ========================
  {
    id: 'acs_stemi',
    name: 'Acute Coronary Syndrome (STEMI / NSTEMI)',
    severity: 'CRITICAL',
    chiefComplaints: ['chest_pain', 'sob', 'syncope', 'palpitations', 'vomiting_diarrhea'],
    crossCutting: true,
    basePrior: 22,
    signals: [
      { tag: 'sym:cp_pressure', weight: 18, label: 'Central crushing pain' },
      { tag: 'sym:cp_radiate_arm_jaw', weight: 16, label: 'Arm / jaw radiation' },
      { tag: 'sym:cp_exertional', weight: 10, label: 'Exertional pain' },
      { tag: 'sym:syn_chest_pain', weight: 14, label: 'Syncope + chest pain' },
      { tag: 'sym:syn_sob', weight: 8, label: 'Syncope + dyspnea' },
      { tag: 'sym:palp_chest_pain', weight: 12, label: 'Palpitations + chest pain' },
      { tag: 'ecg:ecg_ste', weight: 42, label: 'ST Elevation on ECG', redFlag: true },
      { tag: 'ecg:ecg_std_tinv', weight: 28, label: 'ST depression / T-inversion', redFlag: true },
      { tag: 'skin:gen_diaphoresis', weight: 15, label: 'Diaphoresis / clammy' },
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
      { label: 'ST elevation or dynamic ST-T changes', matchTags: ['ecg:ecg_ste', 'ecg:ecg_std_tinv'] },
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
    chiefComplaints: ['chest_pain', 'flank_back_pain', 'syncope', 'neuro_deficit'],
    crossCutting: false,
    basePrior: 10,
    signals: [
      { tag: 'sym:cp_tearing', weight: 26, label: 'Sudden tearing pain', redFlag: true },
      { tag: 'sym:cp_radiate_back', weight: 18, label: 'Radiates to back' },
      { tag: 'sym:fb_tearing_sudden', weight: 28, label: 'Sudden tearing back/flank pain', redFlag: true },
      { tag: 'cvs:cvs_pulse_deficit', weight: 36, label: 'Pulse deficit / BP asymmetry', redFlag: true },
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
      { label: 'Abrupt maximal "ripping/tearing" chest or interscapular pain', matchTags: ['sym:cp_tearing_back', 'sym:fb_tearing_sudden'] },
      { label: 'Pulse deficit or >20 mmHg SBP difference between arms', matchTags: ['cvs:cvs_pulse_deficit'] },
      { label: 'Severe hypertension or shock (if tamponade/rupture)', matchTags: ['bp:sev_hyper', 'bp:any_hypo'] },
      { label: 'New aortic regurgitation murmur or focal stroke signs', matchTags: ['cvs:cvs_murmur', 'cns:cns_hemiparesis'] }
    ],
    redFlags: [
      'Never give thrombolytics/anticoagulants before ruling out dissection in atypical chest/neuro pain',
      'Hypotension + muffled heart sounds = retrograde dissection into pericardium (avoid aggressive pericardiocentesis unless peri-arrest)',
      'Dissection + stroke symptoms (carotid malperfusion)'
    ],
    tests: {
      physical: ['Measure BP in BOTH arms + palpate radial & femoral pulses', 'Auscultate for early diastolic AR murmur', 'Focused neuro exam (stroke / paraparesis)'],
      ancillary: ['STAT CT Aortogram (CT Angiography chest/abdomen)', '12-lead ECG (exclude ACS mimic; RCA ostium can be involved)', 'Bedside TTE/POCUS (aortic root flap, pericardial effusion)', 'Type & crossmatch 4–6 units PRBC']
    }
  },
  {
    id: 'pulmonary_embolism',
    name: 'Pulmonary Embolism (PE)',
    severity: 'CRITICAL',
    chiefComplaints: ['chest_pain', 'sob', 'syncope', 'limb_pain', 'palpitations'],
    crossCutting: true,
    basePrior: 16,
    signals: [
      { tag: 'sym:cp_pleuritic', weight: 18, label: 'Pleuritic chest pain' },
      { tag: 'sym:sob_pleuritic', weight: 18, label: 'SOB + pleuritic pain' },
      { tag: 'sym:sob_acute_sudden', weight: 16, label: 'Sudden dyspnea' },
      { tag: 'sym:syn_sob', weight: 12, label: 'Syncope + SOB' },
      { tags: ['sym:cp_hemoptysis', 'sym:sob_hemoptysis'], weight: 14, label: 'Hemoptysis' },
      { tag: 'sym:lp_sob', weight: 14, label: 'Limb pain + dyspnea' },
      { tag: 'sym:lp_pleuritic', weight: 16, label: 'Limb pain + pleuritic pain' },
      { tag: 'cvs:cvs_calf_dvt', weight: 26, label: 'Unilateral DVT signs', redFlag: true },
      { tag: 'pocus:pocus_dvt', weight: 30, label: 'Non-compressible vein on POCUS', redFlag: true },
      { tag: 'hx:hx_vte_risk', weight: 22, label: 'Recent surgery / immobility' },
      { tag: 'hx:hx_malignancy', weight: 15, label: 'Active malignancy' },
      { tag: 'demo:preg_possible', weight: 10, label: 'Pregnancy / postpartum risk' },
      { tag: 'ecg:ecg_s1q3t3', weight: 22, label: 'S1Q3T3 / RBBB strain' },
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
      { label: 'Unilateral leg swelling / calf tenderness', matchTags: ['cvs:cvs_calf_dvt'] },
      { label: 'Recent surgery, immobilization, malignancy, or pregnancy', matchTags: ['hx:hx_vte_risk', 'hx:hx_malignancy'] }
    ],
    redFlags: [
      'Unexplained syncope + hypoxia/tachycardia = submassive or massive PE until proven otherwise',
      'Hypotension + raised JVP + clear lungs (RV failure)',
      'S1Q3T3 or new anterior T-wave inversions (V1–V4) on ECG'
    ],
    tests: {
      physical: ['Measure bilateral calf circumference & Homan/tenderness check', 'Check JVP & right parasternal heave', 'Calculate Wells / PERC score'],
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
      { label: 'Hypotension, tachycardia, raised JVP, tracheal deviation (Tension)', matchTags: ['resp:resp_trach_emphys', 'bp:any_hypo', 'cvs:cvs_jvp'] }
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
    name: 'Cardiac Tamponade / Pericardial Effusion',
    severity: 'CRITICAL',
    chiefComplaints: ['chest_pain', 'sob', 'syncope', 'trauma'],
    crossCutting: false,
    basePrior: 8,
    signals: [
      { tag: 'pocus:pocus_pericardial', weight: 40, label: 'Pericardial effusion on POCUS', redFlag: true },
      { tag: 'cvs:cvs_muffled', weight: 26, label: 'Muffled heart sounds', redFlag: true },
      { tag: 'cvs:cvs_jvp', weight: 22, label: 'Raised JVP' },
      { tag: 'bp:any_hypo', weight: 18, label: 'Hypotension (Beck triad)' },
      { tag: 'ecg:ecg_low_volt', weight: 22, label: 'Low voltage / electrical alternans' },
      { tag: 'sym:tr_chest_impact', weight: 16, label: 'Penetrating/blunt chest trauma' },
      { tag: 'sym:cp_positional', weight: 12, label: 'Pain better leaning forward' },
      { tag: 'hx:hx_malignancy', weight: 10, label: 'Malignancy (effusion risk)' },
      { tag: 'hx:hx_ckd', weight: 10, label: 'Uremia / CKD pericarditis' }
    ],
    summary: 'Fluid or blood compressing cardiac chambers inside the pericardial sac, restricting ventricular filling and causing obstructive shock.',
    stabilization: 'Gentle IV fluid bolus to maintain preload, avoid diuretics/vasodilators; urgent ultrasound-guided pericardiocentesis (or surgical window in trauma).',
    commonFindings: [
      { label: 'Beck triad: hypotension, raised JVP, muffled heart sounds', matchTags: ['bp:any_hypo', 'cvs:cvs_jvp', 'cvs:cvs_muffled'] },
      { label: 'Pulsus paradoxus (>10 mmHg inspiratory SBP drop)', matchTags: ['bp:any_hypo'] },
      { label: 'Low-voltage QRS or electrical alternans on ECG', matchTags: ['ecg:ecg_low_volt'] }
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
    id: 'gerd_esophagitis',
    name: 'GERD / Esophageal Spasm / Gastritis',
    severity: 'STANDARD',
    chiefComplaints: ['chest_pain', 'vomiting_diarrhea'],
    crossCutting: false,
    basePrior: 12,
    signals: [
      { tag: 'sym:cp_post_meal', weight: 24, label: 'Burning / post-meal pain' },
      { tag: 'bp:normal', weight: 6, label: 'Stable vitals' },
      { tag: 'ecg:ecg_ste', weight: -25, label: 'ST elevation argues against GERD' },
      { tag: 'bp:any_hypo', weight: -20, label: 'Hypotension argues against benign GERD' }
    ],
    summary: 'Gastroesophageal reflux or spasm mimicking cardiac chest pain; strictly a diagnosis of exclusion after ACS and aortic/PE emergencies are ruled out.',
    stabilization: 'Oral antacid/PPI trial ONLY after ECG & troponin/risk assessment exclude cardiac ischemia.',
    commonFindings: [
      { label: 'Burning retrosternal pain after meals or lying flat', matchTags: ['sym:cp_post_meal'] },
      { label: 'Epigastric tenderness without peritonism or vital instability', matchTags: ['grid:epigastric'] }
    ],
    redFlags: ['Response to GI cocktail NEVER rules out ACS!', 'Forceful retching + severe pain + subcut emphysema = esophageal rupture'],
    tests: {
      physical: ['Confirm normal cardiac/pulmonary exam & stable vitals'],
      ancillary: ['12-lead ECG (mandatory in adult chest pain)', 'Troponin if any cardiac risk factors']
    }
  },
  {
    id: 'msk_chest_pain',
    name: 'Musculoskeletal / Costochondritis',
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

  // ======================== RESPIRATORY / AIRWAY ========================
  {
    id: 'ad_heart_failure',
    name: 'Acute Decompensated Heart Failure / Pulmonary Edema',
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
    name: 'Community / Severe Pneumonia',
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
      { label: 'Focal crackles, dullness to percussion, bronchial breath sounds', matchTags: ['resp:resp_creps', 'resp:resp_bronchial'] }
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
      { tag: 'hx:hx_asthma', weight: 10, label: 'Asthma / overlap history' },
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
    name: 'Acute Severe / Life-Threatening Asthma',
    severity: 'CRITICAL',
    chiefComplaints: ['sob'],
    crossCutting: false,
    basePrior: 16,
    signals: [
      { tag: 'hx:hx_asthma', weight: 28, label: 'Known Asthma' },
      { tag: 'hx:hx_copd', weight: 10, label: 'Airways disease history' },
      { tag: 'sym:sob_wheeze_hx', weight: 22, label: 'Wheeze / chest tightness' },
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
    name: 'Anaphylaxis / Acute Airway Angioedema',
    severity: 'CRITICAL',
    chiefComplaints: ['rash_anaphylaxis', 'sob', 'syncope'],
    crossCutting: true,
    basePrior: 18,
    signals: [
      { tags: ['sym:ra_rapid_allergen', 'sym:sob_allergen'], weight: 28, label: 'Rapid onset post-allergen', redFlag: true },
      { tag: 'skin:gen_stridor', weight: 32, label: 'Stridor / airway threat', redFlag: true },
      { tag: 'po:po_angioedema', weight: 30, label: 'Tongue / lip / uvular swelling', redFlag: true },
      { tag: 'skin:gen_angioedema', weight: 26, label: 'Angioedema', redFlag: true },
      { tag: 'skin:gen_urticaria', weight: 22, label: 'Urticaria' },
      { tag: 'sym:ra_hives', weight: 20, label: 'Generalized hives' },
      { tag: 'sym:ra_wheeze', weight: 16, label: 'Wheeze' },
      { tag: 'sym:ra_throat_tight', weight: 24, label: 'Throat tight / hoarse voice', redFlag: true },
      { tag: 'sym:sob_throat_tight', weight: 22, label: 'Throat tightness' },
      { tag: 'bp:any_hypo', weight: 18, label: 'Distributive shock' },
      { tag: 'resp:resp_wheeze', weight: 14, label: 'Bronchospasm' }
    ],
    summary: 'Rapid systemic IgE/mast-cell reaction causing airway edema, bronchospasm, and distributive shock.',
    stabilization: 'IM Epinephrine 0.5 mg (1:1000) anterolateral thigh IMMEDIATELY (repeat q5–15 min); supine with legs up, high-flow O₂, IV crystalloid bolus; prepare early airway if stridor.',
    commonFindings: [
      { label: 'Acute urticaria/angioedema + respiratory compromise or hypotension', matchTags: ['skin:gen_urticaria', 'bp:any_hypo'] },
      { label: 'Stridor, hoarseness, tongue/uvular swelling', matchTags: ['skin:gen_stridor', 'po:po_angioedema'] }
    ],
    redFlags: ['Up to 10–20% lack skin hives initially!', 'Stridor or rapid tongue swelling = early intubation before complete airway closure', 'Biphasic reaction recurrence after 4–8 hours'],
    tests: {
      physical: ['Inspect oropharynx/uvula, listen for stridor over neck, check lungs & BP'],
      ancillary: ['Clinical diagnosis — NEVER delay IM Epinephrine for labs', 'Serum Tryptase if diagnosis uncertain after stabilization']
    }
  },

  // ======================== ABDOMINAL / GI / OB-GYN ========================
  {
    id: 'ectopic_pregnancy',
    name: 'Ruptured / Unruptured Ectopic Pregnancy',
    severity: 'CRITICAL',
    chiefComplaints: ['abd_pain', 'syncope', 'flank_back_pain'],
    crossCutting: true,
    requiresFemale: true,
    basePrior: 14,
    signals: [
      { tag: 'demo:preg_possible', weight: 24, label: 'Chance of pregnancy / Pregnant', redFlag: true },
      { tag: 'sym:abd_missed_menses', weight: 22, label: 'Amenorrhea / missed menses' },
      { tag: 'pv:pv_bleeding', weight: 18, label: 'PV bleeding' },
      { tag: 'sym:syn_bleed', weight: 16, label: 'Heavy PV/PR bleeding' },
      { tags: ['pv:pv_cmt', 'pv:pv_adnexal'], weight: 26, label: 'Cervical motion / adnexal tenderness', redFlag: true },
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
    id: 'ruptured_aaa',
    name: 'Ruptured / Symptomatic Abdominal Aortic Aneurysm (AAA)',
    severity: 'CRITICAL',
    chiefComplaints: ['abd_pain', 'flank_back_pain', 'syncope'],
    crossCutting: true,
    basePrior: 10,
    signals: [
      { tag: 'pocus:pocus_aaa', weight: 40, label: 'Dilated aorta >3 cm on POCUS', redFlag: true },
      { tag: 'demo:elderly', weight: 18, label: 'Age ≥ 65' },
      { tag: 'demo:male', weight: 8, label: 'Male risk' },
      { tag: 'bp:any_hypo', weight: 18, label: 'Hypotension' },
      { tag: 'sym:abd_sudden_severe', weight: 16, label: 'Sudden catastrophic onset' },
      { tag: 'sym:abd_radiate_back', weight: 16, label: 'Radiates to back / flank' },
      { tag: 'sym:fb_tearing_sudden', weight: 18, label: 'Severe tearing flank/back pain' },
      { tag: 'abd:abd_mass', weight: 18, label: 'Pulsatile abdominal mass' },
      { tags: ['grid:umbilical', 'grid:epigastric'], weight: 12, label: 'Central / epigastric localization' },
      { tag: 'hx:hx_htn', weight: 10, label: 'HTN / atherosclerosis' }
    ],
    summary: 'Acute aneurysmal rupture into retroperitoneum or peritoneum; classically mimics renal colic or syncope in older adults.',
    stabilization: '2 large-bore IVs, permissive hypotension (SBP 70–90 if awake), massive transfusion protocol, immediate vascular surgery activation.',
    commonFindings: [
      { label: 'Sudden abdominal/flank/back pain + hypotension/syncope in age >60', matchTags: ['demo:elderly', 'bp:any_hypo', 'sym:abd_radiate_back'] },
      { label: 'Pulsatile periumbilical mass + decreased femoral pulses', matchTags: ['abd:abd_mass'] },
      { label: 'Aortic diameter >3 cm on bedside ultrasound', matchTags: ['pocus:pocus_aaa'] }
    ],
    redFlags: ['FIRST-TIME "renal colic" in a patient >60 years old = AAA until proven otherwise!', 'Transient syncope followed by apparent recovery'],
    tests: {
      physical: ['Palpate central abdomen gently for pulsatile mass + check bilateral femoral pulses'],
      ancillary: ['STAT Bedside Aorta POCUS + FAST', 'CT Angiogram Abdomen/Pelvis (ONLY if stable!)', 'Type & crossmatch 6 units PRBC']
    }
  },
  {
    id: 'mesenteric_ischemia',
    name: 'Acute Mesenteric Ischemia',
    severity: 'CRITICAL',
    chiefComplaints: ['abd_pain', 'vomiting_diarrhea'],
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
    id: 'cholecystitis_cholangitis',
    name: 'Acute Cholecystitis / Ascending Cholangitis',
    severity: 'URGENT',
    chiefComplaints: ['abd_pain', 'fever', 'vomiting_diarrhea'],
    crossCutting: false,
    basePrior: 14,
    signals: [
      { tag: 'abd:abd_murphy', weight: 30, label: "Murphy's sign (+)", redFlag: true },
      { tag: 'grid:rhc', weight: 24, label: 'RHC localization' },
      { tag: 'pocus:pocus_gallbladder', weight: 28, label: 'Gallstones / wall thickening on POCUS' },
      { tag: 'sym:abd_post_fatty', weight: 16, label: 'Post-fatty meal pain' },
      { tag: 'sym:fev_ruq_pain', weight: 16, label: 'RUQ pain' },
      { tag: 'sym:fev_jaundice', weight: 18, label: 'Jaundice / dark urine' },
      { tag: 'sym:abd_anorexia', weight: 8, label: 'Anorexia / nausea' },
      { tag: 'pic:pic_icterus', weight: 18, label: 'Icterus (cholangitis concern)' },
      { tag: 'temp:any_fever', weight: 12, label: 'Fever' }
    ],
    summary: 'Gallbladder inflammation from cystic duct obstruction; if accompanied by jaundice + high fever/confusion/shock (Reynolds pentad), treat as septic ascending cholangitis.',
    stabilization: 'NPO, IV fluids, analgesia, IV antibiotics (especially if febrile or cholangitis), urgent surgical/GI biliary decompression if cholangitis.',
    commonFindings: [
      { label: 'RUQ / epigastric pain after fatty meals + Murphy sign', matchTags: ['grid:rhc', 'sym:abd_post_fatty', 'abd:abd_murphy'] },
      { label: 'Fever + jaundice + RUQ pain = Charcot triad (Cholangitis)', matchTags: ['temp:any_fever', 'pic:pic_icterus', 'grid:rhc'] }
    ],
    redFlags: ['Charcot triad + hypotension/confusion (Reynolds pentad) = life-threatening biliary sepsis needing urgent ERCP'],
    tests: {
      physical: ["Check Murphy's sign, scleral icterus, and RHC guarding"],
      ancillary: ['Bedside RUQ Ultrasound (stones, wall >3 mm, pericholecystic fluid, CBD diameter)', 'LFTs, Lipase, CBC, Blood cultures if febrile']
    }
  },
  {
    id: 'pancreatitis',
    name: 'Acute Pancreatitis',
    severity: 'URGENT',
    chiefComplaints: ['abd_pain', 'vomiting_diarrhea'],
    crossCutting: false,
    basePrior: 14,
    signals: [
      { tag: 'grid:epigastric', weight: 22, label: 'Epigastric localization' },
      { tags: ['sym:abd_radiate_back', 'sym:vd_epigastric_back'], weight: 24, label: 'Epigastric pain radiating to back' },
      { tag: 'hx:hx_etoh', weight: 18, label: 'Alcohol use' },
      { tag: 'sym:abd_vomit', weight: 10, label: 'Persistent vomiting' },
      { tag: 'sym:abd_anorexia', weight: 8, label: 'Anorexia / nausea' },
      { tag: 'pocus:pocus_gallbladder', weight: 14, label: 'Gallstones on POCUS' },
      { tag: 'abd:abd_tenderness', weight: 10, label: 'Epigastric tenderness' },
      { tag: 'hr:any_tachy', weight: 8, label: 'Third-spacing tachycardia' }
    ],
    summary: 'Acute pancreatic inflammation (most commonly gallstones or alcohol) causing severe third-spacing and systemic inflammatory response.',
    stabilization: 'Goal-directed Ringers Lactate resuscitation, IV opioids/antiemetics, NPO briefly then early enteral nutrition once tolerated.',
    commonFindings: [
      { label: 'Severe epigastric pain boring straight through to back + persistent vomiting', matchTags: ['grid:epigastric', 'sym:abd_radiate_back'] },
      { label: 'Gallstone or alcohol history, tachycardia, mild fever', matchTags: ['hx:hx_etoh_toxin', 'hr:any_tachy'] }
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
    chiefComplaints: ['abd_pain', 'vomiting_diarrhea'],
    crossCutting: false,
    basePrior: 14,
    signals: [
      { tags: ['sym:abd_obstipation', 'sym:vd_obstipation'], weight: 26, label: 'Unable to pass flatus / stool', redFlag: true },
      { tags: ['sym:abd_vomit', 'sym:vd_bilious_vomit'], weight: 22, label: 'Bilious / persistent vomiting', redFlag: true },
      { tag: 'abd:abd_hernia', weight: 28, label: 'Irreducible / tender hernia', redFlag: true },
      { tag: 'abd:abd_distension', weight: 20, label: 'Abdominal distension' },
      { tag: 'abd:abd_bs_hyper', weight: 16, label: 'High-pitched / hyperactive bowel sounds' },
      { tag: 'abd:abd_bs_absent', weight: 14, label: 'Absent sounds (late/strangulated)' },
      { tag: 'hx:hx_vte_risk', weight: 8, label: 'Prior surgical adhesions risk' },
      { tag: 'hx:hx_malignancy', weight: 10, label: 'Malignancy (LBO risk)' }
    ],
    summary: 'Mechanical blockage of small or large bowel (adhesions, hernia, volvulus, tumor) risking strangulation and perforation.',
    stabilization: 'NPO, IV fluid resuscitation + electrolyte correction, NG tube decompression, urgent surgery consult (especially if strangulated/hernia).',
    commonFindings: [
      { label: 'Colicky pain, bilious/feculent vomiting, obstipation, abdominal distension', matchTags: ['sym:abd_bilious_vomit', 'abd:abd_distension'] },
      { label: 'Previous abdominal scars or incarcerated inguinal/femoral hernia', matchTags: ['abd:abd_hernia'] }
    ],
    redFlags: ['Fever, tachycardia, constant pain, peritonism, or high lactate = strangulation / closed-loop obstruction!'],
    tests: {
      physical: ['Inspect ALL surgical scars & hernial orifices (inguinal/femoral/umbilical) + PR exam'],
      ancillary: ['CT Abdomen/Pelvis with contrast (or erect/supine abdominal X-ray)', 'VBG + Lactate + Electrolytes (K⁺/Cl⁻) + RFT']
    }
  },
  {
    id: 'renal_colic',
    name: 'Renal / Ureteric Colic',
    severity: 'STANDARD',
    chiefComplaints: ['flank_back_pain', 'abd_pain'],
    crossCutting: false,
    basePrior: 15,
    signals: [
      { tags: ['sym:fb_colicky_groin', 'sym:abd_colicky_groin'], weight: 26, label: 'Loin-to-groin colicky pain' },
      { tag: 'sym:fb_hematuria', weight: 18, label: 'Hematuria' },
      { tag: 'abd:abd_renal_punch', weight: 20, label: 'CVA / renal punch tenderness' },
      { tag: 'pocus:pocus_hydro', weight: 24, label: 'Hydronephrosis on POCUS' },
      { tags: ['grid:right_lumbar', 'grid:left_lumbar'], weight: 14, label: 'Lumbar / flank localization' },
      { tag: 'temp:any_fever', weight: -12, label: 'Fever shifts concern to infected stone/pyelonephritis' },
      { tag: 'bp:any_hypo', weight: -15, label: 'Hypotension argues for AAA or urosepsis' }
    ],
    summary: 'Acute ureteric obstruction by calculus causing severe undulating flank-to-groin pain.',
    stabilization: 'IV Ketorolac / Diclofenac + antiemetic; if febrile + hydronephrosis, treat immediately as OBSTRUCTED INFECTED STONE (emergency urology drainage!).',
    commonFindings: [
      { label: 'Restless writhing patient with waves of severe flank-to-groin pain', matchTags: ['sym:fb_colicky_groin'] },
      { label: 'CVA tenderness, microscopic/gross hematuria', matchTags: ['abd:abd_renal_punch', 'sym:fb_hematuria'] }
    ],
    redFlags: ['Fever + obstructing stone = septic obstructive uropathy (urologic emergency!)', 'Age >60 with first-time "renal colic" = rule out Ruptured AAA!'],
    tests: {
      physical: ['Test CVA tenderness, palpate abdomen to rule out pulsatile AAA / peritonism'],
      ancillary: ['Urinalysis + Urine β-hCG', 'Bedside Renal POCUS (hydronephrosis + check aorta!)', 'Non-contrast CT KUB if atypical/first episode, RFT']
    }
  },
  {
    id: 'acute_gastroenteritis',
    name: 'Acute Gastroenteritis / Infectious Colitis',
    severity: 'STANDARD',
    chiefComplaints: ['vomiting_diarrhea', 'abd_pain', 'fever'],
    crossCutting: false,
    basePrior: 13,
    signals: [
      { tags: ['sym:vd_watery', 'sym:abd_watery_diarrhea', 'sym:fev_diarrhea'], weight: 22, label: 'Watery diarrhea' },
      { tags: ['sym:vd_bloody_stool', 'sym:abd_bloody_diarrhea'], weight: 18, label: 'Bloody / mucoid diarrhea' },
      { tag: 'sym:fev_abd_cramps', weight: 12, label: 'Abdominal cramps' },
      { tag: 'skin:gen_dehydrated', weight: 10, label: 'Dehydration' },
      { tag: 'abd:abd_bs_hyper', weight: 10, label: 'Hyperactive bowel sounds' },
      { tag: 'abd:abd_peritonism', weight: -20, label: 'Peritonism argues against simple AGE' }
    ],
    summary: 'Acute viral or bacterial GI infection causing vomiting and diarrhea; assess volume status and rule out surgical/metabolic mimics.',
    stabilization: 'Oral or IV Ringers Lactate rehydration, antiemetic, electrolyte replacement; avoid antimotility agents in bloody/febrile diarrhea.',
    commonFindings: [
      { label: 'Watery/bloody diarrhea, crampy generalized pain, hyperactive bowel sounds', matchTags: ['sym:abd_loose_stools', 'abd:abd_bs_hyper'] },
      { label: 'Signs of dehydration (dry mucosa, tachycardia)', matchTags: ['skin:gen_dehydrated'] }
    ],
    redFlags: ['Elderly vomiting + epigastric discomfort = check ECG for Inferior MI', 'High anion gap metabolic acidosis = check HGT/ketones for DKA'],
    tests: {
      physical: ['Confirm soft non-peritonitic abdomen & assess dehydration'],
      ancillary: ['HGT (exclude DKA)', 'Electrolytes + RFT if dehydrated/elderly', 'ECG if epigastric/age >50']
    }
  },
  {
    id: 'pid_ovarian_torsion',
    name: 'Ovarian Torsion / Pelvic Inflammatory Disease (PID)',
    severity: 'URGENT',
    chiefComplaints: ['abd_pain'],
    crossCutting: false,
    requiresFemale: true,
    basePrior: 10,
    signals: [
      { tags: ['pv:pv_cmt', 'pv:pv_adnexal'], weight: 26, label: 'Cervical motion / adnexal tenderness', redFlag: true },
      { tag: 'pv:pv_discharge', weight: 18, label: 'Purulent vaginal discharge' },
      { tags: ['grid:rif', 'grid:lif', 'grid:hypogastric'], weight: 18, label: 'Lower quadrant / pelvic pain' },
      { tag: 'sym:abd_sudden_severe', weight: 14, label: 'Sudden unilateral pain (torsion)' },
      { tag: 'temp:any_fever', weight: 12, label: 'Fever (PID / TOA)' }
    ],
    summary: 'Adnexal torsion (surgical emergency to save ovary) or ascending pelvic infection (PID/tubo-ovarian abscess).',
    stabilization: 'Urine β-hCG first to rule out ectopic; urgent pelvic Doppler US + OB/GYN if torsion suspected; empiric PID antibiotics if febrile/cervicitis.',
    commonFindings: [
      { label: 'Acute unilateral lower abdominal pain + nausea/vomiting (torsion)', matchTags: ['sym:abd_sudden_severe', 'grid:rif', 'grid:lif'] },
      { label: 'Bilateral lower pain + fever + cervical motion tenderness + discharge (PID)', matchTags: ['pv:pv_cmt', 'pv:pv_discharge', 'temp:any_fever'] }
    ],
    redFlags: ['Intermittent pain waves with ovarian cyst = torsion until Doppler/laparoscopy excludes it'],
    tests: {
      physical: ['Abdominal + gentle bimanual/speculum pelvic exam'],
      ancillary: ['STAT β-hCG (exclude ectopic first)', 'Pelvic Ultrasound with Color Doppler', 'CBC, CRP, NAAT/swabs']
    }
  },

  // ======================== GI BLEED ========================
  {
    id: 'ugib_pud_variceal',
    name: 'Upper GI Bleed (PUD / Esophageal Varices)',
    severity: 'CRITICAL',
    chiefComplaints: ['gi_bleed', 'syncope'],
    crossCutting: true,
    basePrior: 18,
    signals: [
      { tags: ['sym:gib_hematemesis', 'sym:gib_coffee_ground', 'po:po_hematemesis'], weight: 32, label: 'Hematemesis / coffee-ground', redFlag: true },
      { tags: ['sym:gib_melena', 'sym:syn_melena', 'pr:pr_melena'], weight: 26, label: 'Melena', redFlag: true },
      { tag: 'sym:syn_bleed', weight: 18, label: 'Syncope + GI bleed' },
      { tag: 'sym:gib_dizzy', weight: 14, label: 'Dizziness / orthostasis' },
      { tag: 'hx:hx_cld', weight: 22, label: 'Cirrhosis / varices risk', redFlag: true },
      { tag: 'sym:gib_cirrhosis', weight: 22, label: 'Known varices / liver disease' },
      { tag: 'sym:gib_nsaid', weight: 14, label: 'NSAID / steroid exposure' },
      { tag: 'hx:hx_anticoag', weight: 14, label: 'Anticoagulant use' },
      { tag: 'pic:pic_pallor', weight: 14, label: 'Pallor' },
      { tag: 'abg:abg_low_hb', weight: 20, label: 'Severe anemia (Hb < 8)' },
      { tag: 'bp:any_hypo', weight: 16, label: 'Hemorrhagic shock' },
      { tag: 'phys:shock_index_high', weight: 14, label: 'Elevated Shock Index' }
    ],
    summary: 'Bleeding proximal to ligament of Treitz (peptic ulcer, varices, Mallory-Weiss); variceal hemorrhage carries high mortality.',
    stabilization: '2 large-bore IVs, crystalloid + restrictive PRBC transfusion (target Hb >7, or higher if active shock), IV PPI; if CLD/varices: IV Octreotide + Ceftriaxone + urgent GI endoscopy (<12h).',
    commonFindings: [
      { label: 'Hematemesis, coffee-ground emesis, or black tarry melena', matchTags: ['po:po_hematemesis', 'pr:pr_melena'] },
      { label: 'Stigmata of chronic liver disease (icterus, ascites, spider nevi)', matchTags: ['hx:hx_cld', 'pic:pic_icterus'] },
      { label: 'Tachycardia / orthostasis / shock index ≥1.0', matchTags: ['phys:shock_index_high', 'bp:any_hypo'] }
    ],
    redFlags: ['Massive hematemesis with declining GCS = protect airway early before endoscopy', 'Anticoagulant reversal (PCC / Vitamin K / idarucizumab) if unstable'],
    tests: {
      physical: ['PR exam for melena, check orthostatic vitals & CLD stigmata, assess airway'],
      ancillary: ['Type & crossmatch PRBC', 'CBC, Coagulation (INR/PT), LFT, RFT/BUN (elevated BUN:Cr ratio)', 'VBG + Lactate + Hb', 'Urgent Upper GI Endoscopy']
    }
  },
  {
    id: 'lgib',
    name: 'Lower GI Bleed (Diverticular / Colitis / Anorectal)',
    severity: 'URGENT',
    chiefComplaints: ['gi_bleed'],
    crossCutting: false,
    basePrior: 14,
    signals: [
      { tags: ['sym:gib_bright_pr', 'pr:pr_fresh_bleed'], weight: 28, label: 'Bright red PR bleed' },
      { tag: 'sym:gib_painless_mass', weight: 14, label: 'Painless outlet bleeding' },
      { tag: 'hx:hx_anticoag', weight: 14, label: 'Anticoagulant use' },
      { tag: 'demo:elderly', weight: 10, label: 'Elderly (diverticular/angiodysplasia)' },
      { tag: 'bp:any_hypo', weight: 14, label: 'Hemodynamic instability' },
      { tag: 'abg:abg_low_hb', weight: 14, label: 'Low Hb' },
      { tag: 'sym:gib_dizzy', weight: 12, label: 'Dizziness / orthostasis' }
    ],
    summary: 'Colonic or anorectal bleeding; note that brisk upper GI bleeding can also present with bright red blood per rectum.',
    stabilization: 'IV access, fluid resuscitation, crossmatch, reverse coagulopathy if unstable; remember 10–15% of massive hematochezia originates from an Upper GI source!',
    commonFindings: [
      { label: 'Hematochezia / clots per rectum confirmed on PR exam', matchTags: ['pr:pr_fresh_bleed'] },
      { label: 'Painless large-volume bleed in older adult (diverticular)', matchTags: ['demo:elderly'] }
    ],
    redFlags: ['Shock + bright red PR bleed = exclude brisk UGIB early', 'Abdominal pain + bloody diarrhea in vascular patient = ischemic colitis'],
    tests: {
      physical: ['Digital rectal exam + anoscopy, abdominal exam for tenderness'],
      ancillary: ['CBC, Type & crossmatch, INR, BUN/Cr, VBG', 'CT Angiogram if active unstable bleed; colonoscopy once stabilized']
    }
  },

  // ======================== METABOLIC / ENDOCRINE / TOX ========================
  {
    id: 'hypoglycemia',
    name: 'Severe Hypoglycemia',
    severity: 'CRITICAL',
    chiefComplaints: ['ams', 'neuro_deficit', 'syncope', 'palpitations'],
    crossCutting: true,
    basePrior: 16,
    signals: [
      { tag: 'hgt:sev_hypo', weight: 48, label: 'HGT < 40 mg/dL', redFlag: true },
      { tag: 'hgt:hypo', weight: 36, label: 'HGT < 70 mg/dL', redFlag: true },
      { tag: 'hx:hx_dm', weight: 18, label: 'Diabetes (insulin/sulfonylurea)' },
      { tag: 'skin:gen_diaphoresis', weight: 16, label: 'Diaphoresis / adrenergic signs' },
      { tag: 'gcs:altered', weight: 12, label: 'Altered sensorium' },
      { tag: 'cns:cns_hemiparesis', weight: 10, label: 'Focal deficit (stroke mimic)' },
      { tag: 'cns:cns_seizure', weight: 10, label: 'Hypoglycemic seizure' },
      { tag: 'hx:hx_etoh', weight: 10, label: 'Alcohol / poor intake' },
      { tag: 'hgt:crit_high', weight: -40, label: 'High HGT excludes hypoglycemia' }
    ],
    summary: 'Critical neuroglycopenia causing coma, seizures, or focal stroke mimics; rapidly fatal or causes permanent brain injury if missed.',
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
    id: 'dka_hhs',
    name: 'Diabetic Ketoacidosis (DKA) / HHS',
    severity: 'CRITICAL',
    chiefComplaints: ['ams', 'vomiting_diarrhea', 'abd_pain', 'sob', 'fever'],
    crossCutting: true,
    basePrior: 14,
    signals: [
      { tag: 'hgt:crit_high', weight: 32, label: 'HGT > 250 mg/dL', redFlag: true },
      { tag: 'abg:hagma', weight: 28, label: 'High Anion Gap Metabolic Acidosis', redFlag: true },
      { tag: 'abg:abg_met_acidosis', weight: 20, label: 'Metabolic acidosis' },
      { tags: ['sym:sob_polyuria', 'sym:ams_polyuria', 'sym:vd_polyuria_thirst'], weight: 20, label: 'Polyuria / polydipsia' },
      { tag: 'hx:hx_dm', weight: 18, label: 'Diabetes Mellitus' },
      { tag: 'skin:gen_dehydrated', weight: 14, label: 'Marked dehydration' },
      { tag: 'rr:any_tachy', weight: 12, label: 'Kussmaul deep rapid breathing' },
      { tag: 'abg:abg_hyper_k', weight: 10, label: 'Initial pseudo/hyperkalemia' }
    ],
    summary: 'Life-threatening hyperglycemic crisis with severe volume depletion, electrolyte shifts, and high anion gap ketoacidosis (DKA) or hyperosmolarity (HHS).',
    stabilization: 'Aggressive NS resuscitation (1–1.5 L in 1st hr), CHECK K⁺ BEFORE insulin (hold insulin if K⁺ <3.3, replete K⁺ first!), IV regular insulin infusion + hunt underlying trigger (sepsis/MI).',
    commonFindings: [
      { label: 'Hyperglycemia (HGT >250 mg/dL) + HAGMA + Kussmaul tachypnea', matchTags: ['hgt:crit_high', 'abg:hagma', 'rr:any_tachy'] },
      { label: 'Nausea, vomiting, abdominal pain, severe dehydration', matchTags: ['skin:gen_dehydrated'] }
    ],
    redFlags: ['Giving insulin when K⁺ <3.3 causes fatal hypokalemic arrest', 'Euglycemic DKA (HGT <250) in SGLT2 inhibitor users / pregnancy!', 'Underlying silent MI or sepsis triggering DKA'],
    tests: {
      physical: ['Volume assessment, Kussmaul respirations, search for occult infection (foot/urine/lung)'],
      ancillary: ['VBG/ABG (pH, HCO₃⁻, Anion Gap, K⁺)', 'Blood/Urine Ketones', 'Electrolytes, RFT, Serum Osmolality, ECG, Troponin/Cultures']
    }
  },
  {
    id: 'hyperkalemia',
    name: 'Severe Hyperkalemia (Arrhythmic Emergency)',
    severity: 'CRITICAL',
    chiefComplaints: ['palpitations', 'ams', 'syncope', 'vomiting_diarrhea'],
    crossCutting: true,
    basePrior: 10,
    signals: [
      { tag: 'abg:abg_hyper_k', weight: 40, label: 'K⁺ ≥ 5.5 mmol/L', redFlag: true },
      { tags: ['ecg:ecg_peaked_t', 'ecg:ecg_wide_qrs'], weight: 36, label: 'Peaked T waves / wide QRS', redFlag: true },
      { tag: 'hx:hx_ckd', weight: 22, label: 'CKD / Dialysis patient' },
      { tags: ['sym:ams_missed_dialysis', 'sym:ams_oliguria', 'sym:palp_missed_dialysis', 'sym:palp_oliguria', 'sym:vd_oliguria'], weight: 24, label: 'Missed dialysis / oliguria' },
      { tag: 'hr:any_brady', weight: 14, label: 'Bradycardia / conduction block' },
      { tag: 'rhythm:av_block', weight: 14, label: 'AV block' }
    ],
    summary: 'Life-threatening potassium elevation causing fatal ventricular fibrillation or sine-wave asystole.',
    stabilization: 'If ECG changes or K⁺ ≥6.5: IV Calcium Gluconate 10% (10 mL over 2–5 min) FIRST to stabilize myocardium; then Insulin (10 U) + 25 g Dextrose, nebulized Salbutamol, loop diuretic/emergent dialysis.',
    commonFindings: [
      { label: 'Peaked T waves, flattened P, wide QRS, or bizarre bradycardia', matchTags: ['ecg:ecg_peaked_t', 'hr:any_brady'] },
      { label: 'Missed hemodialysis, AKI/oliguria, generalized weakness', matchTags: ['hx:hx_ckd', 'sym:ams_missed_dialysis'] }
    ],
    redFlags: ['ECG can progress from peaked T → sine wave → VF within minutes', 'Normal ECG does NOT exclude dangerous hyperkalemia'],
    tests: {
      physical: ['Check fistula/dialysis access, bladder distension (post-renal AKI), muscle weakness'],
      ancillary: ['STAT 12-lead ECG + continuous monitor', 'VBG K⁺ (instant) + formal BMP/RFT']
    }
  },
  {
    id: 'hyponatremia_metabolic',
    name: 'Severe Hyponatremia / Uremic or Hepatic Encephalopathy',
    severity: 'URGENT',
    chiefComplaints: ['ams', 'vomiting_diarrhea'],
    crossCutting: true,
    basePrior: 12,
    signals: [
      { tag: 'abg:abg_hypo_na', weight: 34, label: 'Na⁺ < 130 mmol/L', redFlag: true },
      { tag: 'hx:hx_cld', weight: 20, label: 'Cirrhosis (hepatic enceph)' },
      { tag: 'hx:hx_ckd', weight: 16, label: 'CKD / uremia' },
      { tag: 'pic:pic_icterus', weight: 14, label: 'Icterus' },
      { tag: 'cns:cns_seizure', weight: 14, label: 'Hyponatremic seizure' },
      { tag: 'gcs:altered', weight: 12, label: 'Altered mental status' },
      { tag: 'sym:ams_gradual', weight: 14, label: 'Gradual / progressive AMS' }
    ],
    summary: 'Metabolic encephalopathies (severe hyponatremia, hepatic encephalopathy, or uremia) causing confusion, asterixis, seizures, or cerebral edema.',
    stabilization: 'If seizing or coma with Na⁺ <120: 3% hypertonic saline 100 mL bolus (cap correction ≤6–8 mEq/24h to prevent ODS); if hepatic encephalopathy: lactulose + rifaximin + rule out SBP/GI bleed.',
    commonFindings: [
      { label: 'Confusion, asterixis/flapping tremor, lethargy, or seizures', matchTags: ['gcs:altered', 'cns:cns_seizure'] },
      { label: 'Stigmata of cirrhosis/jaundice or oliguric CKD', matchTags: ['hx:hx_cld', 'pic:pic_icterus', 'hx:hx_ckd'] }
    ],
    redFlags: ['Over-rapid Na⁺ correction causes Osmotic Demyelination Syndrome', 'Always exclude structural bleed/stroke & sepsis in confused cirrhotic patients'],
    tests: {
      physical: ['Test asterixis, assess volume status, check abdomen for ascites (SBP)'],
      ancillary: ['Electrolytes (Na⁺, K⁺), RFT, LFT, Ammonia (if hepatic), Serum/Urine Osmolality', 'Diagnostic ascitic tap if ascites + fever/AMS']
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
      { tags: ['hx:hx_toxin', 'hx:hx_etoh'], weight: 18, label: 'Drug / toxin / alcohol exposure' },
      { tag: 'ecg:ecg_wide_qrs', weight: 14, label: 'Wide QRS (co-ingestant TCA/tox)' },
      { tag: 'gcs:severe', weight: 18, label: 'GCS ≤ 8' },
      { tag: 'spo2:hypoxic', weight: 14, label: 'Hypoventilation hypoxia' },
      { tag: 'abg:abg_resp_acidosis', weight: 16, label: 'Respiratory acidosis' }
    ],
    summary: 'CNS and respiratory depression from opioids, benzodiazepines, or co-ingestants causing hypoventilation and hypoxic arrest.',
    stabilization: 'Airway + BVM ventilation immediately! IV/IN Naloxone titrated (0.04–0.4 mg to restore respiratory drive, avoid acute withdrawal); check HGT & co-ingestants (paracetamol/salicylates).',
    commonFindings: [
      { label: 'Classic triad: Coma + respiratory depression (RR <10) + pinpoint pupils', matchTags: ['gcs:severe', 'rr:brady', 'eye:pup_pinpoint'] },
      { label: 'Hypoxia + hypercapnic respiratory acidosis', matchTags: ['spo2:hypoxic', 'abg:abg_resp_acidosis'] }
    ],
    redFlags: ['Long-acting opioids (methadone) outlast naloxone — observe ≥4–6 hours', 'Pinpoint pupils + coma + hypertension can ALSO be a Pontine Hemorrhage!'],
    tests: {
      physical: ['Check respiratory effort, pupils, needle tracks, skin temp, bowel sounds, clonus'],
      ancillary: ['STAT HGT', '12-lead ECG (check QRS widening & QTc)', 'VBG/ABG', 'Serum Acetaminophen/Salicylate levels if intentional ingestion']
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
      { tag: 'sym:ams_alcohol_cessation', weight: 34, label: 'Alcohol cessation / tremulous', redFlag: true },
      { tag: 'hx:hx_etoh', weight: 22, label: 'Alcohol history' },
      { tag: 'sym:ams_fluctuating', weight: 14, label: 'Fluctuating delirium' },
      { tag: 'hr:any_tachy', weight: 12, label: 'Autonomic tachycardia' },
      { tag: 'bp:any_hyper', weight: 12, label: 'Autonomic hypertension' },
      { tag: 'temp:any_fever', weight: 10, label: 'Hyperthermia / fever' },
      { tag: 'skin:gen_diaphoresis', weight: 12, label: 'Diaphoresis' },
      { tag: 'cns:cns_seizure', weight: 14, label: 'Withdrawal seizure' }
    ],
    summary: 'Life-threatening autonomic hyperactivity, hallucinations, and seizures occurring 48–96 hours after alcohol cessation.',
    stabilization: 'High-dose symptom-triggered IV Benzodiazepines (Diazepam/Lorazepam) + IV Thiamine 500 mg BEFORE glucose; correct Mg²⁺/K⁺ & exclude trauma/meningitis.',
    commonFindings: [
      { label: 'Agitation, hallucinations, tremor, tachycardia, hypertension, diaphoresis', matchTags: ['sym:ams_alcohol_cessation', 'hr:any_tachy', 'skin:gen_diaphoresis'] },
      { label: 'Withdrawal seizures preceding delirium', matchTags: ['cns:cns_seizure'] }
    ],
    redFlags: ['Wernicke encephalopathy (ataxia, ophthalmoplegia, confusion) — give IV Thiamine early', 'Always exclude subdural hematoma or sepsis in alcoholic patients with AMS'],
    tests: {
      physical: ['Check cranial nerves (nystagmus/gaze palsy), head trauma signs, CIWA-Ar score'],
      ancillary: ['HGT, Electrolytes (Mg²⁺, K⁺, PO₄³⁻), LFT, VBG', 'CT Head if head trauma/first seizure/focal signs']
    }
  },

  // ======================== SEPSIS & INFECTIOUS ========================
  {
    id: 'sepsis_septic_shock',
    name: 'Sepsis / Septic Shock',
    severity: 'CRITICAL',
    chiefComplaints: ['fever', 'ams', 'sob', 'abd_pain', 'flank_back_pain'],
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
      { tag: 'hx:hx_immuno', weight: 16, label: 'Immunocompromised / steroids' },
      { tag: 'demo:elderly', weight: 10, label: 'Elderly' },
      { tag: 'skin:gen_petechiae', weight: 18, label: 'Petechiae / purpura' }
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
    id: 'pyelonephritis_urosepsis',
    name: 'Acute Pyelonephritis / Urosepsis',
    severity: 'URGENT',
    chiefComplaints: ['fever', 'flank_back_pain', 'abd_pain', 'ams'],
    crossCutting: false,
    basePrior: 14,
    signals: [
      { tags: ['sym:fev_dysuria', 'sym:fb_dysuria', 'sym:abd_dysuria'], weight: 20, label: 'Dysuria' },
      { tag: 'sym:fev_flank_pain', weight: 18, label: 'Flank pain' },
      { tag: 'sym:fb_fever', weight: 16, label: 'Fever with flank pain' },
      { tag: 'abd:abd_renal_punch', weight: 24, label: 'Renal / CVA tenderness', redFlag: true },
      { tag: 'temp:any_fever', weight: 14, label: 'High fever / rigors' },
      { tag: 'sym:fev_rigors', weight: 14, label: 'Chills / rigors' },
      { tag: 'pocus:pocus_hydro', weight: 18, label: 'Obstructed hydronephrosis!', redFlag: true },
      { tag: 'hx:hx_dm', weight: 10, label: 'Diabetes (emphysematous risk)' },
      { tag: 'demo:female', weight: 6, label: 'Female risk' }
    ],
    summary: 'Upper urinary tract infection; becomes an immediate drainage emergency if complicated by an obstructing ureteric stone.',
    stabilization: 'IV fluids, blood + urine cultures, IV Ceftriaxone/Piperacillin-tazobactam; if POCUS shows hydronephrosis, emergency urology DJ stent / PCN!',
    commonFindings: [
      { label: 'Fever, rigors, flank pain, dysuria, CVA punch tenderness', matchTags: ['temp:any_fever', 'abd:abd_renal_punch', 'sym:fev_dysuria'] }
    ],
    redFlags: ['Fever + hydronephrosis = OBSTRUCTED PYELONEPHRITIS (antibiotics alone fail without decompression!)', 'Diabetic with sepsis = emphysematous pyelonephritis'],
    tests: {
      physical: ['Check CVA tenderness, suprapubic tenderness, exclude abdominal peritonism'],
      ancillary: ['Bedside Renal POCUS (rule out obstruction!)', 'Urinalysis + Urine & Blood Cultures', 'CBC, RFT, Lactate']
    }
  },
  {
    id: 'bacterial_meningitis',
    name: 'Bacterial Meningitis / Encephalitis',
    severity: 'CRITICAL',
    chiefComplaints: ['fever', 'headache', 'ams'],
    crossCutting: true,
    basePrior: 14,
    signals: [
      { tag: 'cns:cns_meningism', weight: 32, label: 'Neck stiffness / meningism', redFlag: true },
      { tags: ['sym:fev_photophobia', 'sym:ha_photophobia'], weight: 22, label: 'Photophobia', redFlag: true },
      { tags: ['sym:fev_headache', 'sym:ams_headache'], weight: 14, label: 'Headache' },
      { tag: 'sym:ha_neck_pain', weight: 20, label: 'Neck pain / stiffness', redFlag: true },
      { tag: 'skin:gen_petechiae', weight: 30, label: 'Non-blanching petechiae/purpura', redFlag: true },
      { tag: 'sym:ra_nonblanching', weight: 28, label: 'Non-blanching rash' },
      { tag: 'temp:any_fever', weight: 16, label: 'Fever' },
      { tag: 'gcs:altered', weight: 18, label: 'Altered consciousness' },
      { tags: ['cns:cns_seizure', 'cns:cns_post_ictal'], weight: 12, label: 'Seizures' }
    ],
    summary: 'Acute CNS infection causing rapid cerebral edema, herniation, or meningococcal septic shock.',
    stabilization: 'DO NOT delay IV antibiotics + IV Dexamethasone 10 mg for CT/LP! Give immediately after blood cultures (Ceftriaxone 2 g + Vancomycin ± Acyclovir/Ampicillin).',
    commonFindings: [
      { label: 'Classic triad: Fever + Neck stiffness + Altered mental status', matchTags: ['temp:any_fever', 'cns:cns_meningism', 'gcs:altered'] },
      { label: 'Severe headache, photophobia, petechial/purpuric rash', matchTags: ['sym:ha_photophobia', 'skin:gen_petechiae'] }
    ],
    redFlags: ['Non-blanching petechiae = Meningococcemia (give IM/IV Ceftriaxone immediately)', 'Never do LP before CT if focal neuro deficit, papilledema, GCS <12, or new seizure'],
    tests: {
      physical: ['Kernig/Brudzinski/neck stiffness, full skin exam for petechiae, fundoscopy/CN exam'],
      ancillary: ['Blood cultures x2 STAT → Immediate IV Antibiotics + Dexamethasone', 'CT Head (if high ICP risk) → Lumbar Puncture (CSF gram stain, cell count, glucose, protein, PCR)']
    }
  },
  {
    id: 'viral_tropical_febrile',
    name: 'Acute Tropical Febrile Illness (Dengue / Malaria / Scrub Typhus / Leptospirosis)',
    severity: 'URGENT',
    chiefComplaints: ['fever', 'headache', 'rash_anaphylaxis'],
    crossCutting: false,
    basePrior: 16,
    signals: [
      { tag: 'sym:fev_myalgia', weight: 18, label: 'Severe myalgia' },
      { tag: 'sym:fev_retro_orbital', weight: 22, label: 'Retro-orbital pain' },
      { tag: 'sym:fev_headache', weight: 12, label: 'Headache' },
      { tags: ['sym:fev_eschar', 'sym:ra_eschar_febrile'], weight: 28, label: 'Eschar (Scrub Typhus)', redFlag: true },
      { tag: 'sym:fev_red_eyes', weight: 16, label: 'Conjunctival suffusion (Lepto)' },
      { tag: 'sym:fev_calf_pain', weight: 16, label: 'Calf tenderness (Lepto)' },
      { tag: 'temp:any_fever', weight: 16, label: 'High fever' },
      { tag: 'sym:fev_rigors', weight: 14, label: 'Rigors / chills' },
      { tag: 'pic:pic_icterus', weight: 14, label: 'Icterus (malaria / leptospirosis)' },
      { tag: 'skin:gen_petechiae', weight: 14, label: 'Petechiae / capillary leak' },
      { tag: 'bp:any_hypo', weight: 12, label: 'Dengue shock / warning signs' }
    ],
    summary: 'Classic Indian monsoon/tropical acute febrile quartet (Dengue, Malaria, Scrub Typhus, Leptospirosis); screen for plasma leak/shock, severe falciparum malaria, ARDS, and Weil syndrome.',
    stabilization: 'Careful IV crystalloid titration in Dengue shock (avoid fluid overload); IV Artesunate for severe malaria; early Doxycycline + Ceftriaxone if Scrub Typhus / Leptospirosis suspected.',
    commonFindings: [
      { label: 'High fever, severe myalgia, retro-orbital pain, flushing/petechiae (Dengue)', matchTags: ['temp:any_fever', 'sym:fev_myalgia_retro'] },
      { label: 'Eschar (groin/axilla/beltline), conjunctival suffusion, calf tenderness, jaundice (Scrub/Lepto/Malaria)', matchTags: ['sym:fev_eschar_conjunctiva', 'pic:pic_icterus', 'sym:fev_rigors'] }
    ],
    redFlags: ['Dengue warning signs: persistent vomiting, RUQ/abd pain, mucosal bleed, rising HCT + falling platelets', 'Cerebral malaria (altered GCS + fever + jaundice)', 'Weil syndrome (jaundice + AKI + pulmonary hemorrhage)'],
    tests: {
      physical: ['Search axillae/groin/skin folds for eschar, check tourniquet test, conjunctival suffusion, calf tenderness, hepatosplenomegaly'],
      ancillary: ['CBC (platelets/HCT), Dengue NS1/IgM, Malaria RDT + Smear', 'Scrub Typhus IgM, Leptospira IgM (if >4–5d), LFT, RFT, VBG/Lactate, CXR']
    }
  },
  {
    id: 'necrotizing_fasciitis',
    name: 'Necrotizing Soft Tissue Infection / Gas Gangrene',
    severity: 'CRITICAL',
    chiefComplaints: ['limb_pain', 'fever', 'rash_anaphylaxis'],
    crossCutting: true,
    basePrior: 8,
    signals: [
      { tags: ['sym:lp_pain_disprop', 'sym:ra_pain_disprop'], weight: 32, label: 'Pain out of proportion', redFlag: true },
      { tag: 'sym:lp_crepitus', weight: 28, label: 'Subcutaneous crepitus / tense', redFlag: true },
      { tag: 'sym:fev_wound_pain', weight: 26, label: 'Rapidly spreading wound pain' },
      { tag: 'abg:abg_crit_lactate', weight: 18, label: 'Elevated lactate' },
      { tag: 'bp:any_hypo', weight: 16, label: 'Toxic/septic shock' },
      { tag: 'hx:hx_dm', weight: 14, label: 'Diabetes (Fournier/NSTI risk)' },
      { tag: 'temp:any_fever', weight: 10, label: 'Fever' }
    ],
    summary: 'Rapidly progressive fascial necrosis with fulminant septic shock; requires emergent surgical debridement.',
    stabilization: 'Immediate broad-spectrum IV antibiotics (Pip-Tazo/Meropenem + Clindamycin + Vancomycin), aggressive resuscitation, EMERGENT surgical debridement (do not wait for MRI!).',
    commonFindings: [
      { label: 'Severe pain out of proportion to skin erythema, wooden induration, bullae, crepitus', matchTags: ['sym:lp_pain_disprop', 'sym:ra_pain_disprop'] },
      { label: 'Rapidly advancing border + systemic toxicity / shock', matchTags: ['bp:any_hypo', 'sym:fev_wound_pain'] }
    ],
    redFlags: ['Pain extending beyond visible redness or rapid progression over hours = surgical emergency'],
    tests: {
      physical: ['Mark skin erythema border with pen + time, palpate for subcutaneous crepitus, check perineum in diabetics'],
      ancillary: ['Plain X-ray/CT (subcutaneous gas — NEVER delay surgery)', 'VBG/Lactate, CBC, CRP, Na⁺, Cr (LRINEC score), Blood cultures']
    }
  },

  // ======================== NEUROLOGY / HEADACHE / STROKE ========================
  {
    id: 'ischemic_stroke',
    name: 'Acute Ischemic Stroke',
    severity: 'CRITICAL',
    chiefComplaints: ['neuro_deficit', 'ams', 'headache'],
    crossCutting: true,
    basePrior: 20,
    signals: [
      { tag: 'cns:cns_hemiparesis', weight: 32, label: 'Hemiparesis', redFlag: true },
      { tag: 'cns:cns_facial_droop', weight: 26, label: 'Facial droop', redFlag: true },
      { tag: 'cns:cns_aphasia', weight: 26, label: 'Aphasia / dysarthria', redFlag: true },
      { tag: 'sym:nd_facial_droop', weight: 22, label: 'Facial droop' },
      { tag: 'sym:nd_limb_weakness', weight: 28, label: 'Arm or leg weakness', redFlag: true },
      { tag: 'sym:nd_speech', weight: 24, label: 'Slurred speech / aphasia' },
      { tags: ['sym:nd_sudden', 'sym:ams_sudden'], weight: 20, label: 'Sudden onset' },
      { tag: 'sym:nd_vertigo', weight: 16, label: 'Vertigo / ataxia' },
      { tag: 'sym:nd_diplopia', weight: 16, label: 'Diplopia (posterior circ)' },
      { tag: 'sym:nd_dysphagia', weight: 14, label: 'Dysphagia (brainstem)' },
      { tag: 'cns:cns_ataxia', weight: 16, label: 'Ataxia / cerebellar signs' },
      { tag: 'rhythm:afib', weight: 18, label: 'Atrial fibrillation (cardioembolic)' },
      { tag: 'hx:hx_htn', weight: 10, label: 'HTN' },
      { tag: 'hx:hx_dm', weight: 8, label: 'DM' },
      { tag: 'hgt:sev_hypo', weight: -25, label: 'Severe hypoglycemia explains deficit' }
    ],
    summary: 'Acute cerebral arterial occlusion; time-critical thrombolysis (<4.5h) and mechanical thrombectomy (<24h in LVO).',
    stabilization: 'STAT HGT first! Activate Stroke Code → Non-contrast CT Head in <20 min; do NOT aggressively lower BP (<220/120 unless tPA candidate <185/110).',
    commonFindings: [
      { label: 'Sudden focal weakness (face/arm/leg), aphasia, visual field cut, or posterior ataxia', matchTags: ['cns:cns_hemiparesis', 'cns:cns_aphasia', 'cns:cns_ataxia'] },
      { label: 'Atrial fibrillation or vascular risk factors', matchTags: ['rhythm:afib', 'hx:hx_htn'] }
    ],
    redFlags: ['Always check HGT immediately to rule out hypoglycemic mimic', 'Posterior stroke (vertigo/diplopia/ataxia) often missed as benign BPPV!'],
    tests: {
      physical: ['Calculate NIHSS score, record exact "Last Known Well" time'],
      ancillary: ['STAT HGT', 'STAT Non-Contrast CT Head (+ CT Angiogram if LVO thrombectomy candidate)', 'ECG, CBC, Coag (INR/PT), Electrolytes']
    }
  },
  {
    id: 'ich_sdh',
    name: 'Intracerebral / Subdural / Epidural Hemorrhage',
    severity: 'CRITICAL',
    chiefComplaints: ['neuro_deficit', 'headache', 'ams', 'trauma', 'vomiting_diarrhea'],
    crossCutting: true,
    basePrior: 15,
    signals: [
      { tag: 'eye:pup_anisocoria', weight: 34, label: 'Anisocoria (herniation!)', redFlag: true },
      { tag: 'eye:pup_fixed', weight: 24, label: 'Fixed / dilated pupil', redFlag: true },
      { tag: 'hx:hx_anticoag', weight: 24, label: 'On anticoagulants', redFlag: true },
      { tags: ['hx:hx_trauma', 'sym:tr_head_injury', 'sym:tr_loc', 'sym:ha_trauma'], weight: 22, label: 'Head trauma / LOC / lucid interval' },
      { tag: 'bp:sev_hyper', weight: 20, label: 'Severe hypertension (Cushing / ICH)' },
      { tags: ['cns:cns_hemiparesis', 'cns:cns_facial_droop', 'sym:nd_limb_weakness'], weight: 20, label: 'Focal deficit' },
      { tags: ['sym:nd_severe_headache', 'sym:ams_headache', 'sym:ha_projectile_vomit', 'sym:vd_projectile'], weight: 20, label: 'Severe headache / projectile vomit' },
      { tags: ['sym:nd_vomiting', 'sym:ams_vomit', 'sym:ha_nausea_vomit'], weight: 10, label: 'Vomiting' },
      { tag: 'sym:ha_worse_lying', weight: 14, label: 'Worse lying down (raised ICP)' },
      { tag: 'sym:ams_sudden', weight: 14, label: 'Sudden neurological collapse' },
      { tag: 'gcs:severe', weight: 18, label: 'GCS ≤ 8' },
      { tag: 'hr:any_brady', weight: 12, label: 'Cushing bradycardia' }
    ],
    summary: 'Intracranial bleeding causing mass effect, midline shift, and cerebral herniation; clinically indistinguishable from ischemic stroke without CT.',
    stabilization: 'Airway protection if GCS ≤8, head-of-bed 30°, reverse anticoagulants IMMEDIATELY (PCC + Vit K / idarucizumab), Mannitol / 3% Saline if herniating, target SBP ~140 in ICH, urgent neurosurgery.',
    commonFindings: [
      { label: 'Sudden focal deficit + severe headache + vomiting + severe HTN', matchTags: ['cns:cns_hemiparesis', 'sym:nd_severe_headache', 'bp:sev_hyper'] },
      { label: 'Head injury (even minor in elderly/anticoagulated) + declining GCS + anisocoria', matchTags: ['hx:hx_trauma', 'hx:hx_anticoag', 'eye:pup_anisocoria'] }
    ],
    redFlags: ['Cushing reflex (hypertension + bradycardia + irregular breathing) + blown pupil = impending herniation!', 'Anticoagulated elderly patient with minor fall needs low-threshold CT Head'],
    tests: {
      physical: ['Serial GCS & pupil size/reactivity checks q15min, inspect scalp/battle sign/hemotympanum'],
      ancillary: ['STAT Non-Contrast CT Head', 'INR / PT / APTT, CBC (platelets), Type & crossmatch']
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
      { tag: 'cns:cns_meningism', weight: 20, label: 'Neck stiffness' },
      { tag: 'sym:ha_neck_pain', weight: 16, label: 'Neck pain / stiffness' },
      { tag: 'sym:ha_photophobia', weight: 16, label: 'Photophobia' },
      { tag: 'sym:ha_nausea_vomit', weight: 8, label: 'Nausea / vomiting' },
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
    redFlags: ['CT sensitivity drops after 6 hours — if <6h negative vs >6h high suspicion, proceed to LP (xanthochromia) or CTA!'],
    tests: {
      physical: ['Check CN III palsy (blown pupil = PCom aneurysm), meningism, focal signs'],
      ancillary: ['STAT Non-Contrast CT Head (within 6h very sensitive)', 'CT Angiogram Brain / Lumbar Puncture if CT negative >6h']
    }
  },
  {
    id: 'status_seizure',
    name: 'Status Epilepticus / Post-Ictal / Todd Paresis',
    severity: 'CRITICAL',
    chiefComplaints: ['ams', 'neuro_deficit', 'syncope'],
    crossCutting: true,
    basePrior: 14,
    signals: [
      { tag: 'cns:cns_seizure', weight: 36, label: 'Active seizure', redFlag: true },
      { tag: 'cns:cns_post_ictal', weight: 24, label: 'Post-ictal state' },
      { tag: 'po:po_tongue_bite', weight: 24, label: 'Lateral tongue bite' },
      { tag: 'sym:nd_seizure_prior', weight: 24, label: 'Deficit post-seizure' },
      { tag: 'sym:syn_convulsions', weight: 24, label: 'Witnessed convulsions', redFlag: true },
      { tag: 'sym:syn_post_ictal', weight: 16, label: 'Post-ictal confusion' },
      { tag: 'pr:pr_lax_tone', weight: 10, label: 'Incontinence / post-ictal' },
      { tag: 'gcs:altered', weight: 10, label: 'Post-ictal confusion' }
    ],
    summary: 'Ongoing seizure >5 min or recurrent seizures without recovery; also consider post-ictal Todd paresis mimicking stroke.',
    stabilization: 'Airway/O₂, STAT HGT! IV Lorazepam 4 mg (or IM Midazolam 10 mg), then IV Levetiracetam 60 mg/kg (max 4.5 g) or Valproate/Phenytoin; if pregnant ≥20 wks → IV Magnesium Sulfate 4–6 g (Eclampsia!).',
    commonFindings: [
      { label: 'Witnessed convulsions, lateral tongue bite, urinary incontinence, post-ictal confusion', matchTags: ['cns:cns_seizure', 'po:po_tongue_bite', 'gcs:altered'] }
    ],
    redFlags: ['Pregnant patient seizing = ECLAMPSIA until proven otherwise (IV MgSO₄!)', 'Always check HGT, Na⁺, and CT Head if first seizure / trauma / persistent focal deficit'],
    tests: {
      physical: ['Assess airway, lateral tongue bite, focal deficit, pregnancy status'],
      ancillary: ['STAT HGT + Electrolytes (Na⁺, Ca²⁺, Mg²⁺) + VBG', 'Antiepileptic drug levels if on meds', 'CT Head (if new onset, trauma, fever, or non-recovery)']
    }
  },
  {
    id: 'acute_glaucoma',
    name: 'Acute Angle-Closure Glaucoma',
    severity: 'URGENT',
    chiefComplaints: ['headache', 'vomiting_diarrhea'],
    crossCutting: false,
    basePrior: 8,
    signals: [
      { tag: 'eye:eye_red_pain', weight: 38, label: 'Red painful eye / hazy cornea', redFlag: true },
      { tag: 'sym:ha_halos', weight: 28, label: 'Colored halos around lights', redFlag: true },
      { tag: 'sym:ha_blurred_vision', weight: 18, label: 'Blurred vision' },
      { tag: 'sym:ha_nausea_vomit', weight: 10, label: 'Nausea / vomiting' },
      { tag: 'eye:pup_dilated', weight: 20, label: 'Mid-dilated non-reactive pupil' },
      { tag: 'eye:pup_fixed', weight: 16, label: 'Fixed pupil' },
      { tag: 'demo:elderly', weight: 10, label: 'Older adult' }
    ],
    summary: 'Rapid intraocular pressure spike causing severe unilateral headache, vomiting, and irreversible optic nerve ischemia.',
    stabilization: 'STAT Ophthalmology consult, IV Acetazolamide 500 mg + topical Timolol, Pilocarpine, Brimonidine + IV Mannitol if severe.',
    commonFindings: [
      { label: 'Severe unilateral eye/frontal pain, halos around lights, vomiting, hazy cornea, mid-dilated fixed pupil, rock-hard globe', matchTags: ['eye:eye_red_pain', 'sym:ha_visual_halos', 'eye:pup_dilated'] }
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
    chiefComplaints: ['flank_back_pain', 'neuro_deficit', 'trauma'],
    crossCutting: false,
    basePrior: 8,
    signals: [
      { tags: ['sym:fb_saddle', 'sym:nd_saddle'], weight: 38, label: 'Saddle anesthesia', redFlag: true },
      { tags: ['sym:fb_urinary_retention', 'sym:nd_urinary_retention'], weight: 32, label: 'Urinary retention', redFlag: true },
      { tags: ['sym:fb_leg_weakness', 'cns:cns_paraplegia'], weight: 28, label: 'Leg weakness / sensory level', redFlag: true },
      { tag: 'sym:nd_back_pain', weight: 14, label: 'Severe back pain' },
      { tags: ['sym:tr_neck_pain', 'sym:tr_back_pain'], weight: 26, label: 'Midline neck / spine trauma pain', redFlag: true },
      { tag: 'pr:pr_lax_tone', weight: 28, label: 'Lax anal sphincter tone', redFlag: true },
      { tag: 'hx:hx_malignancy', weight: 14, label: 'Malignancy (metastatic cord)' }
    ],
    summary: 'Surgical spine emergency (disc herniation, epidural abscess, hematoma, tumor) causing irreversible paralysis and bladder/bowel incontinence if decompression is delayed.',
    stabilization: 'STAT Whole-spine / Lumbosacral MRI, Neurosurgery/Ortho spine activation; IV Dexamethasone 10 mg if metastatic cord compression suspected.',
    commonFindings: [
      { label: 'Severe back pain + bilateral sciatica + saddle numbness + overflow urinary retention + lax anal tone', matchTags: ['sym:fb_saddle_bowel', 'pr:pr_lax_tone', 'cns:cns_paraplegia'] }
    ],
    redFlags: ['Back pain + fever + IVDU/immunocompromised = Spinal Epidural Abscess'],
    tests: {
      physical: ['Saddle pinprick sensation, PR anal tone, lower limb power/reflexes, bladder PVR scan'],
      ancillary: ['Bladder scan (post-void residual >200 mL)', 'STAT MRI Spine']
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
      { tags: ['sym:ha_projectile_vomit', 'sym:ha_nausea_vomit'], weight: 10, label: 'Headache + vomiting' },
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
    id: 'migraine_primary',
    name: 'Migraine / Benign Primary Headache',
    severity: 'STANDARD',
    chiefComplaints: ['headache'],
    crossCutting: false,
    basePrior: 11,
    signals: [
      { tag: 'sym:ha_unilateral_pulsatile', weight: 26, label: 'Unilateral throbbing' },
      { tag: 'sym:ha_nausea_vomit', weight: 8, label: 'Nausea' },
      { tag: 'bp:normal', weight: 6, label: 'Normal BP' },
      { tag: 'temp:any_fever', weight: -20, label: 'Fever warns against primary headache' },
      { tag: 'sym:ha_thunderclap', weight: -25, label: 'Thunderclap = SAH until excluded' },
      { tags: ['cns:cns_meningism', 'sym:ha_neck_pain'], weight: -25, label: 'Meningism argues against migraine' }
    ],
    summary: 'Recurrent primary headache disorder; only diagnose in ER once red flags (SAH, meningitis, ICH, glaucoma, GCA) are absent.',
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

  // ======================== ARRHYTHMIAS / SYNCOPE ========================
  {
    id: 'vt_vf_unstable',
    name: 'Ventricular Tachycardia / Dangerous Arrhythmia',
    severity: 'CRITICAL',
    chiefComplaints: ['palpitations', 'syncope', 'chest_pain'],
    crossCutting: true,
    basePrior: 12,
    signals: [
      { tag: 'rhythm:vt_vf', weight: 46, label: 'VT / VF on monitor', redFlag: true },
      { tag: 'hr:sev_tachy', weight: 20, label: 'HR > 130 bpm' },
      { tag: 'ecg:ecg_long_qt', weight: 20, label: 'Prolonged QTc (Torsades risk)' },
      { tag: 'bp:any_hypo', weight: 16, label: 'Unstable arrhythmia' },
      { tags: ['sym:syn_no_prodrome', 'sym:palp_dizzy_syncope'], weight: 18, label: 'Syncope / presyncope' },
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
    id: 'afib_rvr_svt',
    name: 'AFib with RVR / Supraventricular Tachycardia (SVT)',
    severity: 'URGENT',
    chiefComplaints: ['palpitations', 'syncope', 'sob'],
    crossCutting: true,
    basePrior: 14,
    signals: [
      { tag: 'rhythm:svt', weight: 34, label: 'SVT on ECG/monitor', redFlag: true },
      { tag: 'rhythm:afib', weight: 30, label: 'AFib / Flutter' },
      { tag: 'sym:palp_sudden_regular', weight: 22, label: 'Sudden regular rapid pounding' },
      { tag: 'sym:palp_irregular', weight: 20, label: 'Irregular palpitations' },
      { tag: 'sym:syn_palpitations', weight: 18, label: 'Syncope + palpitations' },
      { tag: 'sym:palp_dizzy_syncope', weight: 16, label: 'Dizziness / near-syncope' },
      { tag: 'hr:tachy', weight: 14, label: 'Tachycardia' },
      { tag: 'hr:sev_tachy', weight: 18, label: 'HR > 130' },
      { tag: 'sym:palp_weight_tremor', weight: 10, label: 'Thyrotoxic trigger clue' }
    ],
    summary: 'Rapid supraventricular tachyarrhythmias (AVNRT/AVRT or AFib/Flutter); always assess stability and hunt underlying triggers (sepsis, PE, thyrotoxicosis, hypovolemia) in AFib-RVR.',
    stabilization: 'Unstable (shock/chest pain/edema/AMS) → Synchronized DC Cardioversion! Stable SVT → Modified Valsalva → IV Adenosine 6 mg rapid push; Stable primary AFib-RVR → IV Diltiazem or Metoprolol (avoid AV-blockers in WPW!).',
    commonFindings: [
      { label: 'Sudden regular HR >150 (SVT) or irregularly irregular pulse (AFib)', matchTags: ['rhythm:svt', 'rhythm:afib'] }
    ],
    redFlags: ['In AFib-RVR, slow down and ask WHY: sepsis, PE, GI bleed, hypoxia, or thyrotoxicosis?', 'Irregular wide-complex AFib = suspect WPW (DO NOT give adenosine/beta-blocker/CCB!)'],
    tests: {
      physical: ['Assess hemodynamic stability, thyroid exam, signs of sepsis/HF/dehydration'],
      ancillary: ['12-lead ECG (pre- and post-conversion)', 'Electrolytes (K⁺, Mg²⁺), TSH, Troponin, CBC']
    }
  },
  {
    id: 'complete_heart_block',
    name: 'High-Grade AV Block / Symptomatic Bradycardia',
    severity: 'CRITICAL',
    chiefComplaints: ['syncope', 'palpitations', 'ams'],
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
    summary: 'Severe bradyarrhythmia or complete AV dissociation causing cerebral hypoperfusion, syncope, or cardiogenic shock.',
    stabilization: 'Place transcutaneous pacing pads IMMEDIATELY; IV Atropine 1 mg (often fails in infranodal 3° block) → Transcutaneous pacing + Dopamine/Epinephrine infusion; exclude Inferior MI & Hyperkalemia!',
    commonFindings: [
      { label: 'HR <50 bpm with syncope, dizziness, hypotension, or chest pain', matchTags: ['hr:sev_brady', 'rhythm:av_block', 'bp:any_hypo'] }
    ],
    redFlags: ['BRASH syndrome (Bradycardia, Renal failure, AV-nodal blocker, Shock, Hyperkalemia)', 'Inferior MI causing transient AV block'],
    tests: {
      physical: ['Check perfusion, medication list (beta-blockers, CCBs, digoxin)'],
      ancillary: ['STAT 12-lead ECG', 'VBG K⁺ + RFT + Troponin']
    }
  },
  {
    id: 'vasovagal_orthostatic',
    name: 'Vasovagal / Orthostatic Syncope',
    severity: 'STANDARD',
    chiefComplaints: ['syncope'],
    crossCutting: false,
    basePrior: 12,
    signals: [
      { tag: 'sym:syn_prodrome_vagal', weight: 24, label: 'Warmth / nausea / standing prodrome' },
      { tag: 'sym:syn_postural', weight: 20, label: 'Postural trigger' },
      { tag: 'bp:normal', weight: 8, label: 'Normal vitals' },
      { tag: 'rhythm:sinus', weight: 8, label: 'Normal sinus ECG' },
      { tag: 'demo:young', weight: 8, label: 'Young adult' },
      { tag: 'sym:syn_exertional', weight: -25, label: 'Exertional syncope = cardiac until proven' },
      { tag: 'bp:any_hypo', weight: -15, label: 'Persistent hypotension excludes benign vasovagal' }
    ],
    summary: 'Benign neurally mediated or orthostatic transient loss of consciousness; diagnose only after cardiac, PE, GI bleed, and ectopic causes are ruled out.',
    stabilization: 'Oral/IV hydration, supine posture, reassure only after normal ECG + negative red flags.',
    commonFindings: [
      { label: 'Prodrome of lightheadedness, warmth, tunnel vision after prolonged standing/pain/fear', matchTags: ['sym:syn_prodrome_vagal', 'sym:syn_postural'] }
    ],
    redFlags: ['Exertional syncope, supine syncope, family history of sudden death, or abnormal ECG = HIGH-RISK CARDIAC SYNCOPE'],
    tests: {
      physical: ['Orthostatic BP/HR, cardiac murmur check (AS/HOCM), PR/melena check if pale'],
      ancillary: ['12-lead ECG (mandatory in ALL syncope!)', 'HGT, Urine β-hCG (females)']
    }
  },

  // ======================== TRAUMA & HEMORRHAGE ========================
  {
    id: 'hemorrhagic_shock_trauma',
    name: 'Hemorrhagic Shock / Internal Solid-Organ Injury',
    severity: 'CRITICAL',
    chiefComplaints: ['trauma', 'abd_pain', 'syncope'],
    crossCutting: true,
    basePrior: 14,
    signals: [
      { tag: 'pocus:pocus_fast_pos', weight: 36, label: 'FAST Free Fluid (+)', redFlag: true },
      { tag: 'sym:tr_blunt_abd', weight: 24, label: 'Blunt abdominal trauma' },
      { tags: ['sym:tr_visible_bleed', 'sym:lp_local_bleed'], weight: 24, label: 'Major external bleeding' },
      { tag: 'sym:tr_pelvis', weight: 20, label: 'Pelvic trauma / instability' },
      { tag: 'sym:tr_longbone', weight: 16, label: 'Femur / long-bone fracture' },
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

  // ======================== LIMB & VASCULAR ========================
  {
    id: 'acute_limb_ischemia',
    name: 'Acute Limb Ischemia (6 Ps)',
    severity: 'CRITICAL',
    chiefComplaints: ['limb_pain'],
    crossCutting: false,
    basePrior: 14,
    signals: [
      { tag: 'sym:lp_cold_pale', weight: 34, label: 'Pale / cold limb', redFlag: true },
      { tag: 'sym:lp_paresthesia', weight: 24, label: 'Limb numbness / paresthesia', redFlag: true },
      { tag: 'cvs:cvs_absent_limb_pulse', weight: 34, label: 'Absent distal pulse', redFlag: true },
      { tag: 'rhythm:afib', weight: 18, label: 'Atrial fibrillation (embolus)' },
      { tag: 'hx:hx_cad', weight: 10, label: 'Atherosclerosis' }
    ],
    summary: 'Sudden arterial occlusion threatening limb viability within 4–6 hours; irreversible nerve/muscle necrosis occurs rapidly.',
    stabilization: 'STAT IV Heparin bolus + infusion, keep limb neutral/dependent (do NOT elevate or warm aggressively), emergent Vascular Surgery for embolectomy/thrombolysis.',
    commonFindings: [
      { label: '6 Ps: Pain, Pallor, Pulselessness, Paresthesia, Paralysis, Poikilothermia (cold)', matchTags: ['sym:lp_cold_pale_pulseless', 'cvs:cvs_absent_limb_pulse'] }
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
      { tag: 'cvs:cvs_calf_dvt', weight: 28, label: 'Unilateral leg swelling / calf pain' },
      { tag: 'sym:lp_unilateral_swell', weight: 24, label: 'Unilateral swelling' },
      { tag: 'hx:hx_vte_risk', weight: 20, label: 'Recent surgery / travel / immobility' },
      { tag: 'hx:hx_malignancy', weight: 12, label: 'Active malignancy' },
      { tag: 'demo:preg_possible', weight: 10, label: 'Pregnancy risk' }
    ],
    summary: 'Venous thrombosis of deep lower/upper extremity veins; major risk of embolization to Pulmonary Embolism.',
    stabilization: 'Anticoagulate (LMWH/DOAC) once confirmed (or empirically if high suspicion & no contraindications); screen actively for PE.',
    commonFindings: [
      { label: 'Unilateral calf/thigh swelling (>3 cm difference), warmth, deep calf tenderness', matchTags: ['cvs:cvs_calf_dvt', 'sym:lp_unilateral_swell'] }
    ],
    redFlags: ['Any dyspnea, pleuritic pain, hypoxia, or tachycardia → evaluate for Pulmonary Embolism simultaneously', 'Phlegmasia cerulea dolens (blue swollen painful pulseless leg) = massive iliofemoral emergency'],
    tests: {
      physical: ['Measure calf circumference 10 cm below tibial tuberosity bilaterally, check distal pulses'],
      ancillary: ['Bedside 2-point/3-point Compression Venous Ultrasound', 'D-dimer (if low Wells score)', 'ECG/CTPA if any cardiopulmonary symptoms']
    }
  },
  {
    id: 'cellulitis_septic_joint',
    name: 'Cellulitis / Septic Arthritis',
    severity: 'URGENT',
    chiefComplaints: ['limb_pain', 'fever', 'rash_anaphylaxis'],
    crossCutting: false,
    basePrior: 14,
    signals: [
      { tag: 'sym:lp_warm_erythema', weight: 24, label: 'Warm spreading erythema' },
      { tag: 'sym:lp_single_joint', weight: 28, label: 'Hot swollen single joint', redFlag: true },
      { tag: 'temp:any_fever', weight: 14, label: 'Fever' },
      { tag: 'hx:hx_dm', weight: 10, label: 'Diabetes' },
      { tag: 'sym:lp_pain_disprop', weight: -10, label: 'Disproportionate pain warns of necrotizing infection' }
    ],
    summary: 'Bacterial skin/soft-tissue infection or bacterial joint infection; a single hot swollen joint must be aspirated promptly to prevent cartilage destruction.',
    stabilization: 'IV antibiotics targeting Staph/Strep; if single hot joint with restricted passive ROM → urgent arthrocentesis BEFORE antibiotics (unless septic shock).',
    commonFindings: [
      { label: 'Warm tender poorly demarcated erythema (cellulitis) or single acutely painful effusion restricting passive movement (septic joint)', matchTags: ['sym:lp_warm_erythema', 'sym:lp_single_joint'] }
    ],
    redFlags: ['Always check for necrotizing fasciitis red flags (pain out of proportion, crepitus, bullae, systemic shock)'],
    tests: {
      physical: ['Outline border with pen, test passive vs active joint range of motion, check distal neurovascular status'],
      ancillary: ['Joint aspiration (Gram stain, WBC >50k, crystals) if joint effusion', 'CBC, CRP, Blood cultures if febrile/systemic']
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
      { tags: ['cns:cns_hemiparesis', 'sym:nd_limb_weakness'], weight: -16, label: 'Limb weakness argues for central stroke!' },
      { tag: 'cns:cns_aphasia', weight: -24, label: 'Aphasia argues for stroke!' }
    ],
    summary: 'Idiopathic peripheral CN VII palsy affecting BOTH upper (forehead) and lower face; must confirm intact limb power, speech, and ear canal.',
    stabilization: 'Oral Prednisolone within 72h + eye protection (lubricating drops + night patch) once central stroke & Ramsay Hunt vesicles are excluded.',
    commonFindings: [
      { label: 'Unable to wrinkle forehead or close eye on affected side, with completely normal limb power/speech', matchTags: ['sym:nd_ear_pain_lmn'] }
    ],
    redFlags: ['Forehead SPARED = central UMN stroke!', 'Ear vesicles/severe ear pain = Ramsay Hunt syndrome', 'Any diplopia, ataxia, or limb weakness = brainstem stroke!'],
    tests: {
      physical: ['Test forehead wrinkling, otoscopy for zoster vesicles, full cranial nerves & limb motor/cerebellar exam'],
      ancillary: ['No CT/MRI needed if pure isolated LMN CN VII palsy; image immediately if atypical']
    }
  },
  {
    id: 'thyroid_storm_sinus_tachy',
    name: 'Secondary Sinus Tachycardia / Thyrotoxicosis',
    severity: 'URGENT',
    chiefComplaints: ['palpitations'],
    crossCutting: false,
    basePrior: 12,
    signals: [
      { tag: 'rhythm:sinus_tachy', weight: 28, label: 'Sinus tachycardia on ECG' },
      { tag: 'sym:palp_tremor_heat', weight: 26, label: 'Heat intolerance / tremor' },
      { tag: 'sym:palp_stimulant', weight: 18, label: 'Stimulant / caffeine use' },
      { tag: 'hr:tachy', weight: 12, label: 'Tachycardia' },
      { tag: 'temp:any_fever', weight: 12, label: 'Fever (thyroid storm / sepsis)' }
    ],
    summary: 'Rapid sinus rhythm driven by an underlying stressor (fever/sepsis, hypovolemia, anemia, PE, stimulants, or thyroid storm).',
    stabilization: 'Treat the underlying cause (fluids, antipyretic, rule out PE/bleed); if thyroid storm (fever + agitation + HR >140) → Propranolol + PTU + Hydrocortisone + Iodine.',
    commonFindings: [
      { label: 'Regular P-before-every-QRS tachycardia with systemic fever, tremor, dehydration, or anemia', matchTags: ['rhythm:sinus_tachy', 'sym:palp_weight_tremor'] }
    ],
    redFlags: ['NEVER blindly rate-control compensatory sinus tachycardia in sepsis, GI bleed, or PE!'],
    tests: {
      physical: ['Check thyroid goiter/bruit, tremor, volume status, pallor, and fever'],
      ancillary: ['12-lead ECG', 'CBC (anemia), TSH/Free T4, VBG, Lactate, β-hCG']
    }
  },
  {
    id: 'mallory_weiss_tear',
    name: 'Mallory-Weiss Tear',
    severity: 'URGENT',
    chiefComplaints: ['gi_bleed'],
    crossCutting: false,
    basePrior: 10,
    signals: [
      { tag: 'sym:gib_retching_first', weight: 32, label: 'Forceful retching before hematemesis' },
      { tag: 'hx:hx_etoh', weight: 14, label: 'Alcohol binge / retching' },
      { tags: ['sym:gib_hematemesis', 'sym:gib_coffee_ground'], weight: 14, label: 'Hematemesis' }
    ],
    summary: 'Mucosal tear at gastroesophageal junction after violent retching/vomiting; usually self-limited unless coagulopathic or arterial bleed.',
    stabilization: 'Antiemetic, IV PPI, IV fluids; if unstable or ongoing bleed → crossmatch & urgent endoscopy (also watch for Boerhaave chest pain/crepitus!).',
    commonFindings: [
      { label: 'Non-bloody vomiting/retching followed by bright red streaks or hematemesis', matchTags: ['sym:gib_retching_first', 'sym:gib_hematemesis'] }
    ],
    redFlags: ['Severe chest/epigastric pain + subcutaneous emphysema + pleural effusion after retching = Esophageal rupture!'],
    tests: {
      physical: ['Palpate neck/chest for subcutaneous emphysema, assess orthostatics'],
      ancillary: ['CBC, Type & screen, INR, CXR if chest pain']
    }
  },
  {
    id: 'mechanical_back_pain',
    name: 'Acute Mechanical Low Back Strain',
    severity: 'STANDARD',
    chiefComplaints: ['flank_back_pain'],
    crossCutting: false,
    basePrior: 10,
    signals: [
      { tag: 'sym:fb_mechanical', weight: 26, label: 'Positional / post-lifting strain' },
      { tag: 'bp:normal', weight: 6, label: 'Normal vitals' },
      { tag: 'sym:fb_saddle_bowel', weight: -30, label: 'Saddle/urinary signs = Cauda Equina!' },
      { tag: 'bp:any_hypo', weight: -25, label: 'Hypotension = AAA/dissection until ruled out' },
      { tag: 'temp:any_fever', weight: -18, label: 'Fever warns of pyelonephritis or epidural abscess' }
    ],
    summary: 'Musculoskeletal paraspinal strain; safe to diagnose only after AAA, aortic dissection, cauda equina, and renal emergencies are excluded.',
    stabilization: 'Short course NSAID + early mobilization; give strict Cauda Equina return precautions.',
    commonFindings: [
      { label: 'Paraspinal muscle spasm worse with movement, normal neuro/bladder/pulses, afebrile', matchTags: ['sym:fb_mechanical'] }
    ],
    redFlags: ['Age >60 (AAA), fever/IVDU (epidural abscess), cancer history (mets), saddle numbness/retention (cauda equina)'],
    tests: {
      physical: ['Check bilateral leg power, reflexes, straight-leg raise, femoral pulses, CVA punch'],
      ancillary: ['No X-ray/MRI needed in uncomplicated acute mechanical back pain <6 weeks without red flags']
    }
  },

  // ======================== HIGH-VOLUME INDIAN ER HORSES ========================
  {
    id: 'acute_hepatitis_alf',
    name: 'Acute Viral / Toxic Hepatitis & Acute Liver Failure (ALF)',
    severity: 'URGENT',
    chiefComplaints: ['fever', 'abd_pain', 'vomiting_diarrhea', 'ams'],
    crossCutting: true,
    basePrior: 14,
    signals: [
      { tag: 'pic:pic_icterus', weight: 26, label: 'Icterus (jaundice)', redFlag: true },
      { tags: ['sym:abd_jaundice', 'sym:fev_jaundice'], weight: 24, label: 'Jaundice / dark urine' },
      { tag: 'sym:abd_anorexia', weight: 10, label: 'Anorexia / nausea' },
      { tag: 'sym:fev_ruq_pain', weight: 12, label: 'RUQ pain' },
      { tag: 'grid:rhc', weight: 16, label: 'RUQ / tender hepatomegaly' },
      { tag: 'gcs:altered', weight: 20, label: 'Hepatic encephalopathy (ALF!)', redFlag: true },
      { tag: 'hgt:any_hypo', weight: 18, label: 'Hypoglycemia (ALF sign)', redFlag: true },
      { tags: ['hx:hx_etoh', 'hx:hx_toxin'], weight: 12, label: 'Alcohol / paracetamol / herbal hepatotoxin' },
      { tag: 'temp:any_fever', weight: 8, label: 'Prodromal fever' }
    ],
    summary: 'Acute hepatocellular necrosis (Hep A/E/B, paracetamol, alcohol, or herbal toxins); transitions into life-threatening Acute Liver Failure if coagulopathy + encephalopathy develop.',
    stabilization: 'Check STAT HGT (treat hypoglycemia with IV dextrose!), IV N-Acetylcysteine (NAC) if paracetamol toxicity or ALF, Vitamin K if INR prolonged, lactulose + airway guard if Grade III/IV encephalopathy.',
    commonFindings: [
      { label: 'Jaundice, dark tea-colored urine, anorexia, nausea/vomiting, tender RUQ hepatomegaly', matchTags: ['pic:pic_icterus', 'sym:abd_jaundice_dark_urine', 'grid:rhc'] },
      { label: 'Asterixis / confusion + hypoglycemia + prolonged INR = Acute Liver Failure!', matchTags: ['gcs:altered', 'hgt:any_hypo'] }
    ],
    redFlags: ['Any altered sensorium / asterixis / INR ≥1.5 / hypoglycemia = Acute Liver Failure (ICU/liver-unit alert!)', 'Pregnant female + Hep E = fulminant hepatic failure risk'],
    tests: {
      physical: ['Check scleral icterus, asterixis/flapping tremor, tender liver span, ascites, pregnancy status'],
      ancillary: ['STAT HGT + LFT (AST/ALT often >1000 in viral/toxin) + PT/INR', 'Viral panel (Anti-HAV IgM, Anti-HEV IgM, HBsAg, Anti-HCV)', 'Paracetamol level if ingestion, RFT, VBG/Lactate, Ammonia']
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
      { tag: 'resp:resp_dec_right', weight: 14, label: 'Right basal pleural effusion / dec air entry' },
      { tag: 'resp:resp_dullness', weight: 10, label: 'Right basal dullness' },
      { tag: 'abd:abd_murphy', weight: 10, label: 'RUQ intercostal punch tenderness' }
    ],
    summary: 'Very common hepatic abscess in Indian ERs (Entamoeba histolytica or pyogenic); risks rupture into peritoneum, pleura, or pericardium (left lobe).',
    stabilization: 'IV Metronidazole (750 mg TID) + Ceftriaxone if pyogenic/septic; urgent ultrasound-guided pigtail drainage if >5–10 cm, left-lobe (pericardial rupture risk), or impending rupture.',
    commonFindings: [
      { label: 'High fever with rigors + localized RHC/intercostal tenderness + right basal creps/effusion', matchTags: ['temp:any_fever', 'grid:rhc', 'resp:resp_dec_right'] }
    ],
    redFlags: ['Sudden generalized peritonism or shock = intraperitoneal rupture', 'Left-lobe abscess + chest pain/Muffled sounds = pericardial rupture!'],
    tests: {
      physical: ['Test right lower intercostal tenderness & liver span, auscultate right lung base'],
      ancillary: ['Bedside Liver Ultrasound / CECT Abdomen', 'CBC, LFT (raised ALP), PT/INR, Blood cultures']
    }
  },
  {
    id: 'sbp_cirrhosis',
    name: 'Spontaneous Bacterial Peritonitis (SBP) / Decompensated CLD',
    severity: 'CRITICAL',
    chiefComplaints: ['abd_pain', 'fever', 'ams'],
    crossCutting: true,
    basePrior: 12,
    signals: [
      { tag: 'hx:hx_cld', weight: 28, label: 'Known CLD / cirrhosis', redFlag: true },
      { tags: ['abd:abd_distension', 'abd:abd_ascites'], weight: 24, label: 'Ascites / shifting dullness' },
      { tag: 'temp:any_fever', weight: 16, label: 'Fever (or subtle hypothermia)' },
      { tag: 'abd:abd_tenderness', weight: 14, label: 'Diffuse abdominal tenderness' },
      { tag: 'pic:pic_icterus', weight: 12, label: 'Icterus' },
      { tag: 'pic:pic_edema', weight: 10, label: 'Pedal edema' },
      { tag: 'gcs:altered', weight: 14, label: 'Hepatic encephalopathy trigger' }
    ],
    summary: 'Ascitic fluid infection in cirrhotic patients; frequently presents subtly with worsening encephalopathy, AKI, or mild abdominal pain rather than classic peritonitis.',
    stabilization: 'Diagnostic paracentesis IMMEDIATELY before antibiotics! Start IV Cefotaxime 2 g (or Ceftriaxone) + IV Albumin (1.5 g/kg day 1) to prevent hepatorenal syndrome.',
    commonFindings: [
      { label: 'Cirrhosis/ascites + new fever, abdominal pain, worsening encephalopathy, or AKI', matchTags: ['hx:hx_cld', 'abd:abd_distension', 'gcs:altered'] }
    ],
    redFlags: ['Wait-and-watch kills in cirrhosis: tap ANY decompensated cirrhotic admitted with ascites!', 'Polymicrobial ascitic tap = secondary peritonitis (perforated viscus — needs CT & surgery)'],
    tests: {
      physical: ['Check shifting dullness, asterixis, jaundice, PR for occult melena'],
      ancillary: ['Diagnostic Ascitic Tap (PMN ≥250 cells/mm³, culture in blood-culture bottles, protein/LDH/glucose)', 'CBC, RFT, LFT, INR, Blood cultures, Lactate']
    }
  },
  {
    id: 'op_poisoning',
    name: 'Organophosphate (OP) / Carbamate Pesticide Poisoning',
    severity: 'CRITICAL',
    chiefComplaints: ['ams', 'sob', 'vomiting_diarrhea'],
    crossCutting: true,
    basePrior: 12,
    signals: [
      { tags: ['sym:ams_op_salivation', 'sym:sob_salivation'], weight: 32, label: 'Excess salivation / bronchorrhea / garlic odor', redFlag: true },
      { tags: ['sym:ams_pesticide', 'sym:sob_pesticide'], weight: 34, label: 'Pesticide ingestion / exposure', redFlag: true },
      { tag: 'eye:pup_pinpoint', weight: 28, label: 'Pinpoint pupils (miosis)', redFlag: true },
      { tag: 'skin:gen_diaphoresis', weight: 20, label: 'Profuse sweating / secretions' },
      { tag: 'resp:resp_creps', weight: 20, label: 'Bronchorrhea / pulmonary creps', redFlag: true },
      { tag: 'hr:any_brady', weight: 18, label: 'Muscarinic bradycardia' },
      { tag: 'sym:ams_substance', weight: 14, label: 'Suspected ingestion' },
      { tag: 'hx:hx_toxin', weight: 18, label: 'Pesticide / toxin exposure' }
    ],
    summary: 'Cholinergic crisis (DUMBELS + nicotinic weakness) from pesticide ingestion/skin exposure; death occurs rapidly from bronchorrhea, laryngospasm, and respiratory muscle paralysis.',
    stabilization: 'Remove contaminated clothes & wash skin (wear PPE!), airway suctioning + O₂; IV Atropine 2–5 mg bolus, DOUBLING every 3–5 min until lungs are clear/dry (do NOT chase pupil dilation!) → Atropine infusion + IV Pralidoxime (PAM) 1–2 g.',
    commonFindings: [
      { label: 'SLUDGE/DUMBELS: Salivation, bronchorrhea, pinpoint pupils, bradycardia, sweating, vomiting/diarrhea', matchTags: ['eye:pup_pinpoint', 'resp:resp_creps', 'skin:gen_diaphoresis', 'hr:any_brady'] },
      { label: 'Nicotinic fasciculations progressing to respiratory muscle paralysis (Intermediate Syndrome)', matchTags: ['sym:ams_op_salivation'] }
    ],
    redFlags: ['Atropinize aggressively until chest secretions dry — under-atropinization causes hypoxic arrest', 'Avoid succinylcholine if intubating (prolonged paralysis via inhibited pseudocholinesterase)', 'Watch 24–72h for Intermediate Syndrome (neck flexor/respiratory weakness)'],
    tests: {
      physical: ['Check lung fields for bronchorrhea, pupil size, fasciculations, neck flexor strength, garlic/kerosene smell'],
      ancillary: ['VBG/ABG + Lactate + Electrolytes', 'ECG (QTc prolongation)', 'Serum Pseudocholinesterase (confirmatory — NEVER delay Atropine for result!)']
    }
  },
  {
    id: 'corrosive_ingestion',
    name: 'Corrosive / Acid-Alkali Ingestion',
    severity: 'CRITICAL',
    chiefComplaints: ['abd_pain', 'gi_bleed', 'vomiting_diarrhea', 'rash_anaphylaxis'],
    crossCutting: false,
    basePrior: 8,
    signals: [
      { tag: 'sym:gib_caustic', weight: 38, label: 'Acid / alkali / corrosive ingestion', redFlag: true },
      { tag: 'po:po_burns_ulcer', weight: 32, label: 'Oral mucosal burns / ulcers', redFlag: true },
      { tag: 'skin:gen_stridor', weight: 28, label: 'Stridor / laryngeal edema', redFlag: true },
      { tag: 'po:po_hematemesis', weight: 14, label: 'Hematemesis' },
      { tag: 'abd:abd_peritonism', weight: 16, label: 'Peritonism (gastric perforation!)' }
    ],
    summary: 'Chemical burn of oropharynx, esophagus, and stomach (toilet cleaner/acid/alkali); immediate threats are airway edema and acute gastroesophageal perforation.',
    stabilization: 'Early awake/video intubation if stridor, drooling, or hoarseness; NPO, IV fluids + IV PPI. NEVER induce emesis, NEVER give activated charcoal/neutralizers, NEVER pass a blind NG tube!',
    commonFindings: [
      { label: 'Drooling, odynophagia, oral burns, stridor, epigastric/retrosternal pain', matchTags: ['po:po_burns_ulcer', 'skin:gen_stridor', 'sym:gib_caustic'] }
    ],
    redFlags: ['Absence of oral burns does NOT exclude severe esophageal/gastric necrosis!', 'Subcutaneous emphysema, rigid abdomen, or severe acidosis = perforation (emergent OR)'],
    tests: {
      physical: ['Inspect lips/palate/uvula gently, listen for stridor, palpate neck for crepitus & abdomen for peritonism'],
      ancillary: ['Erect CXR (pneumomediastinum / free air)', 'VBG + Lactate (acidosis predicts necrosis), CBC, Type & crossmatch', 'Upper GI Endoscopy within 12–24h if no perforation']
    }
  },
  {
    id: 'pulmonary_tb',
    name: 'Pulmonary Tuberculosis / TB Effusion / Massive Hemoptysis',
    severity: 'URGENT',
    chiefComplaints: ['sob', 'chest_pain', 'fever'],
    crossCutting: false,
    basePrior: 13,
    signals: [
      { tags: ['sym:sob_chronic_tb', 'sym:fev_chronic_cough'], weight: 26, label: 'Chronic cough (>2 wks)', redFlag: true },
      { tags: ['sym:sob_night_sweats', 'sym:fev_night_sweats'], weight: 20, label: 'Night sweats / weight loss' },
      { tags: ['sym:cp_hemoptysis', 'sym:sob_hemoptysis'], weight: 22, label: 'Hemoptysis' },
      { tag: 'dur:gt3d', weight: 12, label: 'Prolonged duration (> 3 days)' },
      { tags: ['resp:resp_dec_left', 'resp:resp_dec_right', 'resp:resp_dullness'], weight: 14, label: 'Unilateral effusion / dullness / dec air entry' },
      { tag: 'hx:hx_immuno', weight: 12, label: 'Immunocompromised / HIV' },
      { tag: 'hx:hx_dm', weight: 8, label: 'Diabetes (TB risk)' }
    ],
    summary: 'High-prevalence respiratory emergency in India presenting with massive hemoptysis, large pleural effusion, destroyed-lung respiratory failure, or miliary/TB sepsis.',
    stabilization: 'Isolate/mask immediately! For massive hemoptysis (>200 mL): lay BLEEDING LUNG DOWN, protect airway, IV Tranexamic acid, urgent pulmonology/IR bronchial artery embolization; drain large symptomatic effusion carefully.',
    commonFindings: [
      { label: 'Chronic cough >2 weeks, evening fever/night sweats, weight loss, hemoptysis, apical creps or stony dullness', matchTags: ['sym:sob_chronic_tb', 'sym:fev_chronic_cough', 'sym:sob_hemoptysis'] }
    ],
    redFlags: ['Massive hemoptysis kills by ASPHYXIATION, not exsanguination — lateral decubitus bleeding-side down!', 'Check for TB meningitis if headache/altered sensorium coexists'],
    tests: {
      physical: ['Check percussion dullness (effusion), bronchial breath sounds, cervical lymphadenopathy, cachexia'],
      ancillary: ['Chest X-ray', 'Sputum AFB + CBNAAT (GeneXpert)', 'CBC, RFT, LFT (baseline pre-ATT), HIV screen, ABG if hypoxic']
    }
  },
  {
    id: 'enteric_typhoid',
    name: 'Enteric Fever (Typhoid) & Ileal Perforation Watch',
    severity: 'URGENT',
    chiefComplaints: ['fever', 'abd_pain', 'vomiting_diarrhea'],
    crossCutting: false,
    basePrior: 12,
    signals: [
      { tag: 'dur:gt3d', weight: 16, label: 'Fever > 3 days' },
      { tag: 'temp:any_fever', weight: 14, label: 'High sustained fever' },
      { tag: 'hr:brady', weight: 14, label: 'Relative bradycardia (Faget sign)' },
      { tags: ['grid:rif', 'grid:umbilical'], weight: 14, label: 'RIF / central abdominal tenderness' },
      { tag: 'abd:abd_peritonism', weight: 22, label: 'Peritonism (ileal perforation!)', redFlag: true },
      { tag: 'sym:fev_diarrhea', weight: 10, label: 'Pea-soup diarrhea / abdominal pain' }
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
  {
    id: 'urinary_retention_aki',
    name: 'Acute Urinary Retention (AUR) / Post-Renal AKI',
    severity: 'URGENT',
    chiefComplaints: ['abd_pain', 'flank_back_pain', 'ams'],
    crossCutting: false,
    basePrior: 12,
    signals: [
      { tag: 'sym:abd_urinary_retention', weight: 36, label: 'Unable to pass urine / suprapubic fullness', redFlag: true },
      { tag: 'grid:hypogastric', weight: 22, label: 'Hypogastric / suprapubic localization' },
      { tag: 'abd:abd_mass', weight: 20, label: 'Palpable distended bladder' },
      { tag: 'sym:vd_oliguria', weight: 16, label: 'Oliguria / anuria' },
      { tag: 'demo:elderly', weight: 10, label: 'Elderly (BPH / catheter block)' },
      { tag: 'pocus:pocus_hydro', weight: 18, label: 'Bilateral hydronephrosis on POCUS' },
      { tag: 'abg:abg_hyper_k', weight: 16, label: 'Hyperkalemia from post-renal AKI', redFlag: true }
    ],
    summary: 'Painful bladder outlet obstruction (BPH, stricture, clots, stones, anticholinergics) or spinal cord compression; major reversible cause of acute delirium and hyperkalemic AKI in elderly.',
    stabilization: 'Gentle Foley catheterization (use coude tip if BPH; urology SPC if urethral trauma/blood at meatus); check K⁺ immediately & monitor for post-obstructive diuresis.',
    commonFindings: [
      { label: 'Suprapubic pain + tender dull midline mass + inability to void (or overflow agitation in elderly)', matchTags: ['sym:abd_urinary_retention', 'grid:hypogastric', 'abd:abd_mass'] }
    ],
    redFlags: ['Urinary retention + back pain + leg numbness/lax anal tone = CAUDA EQUINA SYNDROME!', 'Check ECG & K⁺ immediately if obstructed >12–24h'],
    tests: {
      physical: ['Percuss/palpate suprapubic bladder, PR exam for prostate/stool impaction, brief lower limb neuro + saddle check'],
      ancillary: ['Bedside Bladder & Renal POCUS', 'RFT + Electrolytes (K⁺) + Urinalysis + ECG']
    }
  },
  {
    id: 'preeclampsia_eclampsia',
    name: 'Severe Preeclampsia / Eclampsia / HELLP',
    severity: 'CRITICAL',
    chiefComplaints: ['headache', 'ams', 'abd_pain', 'sob'],
    crossCutting: true,
    requiresFemale: true,
    basePrior: 10,
    signals: [
      { tag: 'demo:pregnant', weight: 30, label: 'Pregnant patient', redFlag: true },
      { tag: 'demo:preg_possible', weight: 14, label: 'Possible pregnancy / postpartum' },
      { tag: 'bp:sev_hyper', weight: 30, label: 'BP ≥ 160–180 / 110–120', redFlag: true },
      { tag: 'bp:any_hyper', weight: 18, label: 'Hypertension in pregnancy' },
      { tag: 'cns:cns_seizure', weight: 28, label: 'Eclamptic seizure!', redFlag: true },
      { tag: 'sym:ha_blurred_vision', weight: 16, label: 'Visual disturbances / scotoma' },
      { tags: ['grid:rhc', 'grid:epigastric'], weight: 14, label: 'RUQ / epigastric liver capsule pain (HELLP)' },
      { tag: 'pic:pic_edema', weight: 10, label: 'Edema' },
      { tag: 'demo:elderly', weight: -35, label: 'Post-menopausal age' }
    ],
    summary: 'Obstetric hypertensive crisis (≥20 weeks gestation up to 6 weeks postpartum) causing seizures (Eclampsia), hepatic rupture/HELLP, stroke, and pulmonary edema.',
    stabilization: 'IV Magnesium Sulfate STAT (4 g IV load over 15–20 min + 1 g/hr infusion, or Pritchard IM if no pump!) to stop/prevent seizures + IV Labetalol / oral Nifedipine to bring BP <160/110 + urgent OB/GYN delivery!',
    commonFindings: [
      { label: 'Pregnant/postpartum + HTN + severe headache/visual scotomata + RUQ/epigastric pain + brisk reflexes', matchTags: ['demo:pregnant', 'bp:any_hyper', 'grid:rhc', 'sym:ha_visual_halos'] },
      { label: 'New seizure in pregnancy/postpartum = Eclampsia until proven otherwise', matchTags: ['cns:cns_seizure'] }
    ],
    redFlags: ['Can occur up to 4–6 WEEKS POSTPARTUM!', 'Avoid ACEi/ARBs; watch MgSO₄ toxicity (loss of patellar reflex, RR <12 → IV Calcium Gluconate)'],
    tests: {
      physical: ['Check BP, patellar reflexes & clonus, RUQ tenderness, lung bases (pulmonary edema), fetal heart'],
      ancillary: ['Urine Dipstick (proteinuria)', 'CBC (platelets <100k = HELLP), LFT (elevated AST/ALT), LDH, RFT, Coag']
    }
  },
  {
    id: 'testicular_torsion',
    name: 'Testicular Torsion (Acute Scrotum)',
    severity: 'CRITICAL',
    chiefComplaints: ['abd_pain', 'flank_back_pain'],
    crossCutting: false,
    basePrior: 6,
    signals: [
      { tag: 'sym:abd_scrotal_groin', weight: 40, label: 'Acute scrotal / groin pain', redFlag: true },
      { tag: 'demo:male', weight: 12, label: 'Male patient' },
      { tag: 'demo:young', weight: 14, label: 'Young male' },
      { tag: 'sym:abd_sudden_severe', weight: 14, label: 'Sudden severe onset' },
      { tags: ['grid:rif', 'grid:lif', 'grid:hypogastric'], weight: 10, label: 'Referred lower abdominal pain' },
      { tag: 'demo:female', weight: -40, label: 'Female excludes testicular torsion' }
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
    id: 'heat_stroke',
    name: 'Heat Stroke / Severe Hyperthermia',
    severity: 'CRITICAL',
    chiefComplaints: ['ams', 'fever', 'syncope'],
    crossCutting: true,
    basePrior: 8,
    signals: [
      { tag: 'sym:ams_heat_exertion', weight: 32, label: 'Heat wave / exertion exposure', redFlag: true },
      { tag: 'temp:high_fever', weight: 30, label: 'Temp ≥ 103°F (Hyperthermia)', redFlag: true },
      { tag: 'gcs:altered', weight: 20, label: 'CNS dysfunction (delirium / coma)', redFlag: true },
      { tag: 'hr:any_tachy', weight: 10, label: 'Marked tachycardia' },
      { tag: 'bp:any_hypo', weight: 10, label: 'Hypotension' }
    ],
    summary: 'Core hyperthermia (typically ≥104–105°F) WITH CNS dysfunction causing multiorgan failure (rhabdomyolysis, DIC, AKI, liver injury); common in Indian summer heat waves.',
    stabilization: 'COOL FIRST, TRANSPORT/TEST SECOND! Strip clothing, ice packs to neck/axillae/groin + cold water misting + high-speed fans (or cold-water immersion); IV cooled NS; stop active cooling around 101–102°F to avoid overshoot.',
    commonFindings: [
      { label: 'Temp ≥103–105°F + delirium/seizure/coma during heat exposure; skin may be hot-dry OR sweating (exertional)', matchTags: ['temp:high_fever', 'gcs:altered', 'sym:ams_heat_exertion'] }
    ],
    redFlags: ['Antipyretics (paracetamol/NSAIDs) DO NOT WORK in heat stroke and worsen liver/renal injury!', 'Watch for hyperkalemia, rhabdomyolysis, and DIC'],
    tests: {
      physical: ['Measure core rectal/esophageal temp if possible, serial GCS, check muscle rigidity (NMS/serotonin mimic)'],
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
      { tags: ['sym:lp_snake_bite', 'sym:nd_snakebite'], weight: 40, label: 'Snakebite / fang marks', redFlag: true },
      { tag: 'sym:nd_ptosis', weight: 32, label: 'Drooping eyelids (ptosis)', redFlag: true },
      { tags: ['sym:nd_diplopia', 'sym:nd_dysphagia'], weight: 20, label: 'Diplopia / dysphagia / bulbar palsy' },
      { tag: 'sym:lp_local_bleed', weight: 22, label: 'Active local bleeding / coagulopathy' },
      { tag: 'sym:lp_warm_erythema', weight: 10, label: 'Rapid local limb swelling' },
      { tag: 'skin:gen_petechiae', weight: 12, label: 'Bleeding / ecchymosis' },
      { tag: 'bp:any_hypo', weight: 12, label: 'Envenomation shock' }
    ],
    summary: 'Common rural/peri-urban Indian ER emergency: Russell/Saw-scaled Viper causes local necrosis, coagulopathy/DIC, and AKI; Cobra/Krait causes descending neuroparalysis (ptosis → respiratory arrest).',
    stabilization: 'Immobilize limb cleanly (NO tourniquet, NO cutting/sucking!), airway readiness; perform 20-min Whole Blood Clotting Test (20WBCT). If incoagulable OR neurotoxicity OR systemic/rapid swelling → Polyvalent Anti-Snake Venom (ASV, 10 vials IV over 1h) + Neostigmine/Atropine trial if neurotoxic!',
    commonFindings: [
      { label: 'Bite marks + rapid limb swelling/blistering + gum/venipuncture bleeding (Viper)', matchTags: ['sym:lp_snake_bite', 'skin:gen_petechiae'] },
      { label: 'Early morning krait bite (painless!) → ptosis, diplopia, dysphagia, broken-neck sign (Elapid)', matchTags: ['sym:nd_ptosis_bite', 'sym:nd_vertigo_diplopia'] }
    ],
    redFlags: ['Krait bites during sleep are often PAINLESS with minimal local swelling — unexplained acute ptosis/bulbar palsy in India = Krait until proven otherwise!', 'Watch closely for ASV anaphylaxis (keep Epinephrine drawn up!)'],
    tests: {
      physical: ['Check ptosis (upward gaze test), single-breath count (<20 = impending resp failure), gum bleeding, mark limb swelling edge hourly'],
      ancillary: ['20-Minute Whole Blood Clotting Test (20WBCT) STAT', 'CBC, PT/INR, RFT, Electrolytes (K⁺), Urine output/hematuria, VBG']
    }
  },
  {
    id: 'deep_neck_abscess',
    name: 'Deep Neck Space Infection / Quinsy (Airway Threat)',
    severity: 'CRITICAL',
    chiefComplaints: ['fever', 'sob', 'rash_anaphylaxis'],
    crossCutting: true,
    basePrior: 8,
    signals: [
      { tag: 'po:po_trismus', weight: 32, label: 'Trismus', redFlag: true },
      { tag: 'po:po_exudate', weight: 28, label: 'Tonsillar exudate / uvular deviation', redFlag: true },
      { tag: 'skin:gen_stridor', weight: 30, label: 'Stridor / airway threat', redFlag: true },
      { tag: 'po:po_angioedema', weight: 16, label: 'Oropharyngeal / floor-of-mouth swelling' },
      { tag: 'temp:any_fever', weight: 12, label: 'Fever' }
    ],
    summary: 'Peritonsillar abscess (quinsy), Ludwig angina, or retropharyngeal abscess capable of rapid fatal upper-airway obstruction and mediastinitis.',
    stabilization: 'Keep sitting upright, ENT + Anesthesia emergency airway readiness (awake fiberoptic/surgical cricothyrotomy if needed; avoid paralyzing without backup!), IV Ampicillin-Sulbactam / Ceftriaxone + Metronidazole + Dexamethasone.',
    commonFindings: [
      { label: 'Fever, trismus, muffled "hot potato" voice, drooling, uvular deviation, brawny submandibular floor-of-mouth swelling', matchTags: ['po:po_trismus', 'po:po_exudate', 'skin:gen_stridor'] }
    ],
    redFlags: ['Trismus + floor-of-mouth elevation + stridor = Ludwig angina (impending airway loss!)'],
    tests: {
      physical: ['Inspect mouth gently without aggressive tongue depressor if stridor, palpate submandibular space & neck'],
      ancillary: ['CT Neck with contrast (ONLY if airway stable!)', 'CBC, Blood cultures, ENT urgent needle aspiration / I&D']
    }
  }
];
