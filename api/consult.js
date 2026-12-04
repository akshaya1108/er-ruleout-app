import { GoogleGenAI } from '@google/genai';

const CONSULT_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    clinical_summary: {
      type: 'string',
      description: 'Concise 1-2 sentence adult ER clinical synthesis of the presentation and abnormal physiology.'
    },
    critical_alerts: {
      type: 'array',
      items: { type: 'string' },
      description: 'Immediate physiological threats or critical interactions noticed (max 4).'
    },
    differentials: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string', description: 'Diagnosis name (common/high-acuity ER horses only).' },
          severity: {
            type: 'string',
            enum: ['CRITICAL', 'URGENT', 'STANDARD'],
            description: 'Acuity tier in the emergency department.'
          },
          likelihood: {
            type: 'string',
            enum: ['HIGH', 'MODERATE', 'LOW'],
            description: 'Estimated likelihood given entered findings.'
          },
          rationale: {
            type: 'string',
            description: 'Brief 1-sentence reason why this matches or why it must be ruled out.'
          },
          key_tests: {
            type: 'array',
            items: { type: 'string' },
            description: 'Targeted bedside maneuvers or STAT labs/imaging (max 4).'
          }
        },
        required: ['name', 'severity', 'likelihood', 'rationale', 'key_tests']
      },
      description: 'Top 4 to 6 practical adult ER differential horses sorted worst-first.'
    },
    blind_spots: {
      type: 'array',
      items: { type: 'string' },
      description: 'High-yield unentered exam items or history questions worth checking right now (max 4).'
    }
  },
  required: ['clinical_summary', 'critical_alerts', 'differentials', 'blind_spots']
};

const SYSTEM_INSTRUCTION = `You are an Emergency Medicine senior attending supporting rapid adult ER triage and critical rule-out.
Rules:
1. Adult patients only. Focus strictly on high-frequency, high-acuity ER "horses" (no rare zebras unless strongly and specifically indicated).
2. Unselected vitals or exam sections are assumed normal/unremarkable unless flagged; highlight critical blind spots if key checks (e.g., pregnancy test, SpO2, HGT, ECG) were not explicitly confirmed.
3. Temperature is in Fahrenheit (°F) and HGT (blood glucose) is in mg/dL.
4. Be concise, direct, and clinically actionable. Never include patient identifiers.`;

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const rawKey =
    process.env.GEMINI_API_KEY ||
    process.env.GOOGLE_API_KEY ||
    process.env.GOOGLE_GENERATIVE_AI_API_KEY ||
    process.env.gemini_api_key ||
    process.env.google_api_key;
  const apiKey = typeof rawKey === 'string' ? rawKey.trim() : '';
  if (!apiKey) {
    const envName = process.env.VERCEL_ENV || 'unknown';
    const commit = (process.env.VERCEL_GIT_COMMIT_SHA || '').slice(0, 7) || 'local';
    const host = req.headers?.host || 'unknown';
    const matchingVarNames = Object.keys(process.env).filter((k) =>
      /^(GEMINI|GOOGLE_API|GOOGLE_GEN)/i.test(k)
    );
    return res.status(503).json({
      error: `GEMINI_API_KEY is missing in this deployment runtime (env: ${envName}, commit: ${commit}, host: ${host}, matching keys seen: ${
        matchingVarNames.length ? matchingVarNames.join(', ') : 'none'
      }). Add GEMINI_API_KEY inside Project Settings -> Environment Variables for "${envName}" and Redeploy.`
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : (req.body || {});
    const { clinicalSummary, localTopDifferentials } = body;

    if (!clinicalSummary || typeof clinicalSummary !== 'string') {
      return res.status(400).json({ error: 'Missing anonymized clinicalSummary payload.' });
    }

    const ai = new GoogleGenAI({ apiKey });

    const prompt = [
      'Anonymized Adult ER Snapshot:',
      clinicalSummary,
      '',
      'Current offline rule-engine top differentials:',
      Array.isArray(localTopDifferentials) && localTopDifferentials.length
        ? localTopDifferentials.map((d) => `- ${d.name} (${d.severity}, ${d.likelihoodLabel})`).join('\n')
        : 'None yet',
      '',
      'Provide a concise ER second opinion focusing on common/critical adult horses, interactions across the abnormalities, and any high-yield blind spots to check immediately.'
    ].join('\n');

    const interaction = await ai.interactions.create({
      model: 'gemini-4-hydrogen',
      system_instruction: SYSTEM_INSTRUCTION,
      input: prompt,
      store: false,
      generation_config: {
        thinking_level: 'low',
        max_output_tokens: 1800
      },
      response_format: {
        type: 'text',
        mime_type: 'application/json',
        schema: CONSULT_RESPONSE_SCHEMA
      }
    });

    const rawText = interaction?.output_text;
    if (!rawText) {
      return res.status(502).json({ error: 'Empty model response from Gemini.' });
    }

    const parsed = JSON.parse(rawText);
    return res.status(200).json({
      model: 'gemini-4-hydrogen',
      consult: parsed
    });
  } catch (err) {
    console.error('Gemini consult error:', err);
    return res.status(500).json({
      error: 'Failed to generate AI consult.',
      details: err?.message || 'Unknown error'
    });
  }
}
