export const CHIEF_COMPLAINTS = [
  {
    id: 'chest_pain',
    label: 'Chest Pain',
    prioritySections: ['ecg', 'respCvs'],
    symptoms: [
      { id: 'cp_pressure', label: 'Central crushing chest pain' },
      { id: 'cp_radiate_arm_jaw', label: 'Radiates to arm or jaw' },
      { id: 'cp_tearing', label: 'Sudden tearing pain' },
      { id: 'cp_radiate_back', label: 'Radiates to back' },
      { id: 'cp_pleuritic', label: 'Pleuritic (worse on breath)' },
      { id: 'cp_exertional', label: 'Exertional' },
      { id: 'cp_positional', label: 'Better leaning forward' },
      { id: 'cp_reproducible', label: 'Reproducible on palpation' },
      { id: 'cp_hemoptysis', label: 'Hemoptysis' },
      { id: 'cp_post_meal', label: 'Burning reflux pain' }
    ]
  },
  {
    id: 'sob',
    label: 'Shortness of Breath',
    prioritySections: ['respCvs', 'ecg'],
    symptoms: [
      { id: 'sob_orthopnea', label: 'Orthopnea / PND' },
      { id: 'sob_acute_sudden', label: 'Sudden onset at rest' },
      { id: 'sob_productive_cough', label: 'Productive cough' },
      { id: 'sob_chronic_tb', label: 'Chronic cough (> 2 wks)' },
      { id: 'sob_weight_loss', label: 'Weight loss' },
      { id: 'sob_night_sweats', label: 'Night sweats' },
      { id: 'sob_wheeze_hx', label: 'Audible wheeze' },
      { id: 'sob_pleuritic', label: 'Pleuritic chest pain' },
      { id: 'sob_hemoptysis', label: 'Hemoptysis' },
      { id: 'sob_throat_tight', label: 'Throat tightness' },
      { id: 'sob_allergen', label: 'Recent allergen or drug sting' },
      { id: 'sob_polyuria', label: 'Polyuria' },
      { id: 'sob_thirst', label: 'Excessive thirst' },
      { id: 'sob_salivation', label: 'Excess salivation' },
      { id: 'sob_bronchorrhea', label: 'Copious frothy secretions' },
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
      { id: 'abd_vomit', label: 'Persistent or bilious vomiting' },
      { id: 'abd_obstipation', label: 'Unable to pass flatus or stool' },
      { id: 'abd_missed_menses', label: 'Missed period (amenorrhea)', sex: 'F' },
      { id: 'abd_watery_diarrhea', label: 'Watery diarrhea' },
      { id: 'abd_bloody_diarrhea', label: 'Bloody diarrhea' },
      { id: 'abd_dysuria', label: 'Burning micturition (dysuria)' },
      { id: 'abd_urinary_retention', label: 'Unable to pass urine' },
      { id: 'abd_jaundice', label: 'Jaundice or dark urine' },
      { id: 'abd_anorexia', label: 'Anorexia' },
      { id: 'abd_nausea', label: 'Nausea' },
      { id: 'abd_scrotal_groin', label: 'Scrotal or groin pain', sex: 'M' }
    ]
  },
  {
    id: 'back_pain',
    label: 'Low Back / Spine Pain',
    prioritySections: ['neuro', 'abdomen'],
    symptoms: [
      { id: 'bp_mechanical', label: 'Worse on movement or lifting' },
      { id: 'bp_sciatica', label: 'Radiates down leg (sciatica)' },
      { id: 'bp_tearing_sudden', label: 'Sudden maximal tearing pain' },
      { id: 'bp_radiate_abd', label: 'Radiates to abdomen or flank' },
      { id: 'bp_saddle', label: 'Saddle numbness' },
      { id: 'bp_urinary_retention', label: 'Urinary retention or incontinence' },
      { id: 'bp_leg_weakness', label: 'Leg weakness' },
      { id: 'bp_fever', label: 'Fever or chills' },
      { id: 'bp_ivdu_proc', label: 'IV drug use or spine procedure' },
      { id: 'bp_cancer_hx', label: 'History of malignancy' },
      { id: 'bp_minor_fall', label: 'Minor fall or osteoporosis' },
      { id: 'bp_night_pain', label: 'Worse lying flat or at night' }
    ]
  },
  {
    id: 'flank_pain',
    label: 'Flank Pain',
    prioritySections: ['abdomen', 'vbgAbg'],
    symptoms: [
      { id: 'flk_colicky_groin', label: 'Colicky radiating to groin' },
      { id: 'flk_hematuria', label: 'Visible hematuria' },
      { id: 'flk_fever', label: 'Fever or chills' },
      { id: 'flk_dysuria', label: 'Burning micturition (dysuria)' },
      { id: 'flk_tearing_sudden', label: 'Sudden severe tearing pain' }
    ]
  },
  {
    id: 'dysuria',
    label: 'Burning Micturition / Urinary Symptoms',
    prioritySections: ['abdomen', 'pvPrPo'],
    symptoms: [
      { id: 'dys_burning', label: 'Burning micturition' },
      { id: 'dys_frequency', label: 'Increased frequency or urgency' },
      { id: 'dys_suprapubic', label: 'Suprapubic pain' },
      { id: 'dys_flank', label: 'Flank or loin pain' },
      { id: 'dys_fever', label: 'Fever or chills' },
      { id: 'dys_hematuria', label: 'Gross hematuria' },
      { id: 'dys_retention', label: 'Unable to pass urine' },
      { id: 'dys_discharge', label: 'Urethral or vaginal discharge', maleLabel: 'Urethral discharge', femaleLabel: 'Vaginal or urethral discharge' },
      { id: 'dys_perineal', label: 'Perineal or deep pelvic pain' },
      { id: 'dys_missed_menses', label: 'Missed period (amenorrhea)', sex: 'F' }
    ]
  },
  {
    id: 'vertigo',
    label: 'Vertigo / Spinning Dizziness',
    prioritySections: ['neuro', 'general'],
    symptoms: [
      { id: 'ver_spinning', label: 'Room spinning sensation' },
      { id: 'ver_positional', label: 'Triggered by head roll or looking up' },
      { id: 'ver_brief', label: 'Brief episodes (< 1 min)' },
      { id: 'ver_continuous', label: 'Continuous severe (> 24 hrs)' },
      { id: 'ver_ataxia', label: 'Unable to walk unaided (ataxia)' },
      { id: 'ver_diplopia', label: 'Diplopia (double vision)' },
      { id: 'ver_dysarthria', label: 'Slurred speech' },
      { id: 'ver_dysphagia', label: 'Dysphagia (trouble swallowing)' },
      { id: 'ver_limb_weakness', label: 'Limb numbness or weakness' },
      { id: 'ver_hearing_loss', label: 'Hearing loss or tinnitus' },
      { id: 'ver_headache', label: 'Severe headache' },
      { id: 'ver_neck_pain', label: 'Neck pain' },
      { id: 'ver_vomiting', label: 'Vomiting' }
    ]
  },
  {
    id: 'ams',
    label: 'Altered Mental Status',
    prioritySections: ['neuro', 'vbgAbg'],
    symptoms: [
      { id: 'ams_sudden', label: 'Sudden onset' },
      { id: 'ams_gradual', label: 'Gradual over days' },
      { id: 'ams_fluctuating', label: 'Fluctuating delirium' },
      { id: 'ams_headache', label: 'Headache' },
      { id: 'ams_vomit', label: 'Vomiting' },
      { id: 'ams_substance', label: 'Pill or sedative ingestion' },
      { id: 'ams_op_salivation', label: 'Excess salivation' },
      { id: 'ams_garlic_odor', label: 'Garlic or chemical odor' },
      { id: 'ams_pesticide', label: 'Pesticide ingestion' },
      { id: 'ams_alcohol_cessation', label: 'Alcohol cessation tremor' },
      { id: 'ams_polyuria', label: 'Polyuria' },
      { id: 'ams_missed_dialysis', label: 'Missed dialysis' },
      { id: 'ams_oliguria', label: 'Decreased urine output' },
      { id: 'ams_heat_exposure', label: 'Heat wave exposure' },
      { id: 'ams_exertion', label: 'Heavy outdoor exertion' }
    ]
  },
  {
    id: 'fever',
    label: 'Fever',
    prioritySections: ['respCvs', 'general'],
    symptoms: [
      { id: 'fev_rigors', label: 'Chills or rigors' },
      { id: 'fev_cough', label: 'Acute productive cough' },
      { id: 'fev_chronic_cough', label: 'Chronic cough (> 2 wks)' },
      { id: 'fev_night_sweats', label: 'Night sweats' },
      { id: 'fev_weight_loss', label: 'Weight loss' },
      { id: 'fev_dysuria', label: 'Burning micturition (dysuria)' },
      { id: 'fev_flank_pain', label: 'Flank pain' },
      { id: 'fev_headache', label: 'Headache' },
      { id: 'fev_photophobia', label: 'Photophobia' },
      { id: 'fev_myalgia', label: 'Severe myalgia' },
      { id: 'fev_retro_orbital', label: 'Retro-orbital pain' },
      { id: 'fev_eschar', label: 'Eschar (dark scab)' },
      { id: 'fev_red_eyes', label: 'Red eyes (conjunctival)' },
      { id: 'fev_calf_pain', label: 'Calf pain' },
      { id: 'fev_jaundice', label: 'Jaundice or dark urine' },
      { id: 'fev_ruq_pain', label: 'RUQ pain' },
      { id: 'fev_wound_pain', label: 'Spreading skin or wound pain' },
      { id: 'fev_diarrhea', label: 'Diarrhea' },
      { id: 'fev_abd_cramps', label: 'Abdominal cramps' }
    ]
  },
  {
    id: 'headache',
    label: 'Headache',
    prioritySections: ['neuro', 'general'],
    symptoms: [
      { id: 'ha_thunderclap', label: 'Thunderclap (peak < 1 min)' },
      { id: 'ha_worst_life', label: 'Worst headache of life' },
      { id: 'ha_photophobia', label: 'Photophobia' },
      { id: 'ha_neck_pain', label: 'Neck pain' },
      { id: 'ha_neck_stiffness', label: 'Neck stiffness' },
      { id: 'ha_blurred_vision', label: 'Blurred vision or scotoma' },
      { id: 'ha_halos', label: 'Colored halos around lights' },
      { id: 'ha_unilateral_pulsatile', label: 'Unilateral throbbing' },
      { id: 'ha_nausea', label: 'Nausea' },
      { id: 'ha_vomit', label: 'Vomiting' },
      { id: 'ha_projectile_vomit', label: 'Projectile vomiting' },
      { id: 'ha_worse_lying', label: 'Worse lying down' },
      { id: 'ha_morning', label: 'Early morning headache' },
      { id: 'ha_trauma', label: 'Recent head trauma' }
    ]
  },
  {
    id: 'syncope',
    label: 'Syncope (Loss of Consciousness)',
    prioritySections: ['ecg', 'respCvs'],
    symptoms: [
      { id: 'syn_exertional', label: 'During exertion' },
      { id: 'syn_no_prodrome', label: 'Sudden without prodrome' },
      { id: 'syn_palpitations', label: 'Preceding palpitations' },
      { id: 'syn_prodrome_vagal', label: 'Warmth and nausea prodrome' },
      { id: 'syn_postural', label: 'On standing up' },
      { id: 'syn_melena', label: 'Black tarry stools' },
      { id: 'syn_bleed', label: 'Heavy PV or PR bleeding', maleLabel: 'Heavy PR / GI bleeding', femaleLabel: 'Heavy PV or PR bleeding' },
      { id: 'syn_chest_pain', label: 'Chest pain' },
      { id: 'syn_sob', label: 'Shortness of breath' },
      { id: 'syn_convulsions', label: 'Witnessed convulsions' },
      { id: 'syn_post_ictal', label: 'Post-ictal confusion' }
    ]
  },
  {
    id: 'presyncope',
    label: 'Presyncope / Giddiness (No LOC)',
    prioritySections: ['ecg', 'respCvs'],
    symptoms: [
      { id: 'pre_orthostatic', label: 'Worse on standing up' },
      { id: 'pre_palpitations', label: 'Palpitations' },
      { id: 'pre_chest_pain', label: 'Chest discomfort' },
      { id: 'pre_sob', label: 'Shortness of breath' },
      { id: 'pre_melena', label: 'Black tarry stools' },
      { id: 'pre_bleed', label: 'Heavy PV or PR bleeding', maleLabel: 'Heavy PR / GI bleeding', femaleLabel: 'Heavy PV or PR bleeding' },
      { id: 'pre_dehydration', label: 'Poor intake or vomiting' },
      { id: 'pre_missed_menses', label: 'Missed period (amenorrhea)', sex: 'F' }
    ]
  },
  {
    id: 'neuro_deficit',
    label: 'Focal Weakness / Neuro Deficit',
    prioritySections: ['neuro', 'ecg'],
    symptoms: [
      { id: 'nd_sudden', label: 'Sudden onset (< 4.5 hrs)' },
      { id: 'nd_facial_droop', label: 'Facial droop' },
      { id: 'nd_limb_weakness', label: 'Arm or leg weakness' },
      { id: 'nd_dysarthria', label: 'Slurred speech (dysarthria)' },
      { id: 'nd_aphasia', label: 'Word-finding loss (aphasia)' },
      { id: 'nd_severe_headache', label: 'Severe headache' },
      { id: 'nd_vomiting', label: 'Vomiting' },
      { id: 'nd_seizure_prior', label: 'Followed a seizure' },
      { id: 'nd_back_pain', label: 'Severe back pain' },
      { id: 'nd_saddle', label: 'Saddle numbness' },
      { id: 'nd_urinary_retention', label: 'Urinary retention' },
      { id: 'nd_vertigo', label: 'Vertigo' },
      { id: 'nd_ataxia', label: 'Unsteady gait (ataxia)' },
      { id: 'nd_diplopia', label: 'Diplopia' },
      { id: 'nd_dysphagia', label: 'Dysphagia' },
      { id: 'nd_ptosis', label: 'Drooping eyelids (ptosis)' },
      { id: 'nd_snakebite', label: 'Recent snakebite' },
      { id: 'nd_forehead_lmn', label: 'Isolated forehead + face paralysis' }
    ]
  },
  {
    id: 'palpitations',
    label: 'Palpitations',
    prioritySections: ['ecg', 'respCvs'],
    symptoms: [
      { id: 'palp_sudden_regular', label: 'Sudden rapid regular pounding' },
      { id: 'palp_irregular', label: 'Irregular chaotic beats' },
      { id: 'palp_chest_pain', label: 'Chest pain' },
      { id: 'palp_presyncope', label: 'Presyncope' },
      { id: 'palp_heat_intol', label: 'Heat intolerance' },
      { id: 'palp_tremor', label: 'Tremor' },
      { id: 'palp_missed_dialysis', label: 'Missed dialysis' },
      { id: 'palp_oliguria', label: 'Oliguria' },
      { id: 'palp_stimulant', label: 'Caffeine or stimulant use' }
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
      { id: 'gib_nsaid', label: 'NSAID or steroid use' },
      { id: 'gib_cirrhosis', label: 'Known liver disease or varices' },
      { id: 'gib_painless_mass', label: 'Painless outlet bleeding' },
      { id: 'gib_dizzy', label: 'Dizziness on standing' },
      { id: 'gib_caustic', label: 'Acid or corrosive ingestion' }
    ]
  },
  {
    id: 'trauma',
    label: 'Trauma / Acute Hemorrhage',
    prioritySections: ['respCvs', 'abdomen'],
    symptoms: [
      { id: 'tr_blunt_abd', label: 'Blunt abdominal injury' },
      { id: 'tr_chest_impact', label: 'Chest impact or penetrating wound' },
      { id: 'tr_head_injury', label: 'Head trauma' },
      { id: 'tr_loc', label: 'Loss of consciousness' },
      { id: 'tr_lucid', label: 'Lucid interval then decline' },
      { id: 'tr_pelvis', label: 'Pelvic pain' },
      { id: 'tr_longbone', label: 'Femur or long-bone deformity' },
      { id: 'tr_visible_bleed', label: 'Major external blood loss' },
      { id: 'tr_neck_pain', label: 'Midline neck pain' },
      { id: 'tr_back_pain', label: 'Midline back pain' }
    ]
  },
  {
    id: 'vomiting',
    label: 'Vomiting',
    prioritySections: ['abdomen', 'vbgAbg'],
    symptoms: [
      { id: 'vom_bilious', label: 'Bilious or feculent vomit' },
      { id: 'vom_obstipation', label: 'Unable to pass flatus or stool' },
      { id: 'vom_epigastric', label: 'Severe epigastric pain to back' },
      { id: 'vom_polyuria', label: 'Polyuria or extreme thirst' },
      { id: 'vom_projectile', label: 'Projectile vomiting without nausea' },
      { id: 'vom_headache', label: 'Headache' },
      { id: 'vom_jaundice', label: 'Jaundice or dark urine' },
      { id: 'vom_eye_pain', label: 'Red painful eye or blurred vision' },
      { id: 'vom_oliguria', label: 'Minimal urine output' },
      { id: 'vom_missed_menses', label: 'Missed period (amenorrhea)', sex: 'F' }
    ]
  },
  {
    id: 'diarrhea',
    label: 'Diarrhea',
    prioritySections: ['abdomen', 'vbgAbg'],
    symptoms: [
      { id: 'dia_watery', label: 'Watery diarrhea' },
      { id: 'dia_bloody', label: 'Bloody or mucoid diarrhea' },
      { id: 'dia_cramps', label: 'Abdominal cramps' },
      { id: 'dia_fever', label: 'Fever' },
      { id: 'dia_sick_contacts', label: 'Outside food or sick contacts' },
      { id: 'dia_oliguria', label: 'Minimal urine output' }
    ]
  },
  {
    id: 'anaphylaxis_swelling',
    label: 'Anaphylaxis / Airway Swelling',
    prioritySections: ['general', 'pvPrPo'],
    symptoms: [
      { id: 'ana_allergen', label: 'Minutes after drug, food, or sting' },
      { id: 'ana_wheeze', label: 'Wheeze' },
      { id: 'ana_hoarse', label: 'Hoarse voice' },
      { id: 'ana_throat_tight', label: 'Throat tightness' },
      { id: 'ana_hives', label: 'Generalized urticaria' },
      { id: 'ana_acei', label: 'On ACE-inhibitor medication' },
      { id: 'ana_fever', label: 'Fever or sore throat' }
    ]
  },
  {
    id: 'rash',
    label: 'Acute Rash',
    prioritySections: ['general', 'respCvs'],
    symptoms: [
      { id: 'rsh_hives', label: 'Generalized itchy hives' },
      { id: 'rsh_nonblanching', label: 'Non-blanching petechiae' },
      { id: 'rsh_pain_disprop', label: 'Pain out of proportion' },
      { id: 'rsh_eschar', label: 'Eschar (dark scab)' },
      { id: 'rsh_fever', label: 'Fever' },
      { id: 'rsh_allergen', label: 'New drug or food exposure' }
    ]
  },
  {
    id: 'limb_pain',
    label: 'Limb Pain / Swelling / Cold Limb',
    prioritySections: ['respCvs', 'general'],
    symptoms: [
      { id: 'lp_unilateral_swell', label: 'Unilateral leg swelling' },
      { id: 'lp_cold_pale', label: 'Pale or cold limb' },
      { id: 'lp_paresthesia', label: 'Limb numbness' },
      { id: 'lp_warm_erythema', label: 'Warm spreading redness' },
      { id: 'lp_pain_disprop', label: 'Pain out of proportion' },
      { id: 'lp_crepitus', label: 'Subcutaneous crepitus' },
      { id: 'lp_tense', label: 'Tense wooden swelling' },
      { id: 'lp_single_joint', label: 'Hot swollen single joint' },
      { id: 'lp_sob', label: 'Shortness of breath' },
      { id: 'lp_pleuritic', label: 'Pleuritic chest pain' },
      { id: 'lp_snake_bite', label: 'Snakebite or fang marks' },
      { id: 'lp_local_bleed', label: 'Active local bleeding' }
    ]
  }
];

// Master deduplicated autosuggest list built across ALL chief complaints
const seenLabels = new Set();
export const ALL_SYMPTOMS = [];
for (const cc of CHIEF_COMPLAINTS) {
  for (const sym of cc.symptoms) {
    const key = sym.label.toLowerCase();
    if (!seenLabels.has(key)) {
      seenLabels.add(key);
      ALL_SYMPTOMS.push({
        id: sym.id,
        label: sym.label,
        maleLabel: sym.maleLabel || null,
        femaleLabel: sym.femaleLabel || null,
        sex: sym.sex || null,
        sourceCC: cc.label
      });
    }
  }
}

export function isOptionVisibleForSex(opt, sex) {
  return !opt?.sex || opt.sex === sex;
}

export function getOptionLabel(opt, sex) {
  if (!opt) return '';
  if (sex === 'M' && opt.maleLabel) return opt.maleLabel;
  if (sex === 'F' && opt.femaleLabel) return opt.femaleLabel;
  return opt.label;
}

export const BED_NUMBERS = Array.from({ length: 18 }, (_, i) => `Bed ${i + 1}`);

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
  { id: 'ecg_std', label: 'ST Depression' },
  { id: 'ecg_tinv', label: 'T-Wave Inversion' },
  { id: 'ecg_s1q3t3', label: 'S1Q3T3' },
  { id: 'ecg_rbbb', label: 'New RBBB' },
  { id: 'ecg_peaked_t', label: 'Peaked T Waves' },
  { id: 'ecg_wide_qrs', label: 'Wide QRS' },
  { id: 'ecg_long_qt', label: 'Prolonged QTc' },
  { id: 'ecg_low_volt', label: 'Low Voltage QRS' },
  { id: 'ecg_alternans', label: 'Electrical Alternans' }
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
  { id: 'pup_fixed', label: 'Fixed (Non-Reactive)' },
  { id: 'pup_sluggish', label: 'Sluggish Reactivity' },
  { id: 'eye_red_pain', label: 'Red Painful Eye' },
  { id: 'eye_hazy_cornea', label: 'Hazy Cornea' },
  { id: 'eye_nystagmus', label: 'Nystagmus' }
];

export const GENERAL_SKIN_OPTIONS = [
  { id: 'gen_diaphoresis', label: 'Diaphoresis (Sweating)' },
  { id: 'gen_cold_clammy', label: 'Cold Clammy Skin' },
  { id: 'gen_warm_flushed', label: 'Warm / Flushed' },
  { id: 'gen_petechiae', label: 'Petechiae' },
  { id: 'gen_purpura', label: 'Purpura / Ecchymosis' },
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
  { id: 'cvs_pulse_deficit', label: 'Pulse Deficit' },
  { id: 'cvs_bp_asymmetry', label: 'Arm BP Asymmetry (>20)' },
  { id: 'cvs_crt_prolonged', label: 'CRT > 3 sec' },
  { id: 'cvs_cold_extremities', label: 'Cold Extremities' },
  { id: 'cvs_calf_swell', label: 'Unilateral Calf Swelling' },
  { id: 'cvs_calf_tender', label: 'Calf Tenderness' },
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
  { id: 'cns_aphasia', label: 'Aphasia' },
  { id: 'cns_dysarthria', label: 'Dysarthria' },
  { id: 'cns_meningism', label: 'Neck Stiffness / Meningism' },
  { id: 'cns_seizure', label: 'Active Seizure' },
  { id: 'cns_post_ictal', label: 'Post-Ictal State' },
  { id: 'cns_ataxia', label: 'Ataxia / Cerebellar Signs' },
  { id: 'cns_paraplegia', label: 'B/L Leg Weakness' },
  { id: 'cns_sensory_level', label: 'Sensory Level' }
];

export const ABDOMEN_OPTIONS = [
  { id: 'abd_soft', label: 'Soft & Non-Tender (Normal)', normal: true },
  { id: 'abd_tenderness', label: 'Tenderness', usesGrid: true },
  { id: 'abd_guarding', label: 'Guarding', usesGrid: true },
  { id: 'abd_rebound', label: 'Rebound Tenderness', usesGrid: true },
  { id: 'abd_rigidity', label: 'Board-like Rigidity', usesGrid: true },
  { id: 'abd_mass', label: 'Palpable Mass', usesGrid: true },
  { id: 'abd_organomegaly', label: 'Hepatomegaly / Splenomegaly', usesGrid: true },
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
  { id: 'pv_adnexal', label: 'Adnexal Tenderness' },
  { id: 'pv_mass', label: 'Adnexal Mass' },
  { id: 'pv_discharge', label: 'Foul / Purulent Discharge' }
];

export const PR_OPTIONS = [
  { id: 'pr_melena', label: 'Melena on Glove' },
  { id: 'pr_fresh_bleed', label: 'Fresh PR Bleed' },
  { id: 'pr_prostate_tender', label: 'Tender Boggy Prostate', sex: 'M' },
  { id: 'pr_mass_stool', label: 'Impacted Stool / Mass' },
  { id: 'pr_lax_tone', label: 'Lax Anal Tone' }
];

export const PO_OPTIONS = [
  { id: 'po_hematemesis', label: 'Blood / Coffee-Ground Vomitus' },
  { id: 'po_ulcer', label: 'Oral Ulcers' },
  { id: 'po_caustic_burn', label: 'Caustic Burns' },
  { id: 'po_angioedema', label: 'Tongue / Lip / Uvular Swelling' },
  { id: 'po_tongue_bite', label: 'Lateral Tongue Bite' },
  { id: 'po_trismus', label: 'Trismus' },
  { id: 'po_exudate', label: 'Tonsillar Exudate' },
  { id: 'po_uvular_shift', label: 'Uvular Deviation' }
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
  { id: 'hx_ckd', label: 'CKD' },
  { id: 'hx_dialysis', label: 'On Dialysis' },
  { id: 'hx_cld', label: 'CLD / Cirrhosis' },
  { id: 'hx_copd', label: 'COPD' },
  { id: 'hx_asthma', label: 'Asthma' },
  { id: 'hx_malignancy', label: 'Active Malignancy' },
  { id: 'hx_immuno', label: 'Immunocompromised / HIV' },
  { id: 'hx_steroids', label: 'Long-Term Steroids' },
  { id: 'hx_anticoag', label: 'On Anticoagulants / Antiplatelets' },
  { id: 'hx_surgery', label: 'Recent Surgery' },
  { id: 'hx_immobility', label: 'Prolonged Immobility / Travel' },
  { id: 'hx_etoh', label: 'Alcohol Use' },
  { id: 'hx_toxin', label: 'Drug / Pesticide / Toxin Exposure' },
  { id: 'hx_trauma', label: 'Recent Trauma' },
  { id: 'hx_head_injury', label: 'Recent Head Injury' }
];
