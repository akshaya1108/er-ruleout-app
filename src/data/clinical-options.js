export const CHIEF_COMPLAINTS = [
  {
    id: 'chest_pain',
    label: 'Chest Pain',
    prioritySections: ['ecg', 'respCvs'],
    symptoms: [
      { id: 'cp_pressure', label: 'Central crushing / pressure' },
      { id: 'cp_radiate_arm_jaw', label: 'Radiates to arm or jaw' },
      { id: 'cp_tearing', label: 'Sudden tearing pain' },
      { id: 'cp_radiate_back', label: 'Radiates to back' },
      { id: 'cp_pleuritic', label: 'Pleuritic (worse on breath)' },
      { id: 'cp_exertional', label: 'Exertional' },
      { id: 'cp_positional', label: 'Better leaning forward' },
      { id: 'cp_reproducible', label: 'Reproducible on palpation' },
      { id: 'cp_hemoptysis', label: 'Hemoptysis' },
      { id: 'cp_post_meal', label: 'Burning / acid reflux' }
    ]
  },
  {
    id: 'sob',
    label: 'Shortness of Breath / Dyspnea',
    prioritySections: ['respCvs', 'ecg'],
    symptoms: [
      { id: 'sob_orthopnea', label: 'Orthopnea / PND' },
      { id: 'sob_acute_sudden', label: 'Sudden onset at rest' },
      { id: 'sob_productive_cough', label: 'Productive cough' },
      { id: 'sob_chronic_tb', label: 'Chronic cough (> 2 wks)' },
      { id: 'sob_night_sweats', label: 'Weight loss / night sweats' },
      { id: 'sob_wheeze_hx', label: 'Audible wheeze' },
      { id: 'sob_pleuritic', label: 'Pleuritic chest pain' },
      { id: 'sob_hemoptysis', label: 'Hemoptysis' },
      { id: 'sob_throat_tight', label: 'Throat tightness' },
      { id: 'sob_allergen', label: 'Recent allergen / drug / sting' },
      { id: 'sob_polyuria', label: 'Polyuria / thirst' },
      { id: 'sob_salivation', label: 'Excess salivation / bronchorrhea' },
      { id: 'sob_pesticide', label: 'Pesticide exposure' }
    ]
  },
  {
    id: 'abd_pain',
    label: 'Abdominal Pain',
    prioritySections: ['abdomen', 'pvPrPo'],
    symptoms: [
      { id: 'abd_sudden_severe', label: 'Sudden catastrophic onset' },
      { id: 'abd_migratory_rif', label: 'Periumbilical migrating to RIF' },
      { id: 'abd_post_fatty', label: 'Worse after fatty meal' },
      { id: 'abd_radiate_back', label: 'Radiates to back' },
      { id: 'abd_colicky_groin', label: 'Loin-to-groin colicky' },
      { id: 'abd_vomit', label: 'Persistent / bilious vomiting' },
      { id: 'abd_obstipation', label: 'Unable to pass flatus / stool' },
      { id: 'abd_missed_menses', label: 'Missed period (amenorrhea)' },
      { id: 'abd_watery_diarrhea', label: 'Watery diarrhea' },
      { id: 'abd_bloody_diarrhea', label: 'Bloody diarrhea' },
      { id: 'abd_dysuria', label: 'Dysuria / frequency' },
      { id: 'abd_urinary_retention', label: 'Unable to pass urine' },
      { id: 'abd_jaundice', label: 'Jaundice / dark urine' },
      { id: 'abd_anorexia', label: 'Anorexia / nausea' },
      { id: 'abd_scrotal_groin', label: 'Scrotal or groin pain' }
    ]
  },
  {
    id: 'ams',
    label: 'Altered Mental Status / Coma',
    prioritySections: ['neuro', 'vbgAbg'],
    symptoms: [
      { id: 'ams_sudden', label: 'Sudden onset' },
      { id: 'ams_gradual', label: 'Gradual over days' },
      { id: 'ams_fluctuating', label: 'Fluctuating / delirious' },
      { id: 'ams_headache', label: 'Headache' },
      { id: 'ams_vomit', label: 'Vomiting' },
      { id: 'ams_substance', label: 'Pill / sedative ingestion' },
      { id: 'ams_op_salivation', label: 'Excess salivation / garlic odor' },
      { id: 'ams_pesticide', label: 'Pesticide ingestion' },
      { id: 'ams_alcohol_cessation', label: 'Alcohol cessation / tremor' },
      { id: 'ams_polyuria', label: 'Polyuria / thirst' },
      { id: 'ams_missed_dialysis', label: 'Missed dialysis' },
      { id: 'ams_oliguria', label: 'Oliguria / anuria' },
      { id: 'ams_heat_exertion', label: 'Heat wave / exertion' }
    ]
  },
  {
    id: 'fever',
    label: 'Fever / Suspected Sepsis',
    prioritySections: ['respCvs', 'general'],
    symptoms: [
      { id: 'fev_rigors', label: 'Chills / rigors' },
      { id: 'fev_cough', label: 'Acute cough / sputum' },
      { id: 'fev_chronic_cough', label: 'Chronic cough (> 2 wks)' },
      { id: 'fev_night_sweats', label: 'Night sweats / weight loss' },
      { id: 'fev_dysuria', label: 'Dysuria' },
      { id: 'fev_flank_pain', label: 'Flank pain' },
      { id: 'fev_headache', label: 'Headache' },
      { id: 'fev_photophobia', label: 'Photophobia' },
      { id: 'fev_myalgia', label: 'Severe myalgia' },
      { id: 'fev_retro_orbital', label: 'Retro-orbital pain' },
      { id: 'fev_eschar', label: 'Eschar (dark scab)' },
      { id: 'fev_red_eyes', label: 'Red eyes (conjunctival)' },
      { id: 'fev_calf_pain', label: 'Calf pain' },
      { id: 'fev_jaundice', label: 'Jaundice / dark urine' },
      { id: 'fev_ruq_pain', label: 'RUQ pain' },
      { id: 'fev_wound_pain', label: 'Spreading skin / wound pain' },
      { id: 'fev_diarrhea', label: 'Diarrhea' },
      { id: 'fev_abd_cramps', label: 'Abdominal cramps' }
    ]
  },
  {
    id: 'headache',
    label: 'Acute Headache',
    prioritySections: ['neuro', 'general'],
    symptoms: [
      { id: 'ha_thunderclap', label: 'Thunderclap (peak < 1 min)' },
      { id: 'ha_worst_life', label: 'Worst headache of life' },
      { id: 'ha_photophobia', label: 'Photophobia' },
      { id: 'ha_neck_pain', label: 'Neck pain / stiffness' },
      { id: 'ha_blurred_vision', label: 'Blurred vision / scotoma' },
      { id: 'ha_halos', label: 'Colored halos around lights' },
      { id: 'ha_unilateral_pulsatile', label: 'Unilateral throbbing' },
      { id: 'ha_nausea_vomit', label: 'Nausea / vomiting' },
      { id: 'ha_projectile_vomit', label: 'Projectile vomiting' },
      { id: 'ha_worse_lying', label: 'Worse lying down / morning' },
      { id: 'ha_trauma', label: 'Recent head trauma' }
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
      { id: 'syn_prodrome_vagal', label: 'Warmth / nausea prodrome' },
      { id: 'syn_postural', label: 'On standing up' },
      { id: 'syn_melena', label: 'Black tarry stools' },
      { id: 'syn_bleed', label: 'Heavy PV or PR bleeding' },
      { id: 'syn_chest_pain', label: 'Chest pain' },
      { id: 'syn_sob', label: 'Shortness of breath' },
      { id: 'syn_convulsions', label: 'Witnessed convulsions' },
      { id: 'syn_post_ictal', label: 'Post-ictal confusion' }
    ]
  },
  {
    id: 'neuro_deficit',
    label: 'Focal Weakness / Stroke Symptoms',
    prioritySections: ['neuro', 'ecg'],
    symptoms: [
      { id: 'nd_sudden', label: 'Sudden onset (< 4.5 hrs)' },
      { id: 'nd_facial_droop', label: 'Facial droop' },
      { id: 'nd_limb_weakness', label: 'Arm or leg weakness' },
      { id: 'nd_speech', label: 'Slurred speech / aphasia' },
      { id: 'nd_severe_headache', label: 'Severe headache' },
      { id: 'nd_vomiting', label: 'Vomiting' },
      { id: 'nd_seizure_prior', label: 'Followed a seizure' },
      { id: 'nd_back_pain', label: 'Severe back pain' },
      { id: 'nd_saddle', label: 'Saddle numbness' },
      { id: 'nd_urinary_retention', label: 'Urinary retention' },
      { id: 'nd_vertigo', label: 'Vertigo / ataxia' },
      { id: 'nd_diplopia', label: 'Diplopia' },
      { id: 'nd_dysphagia', label: 'Dysphagia' },
      { id: 'nd_ptosis', label: 'Drooping eyelids (ptosis)' },
      { id: 'nd_snakebite', label: 'Recent snakebite' },
      { id: 'nd_forehead_lmn', label: 'Isolated forehead + face paralysis' }
    ]
  },
  {
    id: 'palpitations',
    label: 'Palpitations / Arrhythmia',
    prioritySections: ['ecg', 'respCvs'],
    symptoms: [
      { id: 'palp_sudden_regular', label: 'Sudden rapid regular pounding' },
      { id: 'palp_irregular', label: 'Irregular / chaotic beats' },
      { id: 'palp_chest_pain', label: 'Chest pain' },
      { id: 'palp_dizzy_syncope', label: 'Dizziness / near-syncope' },
      { id: 'palp_tremor_heat', label: 'Heat intolerance / tremor' },
      { id: 'palp_missed_dialysis', label: 'Missed dialysis' },
      { id: 'palp_oliguria', label: 'Oliguria' },
      { id: 'palp_stimulant', label: 'Caffeine / stimulant use' }
    ]
  },
  {
    id: 'gi_bleed',
    label: 'GI Bleed (Hematemesis / Melena / PR)',
    prioritySections: ['pvPrPo', 'abdomen'],
    symptoms: [
      { id: 'gib_hematemesis', label: 'Frank hematemesis' },
      { id: 'gib_coffee_ground', label: 'Coffee-ground emesis' },
      { id: 'gib_melena', label: 'Black tarry stools (melena)' },
      { id: 'gib_bright_pr', label: 'Bright red blood per rectum' },
      { id: 'gib_retching_first', label: 'Forceful retching before bleed' },
      { id: 'gib_nsaid', label: 'NSAID / steroid use' },
      { id: 'gib_cirrhosis', label: 'Known liver disease / varices' },
      { id: 'gib_painless_mass', label: 'Painless outlet bleeding' },
      { id: 'gib_dizzy', label: 'Dizziness / orthostasis' },
      { id: 'gib_caustic', label: 'Acid / corrosive ingestion' }
    ]
  },
  {
    id: 'trauma',
    label: 'Trauma / Acute Hemorrhage',
    prioritySections: ['respCvs', 'abdomen'],
    symptoms: [
      { id: 'tr_blunt_abd', label: 'Blunt abdominal injury' },
      { id: 'tr_chest_impact', label: 'Chest impact / penetrating wound' },
      { id: 'tr_head_injury', label: 'Head trauma' },
      { id: 'tr_loc', label: 'Loss of consciousness / lucid interval' },
      { id: 'tr_pelvis', label: 'Pelvic pain' },
      { id: 'tr_longbone', label: 'Femur / long-bone deformity' },
      { id: 'tr_visible_bleed', label: 'Major external blood loss' },
      { id: 'tr_neck_pain', label: 'Midline neck pain' },
      { id: 'tr_back_pain', label: 'Midline back pain' }
    ]
  },
  {
    id: 'vomiting_diarrhea',
    label: 'Vomiting / Diarrhea',
    prioritySections: ['abdomen', 'vbgAbg'],
    symptoms: [
      { id: 'vd_watery', label: 'Watery diarrhea' },
      { id: 'vd_bloody_stool', label: 'Bloody / mucoid diarrhea' },
      { id: 'vd_obstipation', label: 'Unable to pass flatus / stool' },
      { id: 'vd_bilious_vomit', label: 'Bilious / feculent vomit' },
      { id: 'vd_epigastric_back', label: 'Severe epigastric pain to back' },
      { id: 'vd_polyuria_thirst', label: 'Polyuria / extreme thirst' },
      { id: 'vd_projectile', label: 'Projectile vomiting without nausea' },
      { id: 'vd_oliguria', label: 'Minimal urine output' }
    ]
  },
  {
    id: 'rash_anaphylaxis',
    label: 'Acute Rash / Swelling / Anaphylaxis',
    prioritySections: ['general', 'pvPrPo'],
    symptoms: [
      { id: 'ra_rapid_allergen', label: 'After drug / food / sting' },
      { id: 'ra_wheeze', label: 'Wheeze' },
      { id: 'ra_throat_tight', label: 'Hoarse voice / throat tight' },
      { id: 'ra_hives', label: 'Generalized urticaria / itching' },
      { id: 'ra_nonblanching', label: 'Non-blanching petechiae' },
      { id: 'ra_pain_disprop', label: 'Pain out of proportion' },
      { id: 'ra_eschar_febrile', label: 'Eschar / tropical fever rash' }
    ]
  },
  {
    id: 'flank_back_pain',
    label: 'Flank / Acute Back Pain',
    prioritySections: ['abdomen', 'neuro'],
    symptoms: [
      { id: 'fb_colicky_groin', label: 'Colicky radiating to groin' },
      { id: 'fb_hematuria', label: 'Visible hematuria' },
      { id: 'fb_fever', label: 'Fever / chills' },
      { id: 'fb_dysuria', label: 'Dysuria' },
      { id: 'fb_tearing_sudden', label: 'Sudden maximal tearing pain' },
      { id: 'fb_saddle', label: 'Saddle numbness' },
      { id: 'fb_urinary_retention', label: 'Urinary retention' },
      { id: 'fb_leg_weakness', label: 'Leg weakness' },
      { id: 'fb_mechanical', label: 'Worse on movement / lifting' }
    ]
  },
  {
    id: 'limb_pain',
    label: 'Limb Pain / Swelling / Cold Limb',
    prioritySections: ['respCvs', 'general'],
    symptoms: [
      { id: 'lp_unilateral_swell', label: 'Unilateral leg / thigh swelling' },
      { id: 'lp_cold_pale', label: 'Pale / cold limb' },
      { id: 'lp_paresthesia', label: 'Limb numbness / paresthesia' },
      { id: 'lp_warm_erythema', label: 'Warm spreading redness' },
      { id: 'lp_pain_disprop', label: 'Pain out of proportion' },
      { id: 'lp_crepitus', label: 'Subcutaneous crepitus / tense' },
      { id: 'lp_single_joint', label: 'Hot swollen single joint' },
      { id: 'lp_sob', label: 'Dyspnea' },
      { id: 'lp_pleuritic', label: 'Pleuritic chest pain' },
      { id: 'lp_snake_bite', label: 'Snakebite / fang marks' },
      { id: 'lp_local_bleed', label: 'Active local bleeding' }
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
  { id: 'ecg_peaked_t', label: 'Peaked T Waves' },
  { id: 'ecg_wide_qrs', label: 'Wide QRS' },
  { id: 'ecg_long_qt', label: 'Prolonged QTc' },
  { id: 'ecg_low_volt', label: 'Low Voltage / Alternans' }
];

export const PICCLE_OPTIONS = [
  { id: 'pic_pallor', label: 'Pallor' },
  { id: 'pic_icterus', label: 'Icterus' },
  { id: 'pic_cyanosis', label: 'Cyanosis' },
  { id: 'pic_clubbing', label: 'Clubbing' },
  { id: 'pic_lymph', label: 'Lymphadenopathy' },
  { id: 'pic_edema', label: 'Edema' }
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
  { id: 'gen_urticaria', label: 'Urticaria' },
  { id: 'gen_angioedema', label: 'Angioedema' },
  { id: 'gen_stridor', label: 'Stridor' },
  { id: 'gen_dehydrated', label: 'Dry Mucosa / Dehydrated' }
];

export const RESP_EXAM_OPTIONS = [
  { id: 'resp_clear', label: 'Chest Clear & B/L Equal Air Entry', normal: true },
  { id: 'resp_dec_left', label: 'Decreased Air Entry (Left)' },
  { id: 'resp_dec_right', label: 'Decreased Air Entry (Right)' },
  { id: 'resp_creps', label: 'Crepitations / Crackles' },
  { id: 'resp_wheeze', label: 'Wheeze / Rhonchi' },
  { id: 'resp_bronchial', label: 'Bronchial Breathing' },
  { id: 'resp_dullness', label: 'Percussion Dullness' },
  { id: 'resp_trach_shift', label: 'Tracheal Shift' },
  { id: 'resp_subcut_emphys', label: 'Subcutaneous Emphysema' }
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
  { id: 'cns_hemiparesis', label: 'Hemiparesis' },
  { id: 'cns_facial_droop', label: 'Facial Droop' },
  { id: 'cns_aphasia', label: 'Aphasia / Dysarthria' },
  { id: 'cns_meningism', label: 'Neck Stiffness / Meningism' },
  { id: 'cns_seizure', label: 'Active Seizure' },
  { id: 'cns_post_ictal', label: 'Post-Ictal State' },
  { id: 'cns_ataxia', label: 'Ataxia / Cerebellar Signs' },
  { id: 'cns_paraplegia', label: 'B/L Leg Weakness / Sensory Level' }
];

export const ABDOMEN_OPTIONS = [
  { id: 'abd_soft', label: 'Soft & Non-Tender (Normal)', normal: true },
  { id: 'abd_tenderness', label: 'Tenderness', usesGrid: true },
  { id: 'abd_guarding', label: 'Guarding', usesGrid: true },
  { id: 'abd_rebound', label: 'Rebound Tenderness', usesGrid: true },
  { id: 'abd_rigidity', label: 'Board-like Rigidity', usesGrid: true },
  { id: 'abd_mass', label: 'Palpable Mass / Organomegaly', usesGrid: true },
  { id: 'abd_bs_absent', label: 'Absent Bowel Sounds' },
  { id: 'abd_bs_hyper', label: 'Hyperactive Bowel Sounds' },
  { id: 'abd_murphy', label: "Murphy's Sign (+)" },
  { id: 'abd_renal_punch', label: 'Renal / CVA Tenderness' },
  { id: 'abd_hernia', label: 'Irreducible / Tender Hernia' },
  { id: 'abd_distension', label: 'Abdominal Distension' },
  { id: 'abd_ascites', label: 'Shifting Dullness (Ascites)' }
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
  { id: 'pv_cmt', label: 'Cervical Motion Tenderness' },
  { id: 'pv_adnexal', label: 'Adnexal Tenderness / Mass' },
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
  { id: 'po_trismus', label: 'Trismus' },
  { id: 'po_exudate', label: 'Tonsillar Exudate / Uvular Shift' }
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
  { id: 'hx_copd', label: 'COPD' },
  { id: 'hx_asthma', label: 'Asthma' },
  { id: 'hx_malignancy', label: 'Active Malignancy' },
  { id: 'hx_immuno', label: 'Immunocompromised / Steroids' },
  { id: 'hx_anticoag', label: 'On Anticoagulants / Antiplatelets' },
  { id: 'hx_vte_risk', label: 'Recent Surgery / Immobility' },
  { id: 'hx_etoh', label: 'Alcohol Use' },
  { id: 'hx_toxin', label: 'Drug / Pesticide / Toxin Exposure' },
  { id: 'hx_trauma', label: 'Recent Trauma / Head Injury' }
];
