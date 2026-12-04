import { DISEASES } from '../data/diseases.js';
import { extractPhysiology } from './physiology.js';

const SEVERITY_RANK = {
  CRITICAL: 0,
  URGENT: 1,
  STANDARD: 2
};

function matchesSignal(signal, tags) {
  if (Array.isArray(signal.tags)) {
    return signal.tags.some((t) => tags.has(t));
  }
  return tags.has(signal.tag);
}

export function evaluateDifferentials(patient, sortBy = 'severity') {
  const phys = extractPhysiology(patient);
  const { tags } = phys;
  const cc = patient.chiefComplaint || '';

  const results = [];

  for (const disease of DISEASES) {
    if (disease.requiresFemale && patient.sex !== 'F') {
      continue;
    }
    if (disease.requiresMale && patient.sex !== 'M') {
      continue;
    }
    if (
      disease.requiresPregnancy &&
      (patient.sex !== 'F' || (patient.pregnancy !== 'yes' && patient.pregnancy !== 'pregnant'))
    ) {
      continue;
    }

    const isAnchored = Boolean(cc && disease.chiefComplaints.includes(cc));
    let rawScore = isAnchored ? disease.basePrior : 0;
    let positiveWeightSum = 0;
    let redFlagCount = 0;
    const matchedReasons = [];
    const cautionReasons = [];

    for (const sig of disease.signals) {
      if (matchesSignal(sig, tags)) {
        rawScore += sig.weight;
        if (sig.weight > 0) {
          positiveWeightSum += sig.weight;
          if (sig.redFlag) redFlagCount += 1;
          matchedReasons.push({
            label: sig.label,
            weight: sig.weight,
            redFlag: Boolean(sig.redFlag)
          });
        } else {
          cautionReasons.push({
            label: sig.label,
            weight: sig.weight
          });
        }
      }
    }

    // Include disease if anchored to current CC, OR if cross-cutting with significant objective triggers
    const crossTriggered = disease.crossCutting && (positiveWeightSum >= 24 || (redFlagCount >= 1 && positiveWeightSum >= 18));

    if (!isAnchored && !crossTriggered) {
      continue;
    }

    // If not anchored, give modest base so cross-cutting triggers score accurately
    if (!isAnchored && crossTriggered) {
      rawScore += 10;
    }

    // Clinical safety floor: CRITICAL diseases anchored to CC stay visible for rule-out
    const minFloor = isAnchored && disease.severity === 'CRITICAL' ? 12 : 5;
    const score = Math.max(minFloor, Math.min(99, Math.round(rawScore)));

    // Likelihood tier (strictly separate from Severity tier)
    let likelihoodTier = 'LOW';
    let likelihoodLabel = disease.severity === 'CRITICAL' ? 'Low — Rule Out' : 'Low Match';

    if (score >= 48 || (redFlagCount >= 1 && score >= 40)) {
      likelihoodTier = 'HIGH';
      likelihoodLabel = 'High Match';
    } else if (score >= 25) {
      likelihoodTier = 'MODERATE';
      likelihoodLabel = 'Possible';
    }

    // Highlight commonFindings already present in patient's tags
    const findingsWithState = (disease.commonFindings || []).map((cf) => ({
      label: cf.label,
      present: Array.isArray(cf.matchTags) && cf.matchTags.some((t) => tags.has(t))
    }));

    results.push({
      ...disease,
      score,
      isAnchored,
      crossTriggered: !isAnchored && crossTriggered,
      likelihoodTier,
      likelihoodLabel,
      redFlagCount,
      matchedReasons: matchedReasons.sort((a, b) => b.weight - a.weight).slice(0, 5),
      cautionReasons,
      findingsWithState
    });
  }

  results.sort((a, b) => {
    if (sortBy === 'likelihood') {
      if (b.score !== a.score) return b.score - a.score;
      return SEVERITY_RANK[a.severity] - SEVERITY_RANK[b.severity];
    }
    // Default: Severity First (Worst-First ER Rule-Out), then Score descending
    const sevDiff = SEVERITY_RANK[a.severity] - SEVERITY_RANK[b.severity];
    if (sevDiff !== 0) return sevDiff;
    return b.score - a.score;
  });

  const ruledOutSet = new Set(patient.ruledOutIds || []);
  const activeResults = [];
  const ruledOutResults = [];

  for (const dd of results) {
    const withStatus = { ...dd, isRuledOut: ruledOutSet.has(dd.id) };
    if (withStatus.isRuledOut) {
      ruledOutResults.push(withStatus);
    } else {
      activeResults.push(withStatus);
    }
  }

  const counts = {
    total: activeResults.length,
    critical: activeResults.filter((r) => r.severity === 'CRITICAL').length,
    urgent: activeResults.filter((r) => r.severity === 'URGENT').length,
    standard: activeResults.filter((r) => r.severity === 'STANDARD').length,
    high: activeResults.filter((r) => r.likelihoodTier === 'HIGH').length,
    ruledOut: ruledOutResults.length
  };

  return { phys, results: activeResults, ruledOutResults, allResults: results, counts };
}
