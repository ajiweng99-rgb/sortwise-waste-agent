// SortWise agent — the multi-turn chat layer over the classifier.
//
// The agent is a small state machine, not a black box:
//   idle -> (classify) -> verdict | clarification question
//   awaiting-clarification -> answer maps to a known item -> verdict
//   any time -> "report" / "tips" / "help" / "clear"
//
// Sessions live in memory (one per browser tab, keyed by a client-made id).
// No data leaves the machine; no LLM call is made anywhere.

import { classify } from './classifier.js';
import { CATEGORIES } from './knowledge.js';
import { computeReport } from './report.js';

const sessions = new Map(); // sessionId -> { pending: { question, options } | null }

function getSession(id) {
  if (!sessions.has(id)) sessions.set(id, { pending: null });
  return sessions.get(id);
}

const HELP =
  'I sort your waste and keep score. Try:\n' +
  '• "banana peel" / "baterai" / "pizza box" — I tell you the right bin\n' +
  '• "bottle" or "box" — I ask which kind, then answer\n' +
  '• "log it" — after a verdict, I add it to your weekly log\n' +
  '• "my week" / "report" — your diversion score\n' +
  '• "tips" — one reduce/reuse tip\n' +
  '• "clear" — wipe the chat';

const TIPS = [
  'Refill, don\'t rebuy: a refillable bottle replaces ~167 plastic bottles a year.',
  'Food waste is the biggest bin filler — plan meals and freeze leftovers before they go stale.',
  'Batteries cause fires in garbage trucks. Collect them in a jar and drop them off together.',
  'Greasy cardboard ruins paper recycling — tear off the clean lid, bin the greasy part.',
  'One cloth bag in your pocket ends plastic bags forever.',
  'Glass recycles forever with no loss of quality. Rinse it, lid off.',
  'Buy in bulk: one big bag beats twenty sachets.',
  'A phone kept one year longer saves more carbon than recycling ten phones.',
];

function formatVerdict(v) {
  const lines = [
    `${v.emoji} **${v.item}** → ${v.categoryLabel}`,
    `Bin: ${v.bin}`,
    v.dispose,
  ];
  if (v.caution) lines.push(`⚠️ ${v.caution}`);
  if (v.lowConfidence && v.message) lines.push(v.message);
  lines.push(`💡 ${v.tip}`);
  return lines.join('\n');
}

export function handleMessage(sessionId, rawText) {
  const session = getSession(sessionId);
  const text = String(rawText || '').trim();
  const lower = text.toLowerCase();

  if (!text) return { type: 'text', text: 'Type an item — e.g. "banana peel", "baterai", or "pizza box".' };
  if (/^(help|halo|hi|hello|hai)\b/.test(lower) || lower === 'help') {
    session.pending = null;
    return { type: 'text', text: HELP };
  }
  if (/^(clear|reset)/.test(lower)) {
    session.pending = null;
    return { type: 'text', text: 'Cleared. What are you throwing away?' };
  }
  if (/^(tips|tip)\b/.test(lower)) {
    const tip = TIPS[Math.floor(Math.random() * TIPS.length)];
    return { type: 'text', text: `💡 ${tip}` };
  }
  if (/\b(my week|report|laporan|minggu|score|skor)\b/.test(lower)) {
    return { type: 'report', text: 'Here is your week so far — log items first, then ask again for the score.' };
  }

  // Answering a pending clarification question.
  if (session.pending) {
    const n = parseInt(lower, 10);
    const options = session.pending.options;
    let chosen = null;
    if (!Number.isNaN(n) && n >= 1 && n <= options.length) chosen = options[n - 1];
    else {
      chosen = options.find(
        (o) => lower.includes(o.label.toLowerCase()) || lower.includes(o.match.toLowerCase()),
      );
    }
    if (!chosen) {
      return {
        type: 'clarify',
        text: session.pending.question,
        options,
        note: 'Pick a number or name one of the options.',
      };
    }
    session.pending = null;
    const v = classify(chosen.match);
    return { type: 'verdict', verdict: v, text: formatVerdict(v) };
  }

  // "log it" only makes sense right after a verdict; the client sends the
  // last verdict along, so the server stays stateless about the log.
  if (/^(log it|log|catat|save|save it)\b/.test(lower)) {
    return { type: 'text', text: 'Tap "Log it" on the last verdict card — or tell me the item again and I will log it right after sorting it.' };
  }

  const result = classify(text);
  if (result.needsClarification) {
    session.pending = { question: result.question, options: result.options };
    return { type: 'clarify', text: result.question, options: result.options };
  }
  if (result.unknown && !result.ok) {
    return { type: 'unknown', verdict: result, text: result.message };
  }
  return { type: 'verdict', verdict: result, text: formatVerdict(result) };
}

export function getCategoryInfo() {
  return Object.values(CATEGORIES);
}

export { computeReport };
