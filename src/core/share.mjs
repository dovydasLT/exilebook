// A build as one line of text that can be pasted to a friend and back.

const PREFIX = 'EXB1:';
const BAD = "Blogas build'o kodas";

/** @param {object} build @returns {string} */
export function encodeBuild(build) {
  const bytes = new TextEncoder().encode(JSON.stringify(build));
  let bin = '';
  for (const b of bytes) bin += String.fromCharCode(b);
  return PREFIX + btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

/** @param {string} code @returns {object} */
export function decodeBuild(code) {
  const text = String(code ?? '').trim();
  if (!text.startsWith(PREFIX) || !/^[A-Za-z0-9_-]+$/.test(text.slice(PREFIX.length))) throw new Error(BAD);
  let value;
  try {
    const bin = atob(text.slice(PREFIX.length).replace(/-/g, '+').replace(/_/g, '/'));
    const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
    value = JSON.parse(new TextDecoder('utf-8', { fatal: true }).decode(bytes));
  } catch {
    throw new Error(BAD);
  }
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error(BAD);
  return value;
}
