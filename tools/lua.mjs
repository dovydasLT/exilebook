// Minimal parser for Lua *data* files (table literals), as used by Path of Building.
// It does not run Lua: only strings, numbers, booleans, nil and nested tables are understood.

const ESCAPES = { n: '\n', t: '\t', r: '\r', '\\': '\\', '"': '"', "'": "'", a: '\x07', b: '\b', f: '\f', v: '\v', '\n': '\n' };

/**
 * Parse a Lua table literal (optionally preceded by `return`).
 * Tables with only positional items become arrays, empty tables become [],
 * everything else becomes a plain object.
 * @param {string} src
 * @returns {any}
 */
export function parseLua(src) {
  let i = 0;
  const n = src.length;

  const fail = (msg) => {
    const line = src.slice(0, i).split('\n').length;
    throw new Error(`Lua parse error at line ${line}: ${msg}`);
  };

  const skip = () => {
    for (;;) {
      while (i < n && /\s/.test(src[i])) i++;
      if (src.startsWith('--[[', i)) {
        const end = src.indexOf(']]', i + 4);
        i = end < 0 ? n : end + 2;
      } else if (src.startsWith('--', i)) {
        const end = src.indexOf('\n', i);
        i = end < 0 ? n : end + 1;
      } else return;
    }
  };

  const readString = () => {
    const quote = src[i++];
    let out = '';
    while (i < n && src[i] !== quote) {
      let c = src[i++];
      if (c === '\\') {
        c = src[i++];
        if (/[0-9]/.test(c)) {
          let digits = c;
          while (digits.length < 3 && /[0-9]/.test(src[i])) digits += src[i++];
          out += String.fromCharCode(Number(digits));
        } else out += ESCAPES[c] ?? c;
      } else out += c;
    }
    if (i >= n) fail('unterminated string');
    i++;
    return out;
  };

  const readName = () => {
    const m = /^[A-Za-z_][A-Za-z0-9_]*/.exec(src.slice(i, i + 200));
    if (!m) return null;
    i += m[0].length;
    return m[0];
  };

  const readValue = () => {
    skip();
    const c = src[i];
    if (c === '{') return readTable();
    if (c === '"' || c === "'") return readString();
    const num = /^-?(0x[0-9a-fA-F]+|\d+\.?\d*(e[+-]?\d+)?|\.\d+)/i.exec(src.slice(i, i + 40));
    if (num) {
      i += num[0].length;
      return Number(num[0]);
    }
    const word = readName();
    if (word === 'true') return true;
    if (word === 'false') return false;
    if (word === 'nil') return null;
    fail(`unexpected ${word ? `word "${word}"` : `character "${c ?? 'end of file'}"`}`);
  };

  const readTable = () => {
    i++; // {
    const list = [];
    const named = {};
    let hasNamed = false;
    for (;;) {
      skip();
      if (i >= n) fail('unterminated table');
      if (src[i] === '}') { i++; break; }
      if (src[i] === '[') {
        i++;
        const key = readValue();
        skip();
        if (src[i] !== ']') fail('expected ]');
        i++;
        skip();
        if (src[i] !== '=') fail('expected =');
        i++;
        named[key] = readValue();
        hasNamed = true;
      } else {
        const save = i;
        const name = readName();
        skip();
        if (name && src[i] === '=' && src[i + 1] !== '=') {
          i++;
          named[name] = readValue();
          hasNamed = true;
        } else {
          i = save;
          list.push(readValue());
        }
      }
      skip();
      if (src[i] === ',' || src[i] === ';') i++;
    }
    if (!hasNamed) return list;
    list.forEach((v, idx) => { named[idx + 1] = v; });
    return named;
  };

  skip();
  if (src.startsWith('return', i)) i += 6;
  const value = readValue();
  return value;
}

/**
 * Find `prefix["Key"] = { ... }` assignments in a Lua file and parse each table.
 * Tables that use Lua expressions (function calls, references) are skipped.
 * @param {string} src
 * @param {string} prefix variable name, e.g. "worldAreas"
 * @returns {Record<string, any>}
 */
export function parseLuaAssignments(src, prefix) {
  const out = {};
  const re = new RegExp(`^${prefix}\\["([^"]+)"\\]\\s*=\\s*\\{`, 'gm');
  let m;
  while ((m = re.exec(src))) {
    const start = m.index + m[0].length - 1;
    const end = matchBrace(src, start);
    if (end < 0) continue;
    try {
      out[m[1]] = parseLua(src.slice(start, end + 1));
    } catch {
      // not a pure data table
    }
    re.lastIndex = end;
  }
  return out;
}

/** Index of the brace closing the one at `open`, ignoring braces inside strings and comments. */
export function matchBrace(src, open) {
  let depth = 0;
  for (let i = open; i < src.length; i++) {
    const c = src[i];
    if (c === '"' || c === "'") {
      for (i++; i < src.length && src[i] !== c; i++) if (src[i] === '\\') i++;
    } else if (c === '-' && src[i + 1] === '-') {
      const e = src.indexOf('\n', i);
      i = e < 0 ? src.length : e;
    } else if (c === '{') depth++;
    else if (c === '}' && --depth === 0) return i;
  }
  return -1;
}
