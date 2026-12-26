import { genkit } from 'genkit';
import { googleAI } from '@genkit-ai/google-genai';

/**
 * gemini-2.5-flash was retired by Google on 1 December 2026.
 *
 * Both models can be changed in Vercel, without editing code, by setting
 * GEMINI_MODEL and GEMINI_FALLBACK_MODEL (for example "gemini-3.8-flash").
 */
export const PRIMARY_MODEL = `googleai/${
  process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite'
}`;

export const FALLBACK_MODEL = `googleai/${
  process.env.GEMINI_FALLBACK_MODEL || 'gemini-3.8-flash'
}`;

export const ai = genkit({
  plugins: [googleAI()],
  model: PRIMARY_MODEL,
});
