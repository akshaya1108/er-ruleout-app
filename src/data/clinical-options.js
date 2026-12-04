export const CHIEF_COMPLAINTS = [
  {
    id: 'chest_pain',
    label: 'Chest Pain',
    prioritySections: ['ecg', 'respCvs'],
    symptoms: [
      { id: 'cp_pressure', label: 'Central crushing / pressure' },
      { id: 'cp_radiate_arm_jaw', label: 'Radiates to arm / jaw' },
      { id: 'cp_tearing_back', label: 'Sudden tearing / radiates to back' },
      { id: 'cp_pleuritic', label: 'Pleuritic (worse on inspiration)' },
      { id: 'cp_exertional', label: 'Exertional / relieved by rest' },
      { id: 'cp_positional', label: 'Better leaning forward' },
      { id: 'cp_reproducible', label: 'Reproducible on palpation' },
      { id: 'cp_hemoptysis', label: 'Hemoptysis' },
      { id: 'cp_post_meal', label: 'Burning / post-meal / reflux' }
    ]
  },
  {
    id: 'sob',
    label: 'Shortness of Breath / Dyspnea',
    prioritySections: ['respCvs', 'ecg'],
    symptoms: [
      { id: 'sob_orthopnea', label: 'Orthopnea / PND' },
      { id: 'sob_acute_sudden', label: 'Sudden onset at rest' },
      { id: 'sob_productive_cough', label: 'Productive cough / sputum' },
      { id: 'sob_wheeze_hx', label: 'Chest tightness / audible wheeze' },
      { id: 'sob_pleuritic', label: 'Pleuritic chest pain' },
      { id: 'sob_hemoptysis', label: 'Hemoptysis' },
      { id: 'sob_throat_tight', label: 'Throat tightness / allergen exposure' },
      { id: 'sob_polyuria', label: 'Polyuria / polydipsia' },
      { id: 'sob_chronic_tb', label: 'Chronic cough / weight loss / night sweats' },
      { id: 'sob_salivation_op', label: 'Salivation / bronchorrhea / pesticide' }
    ]
  },
  {
    id: 'abd_pain',
    label: 'Abdominal Pain',
    prioritySections: ['abdomen', 'pvPrPo'],
    symptoms: [
      { id: 'abd_sudden_severe', label: 'Sudden catastrophic onset' },
      { id: 'abd_migratory_rif', label: 'Periumbilical migrating to RIF' },
      { id: 'abd_post_fatty', label: 'Post-prandial / fatty food' },
      { id: 'abd_radiate_back', label: 'Radiates to back' },
      { id: 'abd_colicky_groin', label: 'Loin-to-groin colicky' },
      { id: 'abd_bilious_vomit', label: 'Bilious vomiting / obstipation' },
      { id: 'abd_missed_menses', label: 'Amenorrhea / missed period' },
      { id: 'abd_loose_stools', label: 'Watery / bloody diarrhea' },
      { id: 'abd_dysuria', label: 'Dysuria / urinary frequency' },
      { id: 'abd_jaundice_dark_urine', label: 'Jaundice / dark urine / anorexia' },
      { id: 'abd_urinary_retention', label: 'Unable to pass urine / suprapubic fullness' },
      { id: 'abd_scrotal_groin', label: 'Scrotal / groin pain' }
    ]
  },
  {
    id: 'ams',
    label: 'Altered Mental Status / Coma',
    prioritySections: ['neuro', 'vbgAbg'],
    symptoms: [
      { id: 'ams_sudden', label: 'Sudden onset' },
      { id: 'ams_gradual', label: 'Gradual / progressive over days' },
      { id: 'ams_fluctuating', label: 'Fluctuating / delirious' },
      { id: 'ams_substance', label: 'Suspected pill / toxin ingestion' },
      { id: 'ams_op_salivation', label: 'Salivation / garlic odor / pesticide' },
      { id: 'ams_alcohol_cessation', label: 'Recent alcohol cessation / tremulous' },
      { id: 'ams_polyuria', label: 'Polyuria / fruity breath' },
      { id: 'ams_headache_vomit', label: 'Preceding headache / vomiting' },
      { id: 'ams_missed_dialysis', label: 'Missed dialysis / oliguria' },
      { id: 'ams_heat_exertion', label: 'Heat wave / outdoor exertion' }
    ]
  },
  {
    id: 'fever',
    label: 'Fever / Suspected Sepsis',
    prioritySections: ['respCvs', 'general'],
    symptoms: [
      { id: 'fev_rigors', label: 'Chills / rigors' },
      { id: 'fev_cough', label: 'Cough / purulent sputum' },
      { id: 'fev_chronic_cough', label: 'Cough > 2 wks / weight loss / night sweats' },
      { id: 'fev_dysuria', label: 'Dysuria / flank pain' },
      { id: 'fev_neck_headache', label: 'Headache / photophobia' },
      { id: 'fev_myalgia_retro', label: 'Severe myalgia / retro-orbital pain' },
      { id: 'fev_eschar_conjunctiva', label: 'Eschar / red eyes / calf pain' },
      { id: 'fev_jaundice_ruq', label: 'Jaundice / dark urine / RUQ pain' },
      { id: 'fev_wound_pain', label: 'Rapidly spreading skin pain / wound' },
      { id: 'fev_diarrhea', label: 'Profuse diarrhea / abd cramps' }
    ]
  },
  {
    id: 'headache',
    label: 'Acute Headache',
    prioritySections: ['neuro', 'general'],
    symptoms: [
      { id: 'ha_thunderclap', label: 'Thunderclap (peak < 1 min)' },
      { id: 'ha_worst_life', label: 'Worst headache of life' },
      { id: 'ha_photophobia', label: 'Photophobia / neck pain' },
      { id: 'ha_visual_halos', label: 'Blurred vision / colored halos / scotoma' },
      { id: 'ha_unilateral_pulsatile', label: 'Unilateral throbbing + nausea' },
      { id: 'ha_early_morning', label: 'Worse lying down / projectile vomit' },
      { id: 'ha_trauma', label: 'Recent head trauma / fall' }
    ]
  },
  {
    id: 'syncope',
    label: 'Syncope / Presyncope',
    prioritySections: ['ecg', 'respCvs'],
    symptoms: [
      { id: 'syn_exertional', label: 'During exertion' },
      { id: 'syn_no_prodrome', label: 'Sudden without prodrome' },
      { id: 'syn_palpitations', label: 'Preceding palpitations' },
      { id: 'syn_prodrome_vagal', label: 'Warmth / nausea / prolonged standing' },
      { id: 'syn_postural', label: 'On standing up quickly' },
      { id: 'syn_melena_bleed', label: 'Black stools / heavy bleeding' },
      { id: 'syn_chest_sob', label: 'Associated chest pain or SOB' },
      { id: 'syn_tongue_bite', label: 'Witnessed convulsions / post-ictal' }
    ]
  },
  {
    id: 'neuro_deficit',
    label: 'Focal Weakness / Stroke Symptoms',
    prioritySections: ['neuro', 'ecg'],
    symptoms: [
      { id: 'nd_sudden', label: 'Sudden onset (< 4.5 hrs / wake-up)' },
      { id: 'nd_face_arm_speech', label: 'Facial droop / arm drift / slurred speech' },
      { id: 'nd_severe_headache', label: 'Severe headache + vomiting' },
      { id: 'nd_seizure_prior', label: 'Followed a witnessed seizure' },
      { id: 'nd_back_pain_saddle', label: 'Severe back pain + saddle numbness / urinary retention' },
      { id: 'nd_vertigo_diplopia', label: 'Vertigo / diplopia / dysphagia' },
      { id: 'nd_ptosis_bite', label: 'Ptosis / bulbar palsy / snakebite' },
      { id: 'nd_ear_pain_lmn', label: 'Isolated forehead + lower face weakness' }
    ]
  },
  {
    id: 'palpitations',
    label: 'Palpitations / Arrhythmia',
    prioritySections: ['ecg', 'respCvs'],
    symptoms: [
      { id: 'palp_sudden_regular', label: 'Sudden on/off rapid regular pounding' },
      { id: 'palp_irregular', label: 'Irregular / chaotic beats' },
      { id: 'palp_chest_pain', label: 'Associated chest pain' },
      { id: 'palp_dizzy_syncope', label: 'Dizziness / near-syncope' },
      { id: 'palp_weight_tremor', label: 'Heat intolerance / weight loss / tremor' },
      { id: 'palp_missed_dialysis', label: 'Missed dialysis / oliguria' },
      { id: 'palp_stimulant', label: 'Caffeine / stimulant / decongestant use' }
    ]
  },
  {
    id: 'gi_bleed',
    label: 'GI Bleed (Hematemesis / Melena / PR)',
    prioritySections: ['pvPrPo', 'abdomen'],
    symptoms: [
      { id: 'gib_hematemesis', label: 'Frank hematemesis / coffee-ground' },
      { id: 'gib_melena', label: 'Black tarry stools (melena)' },
      { id: 'gib_bright_pr', label: 'Bright red blood per rectum' },
      { id: 'gib_retching_first', label: 'Forceful retching before bleeding' },
      { id: 'gib_nsaid', label: 'NSAID / steroid / PPI-naïve' },
      { id: 'gib_cirrhosis', label: 'Known liver disease / varices' },
      { id: 'gib_painless_mass', label: 'Painless bleeding / straining' },
      { id: 'gib_dizzy', label: 'Dizziness / orthostasis' },
      { id: 'gib_caustic', label: 'Acid / corrosive / caustic ingestion' }
    ]
  },
  {
    id: 'trauma',
    label: 'Trauma / Acute Hemorrhage',
    prioritySections: ['respCvs', 'abdomen'],
    symptoms: [
      { id: 'tr_blunt_abd', label: 'Blunt abdominal / handlebar / seatbelt injury' },
      { id: 'tr_chest_impact', label: 'Chest impact / penetrating chest wound' },
      { id: 'tr_head_loc', label: 'Head trauma / loss of consciousness / lucid interval' },
      { id: 'tr_pelvis_longbone', label: 'Pelvic pain / femur deformity' },
      { id: 'tr_visible_bleed', label: 'Major external blood loss' },
      { id: 'tr_neck_spine', label: 'Midline neck / back pain' }
    ]
  },
  {
    id: 'vomiting_diarrhea',
    label: 'Vomiting / Diarrhea',
    prioritySections: ['abdomen', 'vbgAbg'],
    symptoms: [
      { id: 'vd_food_sick', label: 'Acute watery diarrhea / sick contacts' },
      { id: 'vd_bloody_stool', label: 'Bloody / mucoid diarrhea' },
      { id: 'vd_obstipation', label: 'Unable to pass flatus / feculent vomit' },
      { id: 'vd_epigastric_back', label: 'Severe epigastric pain to back' },
      { id: 'vd_polyuria_thirst', label: 'Polyuria / extreme thirst' },
      { id: 'vd_early_morning', label: 'Projectile vomiting without nausea' },
      { id: 'vd_oliguria', label: 'Minimal urine output' }
    ]
  },
  {
    id: 'rash_anaphylaxis',
    label: 'Acute Rash / Swelling / Anaphylaxis',
    prioritySections: ['general', 'pvPrPo'],
    symptoms: [
      { id: 'ra_rapid_allergen', label: 'Minutes–hours after drug / food / sting' },
      { id: 'ra_wheeze_stridor', label: 'Wheeze / hoarse voice / throat tight' },
      { id: 'ra_hives', label: 'Generalized urticaria / pruritus' },
      { id: 'ra_nonblanching', label: 'Non-blanching petechiae / purpura' },
      { id: 'ra_pain_disprop', label: 'Pain out of proportion to erythema' },
      { id: 'ra_eschar_febrile', label: 'Eschar / febrile tropical rash' }
    ]
  },
  {
    id: 'flank_back_pain',
    label: 'Flank / Acute Back Pain',
    prioritySections: ['abdomen', 'neuro'],
    symptoms: [
      { id: 'fb_colicky_groin', label: 'Severe colicky radiating to groin' },
      { id: 'fb_hematuria', label: 'Visible hematuria' },
      { id: 'fb_fever_dysuria', label: 'Fever / chills / dysuria' },
      { id: 'fb_tearing_sudden', label: 'Sudden maximal tearing pain' },
      { id: 'fb_saddle_bowel', label: 'Saddle anesthesia / urinary retention / leg weakness' },
      { id: 'fb_mechanical', label: 'Worse on movement / after lifting' }
    ]
  },
  {
    id: 'limb_pain',
    label: 'Limb Pain / Swelling / Cold Limb',
    prioritySections: ['respCvs', 'general'],
    symptoms: [
      { id: 'lp_unilateral_swell', label: 'Unilateral calf / thigh swelling' },
      { id: 'lp_cold_pale_pulseless', label: 'Sudden pale / cold / pulseless / paresthesia' },
      { id: 'lp_warm_erythema', label: 'Warm spreading erythema' },
      { id: 'lp_pain_disprop', label: 'Severe pain out of proportion + crepitus / tense' },
      { id: 'lp_single_joint', label: 'Hot swollen single joint (cannot bear weight)' },
      { id: 'lp_sob_chest', label: 'Associated dyspnea / pleuritic pain' },
      { id: 'lp_snake_bite', label: 'Snakebite / fang marks / local bleed' }
    ]
  }
];

export const DURATIONS = [
  { id: 'lt1h', label: '< 1 hr' },
  { id: '1_6h', label: '1–6 hrs' },
  { id: '6_24h', label: '6–24 hrs' },
  { id: '1_3d', label: '1–3 days' },
  { id: 'gt3d', label: '> 3 days' }
];

export const VITALS_CONFIG = [
  {
    key: 'bp',
    label: 'Blood Pressure (mmHg)',
    shortLabel: 'BP',
    icon: 'heart-pulse',
    unit: 'mmHg',
    type: 'bp',
    buckets: [
      { id: 'sev_hypo', label: 'Sev Hypo (<70)', level: 'critical' },
      { id: 'hypo', label: 'Hypotensive (<90)', level: 'high' },
      { id: 'normal', label: 'Normotensive', level: 'normal' },
      { id: 'hyper', label: 'Hypertensive (≥140/90)', level: 'warn' },
      { id: 'sev_hyper', label: 'Sev Hyper (≥180/120)', level: 'critical' }
    ]
  },
  {
    key: 'hr',
    label: 'Heart Rate (bpm)',
    shortLabel: 'HR',
    icon: 'activity',
    unit: 'bpm',
    type: 'single',
    placeholder: 'e.g. 112',
    buckets: [
      { id: 'sev_brady', label: 'Sev Brady (<40)', level: 'critical' },
      { id: 'brady', label: 'Brady (40–59)', level: 'warn' },
      { id: 'normal', label: 'Normal (60–100)', level: 'normal' },
      { id: 'tachy', label: 'Tachy (101–130)', level: 'warn' },
      { id: 'sev_tachy', label: 'Sev Tachy (>130)', level: 'critical' }
    ]
  },
  {
    key: 'rr',
    label: 'Respiratory Rate (/min)',
    shortLabel: 'RR',
    icon: 'wind',
    unit: '/min',
    type: 'single',
    placeholder: 'e.g. 26',
    buckets: [
      { id: 'brady', label: 'Bradypnea (<10)', level: 'critical' },
      { id: 'normal', label: 'Normal (12–20)', level: 'normal' },
      { id: 'tachy', label: 'Tachypnea (21–30)', level: 'warn' },
      { id: 'sev_tachy', label: 'Sev Tachypnea (>30)', level: 'critical' }
    ]
  },
  {
    key: 'temp',
    label: 'Temperature (°F)',
    shortLabel: 'Temp',
    icon: 'thermometer',
    unit: '°F',
    type: 'single',
    step: '0.1',
    placeholder: 'e.g. 101.8',
    buckets: [
      { id: 'hypo', label: 'Hypothermic (<95°F)', level: 'critical' },
      { id: 'normal', label: 'Normal (97–99.5°F)', level: 'normal' },
      { id: 'fever', label: 'Fever (99.6–102.9°F)', level: 'warn' },
      { id: 'high_fever', label: 'High Fever (≥103°F)', level: 'critical' }
    ]
  },
  {
    key: 'spo2',
    label: 'SpO₂ (%)',
    shortLabel: 'SpO₂',
    icon: 'gauge',
    unit: '%',
    type: 'spo2',
    placeholder: 'e.g. 88',
    buckets: [
      { id: 'normal', label: 'Normal (≥95%)', level: 'normal' },
      { id: 'mild_hypoxia', label: 'Mild Hypoxia (90–94%)', level: 'warn' },
      { id: 'mod_hypoxia', label: 'Mod Hypoxia (85–89%)', level: 'high' },
      { id: 'sev_hypoxia', label: 'Sev Hypoxia (<85%)', level: 'critical' }
    ],
    o2Modes: [
      { id: 'ra', label: 'Room Air' },
      { id: 'low_o2', label: 'Nasal / Mask O₂' },
      { id: 'high_o2', label: 'NRBM / NIV' }
    ]
  },
  {
    key: 'hgt',
    label: 'HGT (mg/dL)',
    shortLabel: 'HGT',
    icon: 'droplets',
    unit: 'mg/dL',
    type: 'single',
    placeholder: 'e.g. 54',
    buckets: [
      { id: 'sev_hypo', label: 'Sev Hypo (<40)', level: 'critical' },
      { id: 'hypo', label: 'Hypo (40–69)', level: 'high' },
      { id: 'normal', label: 'Normal (70–140)', level: 'normal' },
      { id: 'high', label: 'Elevated (141–250)', level: 'warn' },
      { id: 'crit_high', label: 'Critical High (>250)', level: 'critical' }
    ]
  }
];

export const RHYTHMS = [
  { id: 'sinus', label: 'Normal Sinus', normal: true },
  { id: 'sinus_tachy', label: 'Sinus Tachycardia' },
  { id: 'sinus_brady', label: 'Sinus Bradycardia' },
  { id: 'afib', label: 'AFib / Flutter' },
  { id: 'svt', label: 'SVT (Narrow Regular)' },
  { id: 'vt_vf', label: 'VT / VF (Wide / Arrest)' },
  { id: 'av_block', label: 'AV Block (2° / 3°)' },
  { id: 'paced', label: 'Paced Rhythm' }
];

export const ECG_FINDINGS = [
  { id: 'ecg_ste', label: 'ST Elevation' },
  { id: 'ecg_std_tinv', label: 'ST Depression / T-Inv' },
  { id: 'ecg_s1q3t3', label: 'S1Q3T3 / RBBB' },
  { id: 'ecg_peaked_t', label: 'Peaked T / Wide QRS' },
  { id: 'ecg_long_qt', label: 'Prolonged QTc' },
  { id: 'ecg_low_volt', label: 'Low Voltage / Alternans' }
];

export const PICCLE_OPTIONS = [
  { id: 'pic_pallor', label: 'Pallor' },
  { id: 'pic_icterus', label: 'Icterus' },
  { id: 'pic_cyanosis', label: 'Cyanosis' },
  { id: 'pic_clubbing', label: 'Clubbing' },
  { id: 'pic_lymph', label: 'Lymphadenopathy' },
  { id: 'pic_edema', label: 'Edema (Pedal / General)' }
];

export const EYE_PUPIL_OPTIONS = [
  { id: 'pup_perrl', label: 'PERRL (Normal)', normal: true },
  { id: 'pup_pinpoint', label: 'Pinpoint (Miosis)' },
  { id: 'pup_dilated', label: 'Dilated (Mydriasis)' },
  { id: 'pup_anisocoria', label: 'Anisocoria (Unequal)' },
  { id: 'pup_fixed', label: 'Fixed / Sluggish' },
  { id: 'eye_red_pain', label: 'Red Painful Eye / Hazy Cornea' },
  { id: 'eye_nystagmus', label: 'Nystagmus' }
];

export const GENERAL_SKIN_OPTIONS = [
  { id: 'gen_diaphoresis', label: 'Diaphoretic / Cold Clammy' },
  { id: 'gen_warm_flushed', label: 'Warm / Flushed' },
  { id: 'gen_petechiae', label: 'Petechiae / Purpura' },
  { id: 'gen_urticaria', label: 'Urticaria / Angioedema' },
  { id: 'gen_stridor', label: 'Stridor / Airway Threat' },
  { id: 'gen_dehydrated', label: 'Dry Mucosa / Poor Turgor' }
];

export const RESP_EXAM_OPTIONS = [
  { id: 'resp_clear', label: 'Chest Clear & B/L Equal Air Entry', normal: true },
  { id: 'resp_dec_left', label: 'Decreased Air Entry (Left)' },
  { id: 'resp_dec_right', label: 'Decreased Air Entry (Right)' },
  { id: 'resp_creps', label: 'Crepitations / Crackles' },
  { id: 'resp_wheeze', label: 'Wheeze / Rhonchi' },
  { id: 'resp_bronchial', label: 'Bronchial Breathing / Dullness' },
  { id: 'resp_trach_emphys', label: 'Tracheal Shift / Subcut Emphysema' }
];

export const CVS_EXAM_OPTIONS = [
  { id: 'cvs_normal', label: 'S1/S2 Normal, No Murmur', normal: true },
  { id: 'cvs_muffled', label: 'Muffled Heart Sounds' },
  { id: 'cvs_murmur', label: 'New / Loud Murmur' },
  { id: 'cvs_jvp', label: 'Raised JVP' },
  { id: 'cvs_pulse_deficit', label: 'Pulse Deficit / Asymmetric BP' },
  { id: 'cvs_crt_prolonged', label: 'CRT > 3 sec / Cold Extremities' },
  { id: 'cvs_calf_dvt', label: 'Unilateral Calf Swelling / Tenderness' },
  { id: 'cvs_absent_limb_pulse', label: 'Absent Distal Limb Pulse' }
];

export const GCS_E = [
  { val: 4, label: 'E4 Spontaneous' },
  { val: 3, label: 'E3 To Voice' },
  { val: 2, label: 'E2 To Pain' },
  { val: 1, label: 'E1 None' }
];

export const GCS_V = [
  { val: 5, label: 'V5 Oriented' },
  { val: 4, label: 'V4 Confused' },
  { val: 3, label: 'V3 Inappropriate Words' },
  { val: 2, label: 'V2 Incomprehensible' },
  { val: 1, label: 'V1 None' }
];

export const GCS_M = [
  { val: 6, label: 'M6 Obeys Commands' },
  { val: 5, label: 'M5 Localizes Pain' },
  { val: 4, label: 'M4 Withdraws' },
  { val: 3, label: 'M3 Flexion (Decorticate)' },
  { val: 2, label: 'M2 Extension (Decerebrate)' },
  { val: 1, label: 'M1 None' }
];

export const NEURO_EXAM_OPTIONS = [
  { id: 'cns_no_focal', label: 'No Focal Deficit', normal: true },
  { id: 'cns_hemiparesis', label: 'Hemiparesis / Facial Droop' },
  { id: 'cns_aphasia', label: 'Aphasia / Dysarthria' },
  { id: 'cns_meningism', label: 'Neck Stiffness / Meningism' },
  { id: 'cns_seizure', label: 'Active Seizure / Post-ictal' },
  { id: 'cns_ataxia', label: 'Ataxia / Cerebellar Signs' },
  { id: 'cns_paraplegia', label: 'B/L Leg Weakness / Sensory Level' }
];

export const ABDOMEN_OPTIONS = [
  { id: 'abd_soft', label: 'Soft & Non-Tender (Normal)', normal: true },
  { id: 'abd_tenderness', label: 'Tenderness', usesGrid: true },
  { id: 'abd_guarding', label: 'Guarding / Rebound', usesGrid: true },
  { id: 'abd_rigidity', label: 'Board-like Rigidity', usesGrid: true },
  { id: 'abd_mass', label: 'Palpable Mass / Organomegaly', usesGrid: true },
  { id: 'abd_bs_absent', label: 'Absent Bowel Sounds' },
  { id: 'abd_bs_hyper', label: 'Hyperactive Bowel Sounds' },
  { id: 'abd_murphy', label: "Murphy's Sign (+)" },
  { id: 'abd_renal_punch', label: 'Renal / CVA Tenderness' },
  { id: 'abd_hernia', label: 'Irreducible / Tender Hernia' },
  { id: 'abd_distension', label: 'Distension / Shifting Dullness' }
];

export const ABDOMEN_9_GRID = [
  { id: 'rhc', label: 'RHC' },
  { id: 'epigastric', label: 'Epigastric' },
  { id: 'lhc', label: 'LHC' },
  { id: 'right_lumbar', label: 'R Lumbar' },
  { id: 'umbilical', label: 'Umbilical' },
  { id: 'left_lumbar', label: 'L Lumbar' },
  { id: 'rif', label: 'RIF' },
  { id: 'hypogastric', label: 'Hypogastric' },
  { id: 'lif', label: 'LIF' }
];

export const PV_OPTIONS = [
  { id: 'pv_bleeding', label: 'PV Bleeding' },
  { id: 'pv_cmt', label: 'Cervical Motion / Adnexal Tenderness' },
  { id: 'pv_discharge', label: 'Foul / Purulent Discharge' }
];

export const PR_OPTIONS = [
  { id: 'pr_melena', label: 'Melena on Glove' },
  { id: 'pr_fresh_bleed', label: 'Fresh PR Bleed' },
  { id: 'pr_mass_stool', label: 'Impacted Stool / Mass' },
  { id: 'pr_lax_tone', label: 'Lax Anal Tone' }
];

export const PO_OPTIONS = [
  { id: 'po_hematemesis', label: 'Blood / Coffee-Ground Vomitus' },
  { id: 'po_burns_ulcer', label: 'Oral Ulcers / Caustic Burns' },
  { id: 'po_angioedema', label: 'Tongue / Lip / Uvular Swelling' },
  { id: 'po_tongue_bite', label: 'Lateral Tongue Bite' },
  { id: 'po_trismus_exudate', label: 'Tonsillar Exudate / Trismus' }
];

export const ABG_QUICK_OPTIONS = [
  { id: 'abg_high_lactate', label: 'High Lactate (>2)' },
  { id: 'abg_crit_lactate', label: 'Lactate ≥ 4 mmol/L' },
  { id: 'abg_met_acidosis', label: 'Metabolic Acidosis' },
  { id: 'abg_resp_acidosis', label: 'Resp Acidosis (↑pCO₂)' },
  { id: 'abg_resp_alkalosis', label: 'Resp Alkalosis (↓pCO₂)' },
  { id: 'abg_hyper_k', label: 'Hyperkalemia (K⁺ ≥ 5.5)' },
  { id: 'abg_hypo_k', label: 'Hypokalemia (K⁺ < 3.5)' },
  { id: 'abg_hypo_na', label: 'Hyponatremia (Na⁺ < 130)' },
  { id: 'abg_low_hb', label: 'Severe Anemia (Hb < 8)' }
];

export const POCUS_OPTIONS = [
  { id: 'pocus_fast_pos', label: 'FAST Free Fluid (+)' },
  { id: 'pocus_pericardial', label: 'Pericardial Effusion / Tamponade' },
  { id: 'pocus_no_sliding', label: 'Absent Lung Sliding' },
  { id: 'pocus_blines', label: 'Diffuse B-Lines' },
  { id: 'pocus_hydro', label: 'Hydronephrosis' },
  { id: 'pocus_dvt', label: 'Non-Compressible Vein (DVT)' },
  { id: 'pocus_gallbladder', label: 'Gallstones / Wall Thickening' },
  { id: 'pocus_aaa', label: 'Dilated Aorta (AAA > 3 cm)' }
];

export const COMORBS_RISKS = [
  { id: 'hx_htn', label: 'Hypertension' },
  { id: 'hx_dm', label: 'Diabetes Mellitus' },
  { id: 'hx_cad', label: 'CAD / Prior MI' },
  { id: 'hx_hf', label: 'Heart Failure' },
  { id: 'hx_ckd', label: 'CKD / Dialysis' },
  { id: 'hx_cld', label: 'CLD / Cirrhosis' },
  { id: 'hx_copd_asthma', label: 'COPD / Asthma' },
  { id: 'hx_malignancy', label: 'Active Malignancy' },
  { id: 'hx_immuno', label: 'Immunocompromised / Steroids' },
  { id: 'hx_anticoag', label: 'On Anticoagulants / Antiplatelets' },
  { id: 'hx_vte_risk', label: 'Recent Surgery / Immobility / Travel' },
  { id: 'hx_etoh_toxin', label: 'Alcohol / Drug / Toxin Exposure' },
  { id: 'hx_trauma', label: 'Recent Trauma / Head Injury' }
];
