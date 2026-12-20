// Just enough of the zip format to read the build files a guide site hands out in one archive.

import { inflateRawSync } from 'node:zlib';

const END = 0x06054b50; // end of central directory
const ENTRY = 0x02014b50; // one file in the central directory
const LOCAL = 0x04034b50; // the header in front of the file's bytes
const LIMIT = 4 * 1024 * 1024; // a build file is a few kilobytes; refuse anything that unpacks huge

/**
 * @param {Buffer} buf  the whole archive
 * @returns {{name: string, data: Buffer}[]} every file that is stored plain or deflated; folders and other methods are skipped
 */
export function unzip(buf) {
  let end = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 22 - 0xffff); i--) if (buf.readUInt32LE(i) === END) { end = i; break; }
  if (end < 0) throw new Error('not a zip archive');
  const count = buf.readUInt16LE(end + 10);
  let at = buf.readUInt32LE(end + 16);
  const files = [];
  for (let n = 0; n < count && at + 46 <= buf.length && buf.readUInt32LE(at) === ENTRY; n++) {
    const method = buf.readUInt16LE(at + 10);
    const packed = buf.readUInt32LE(at + 20);
    const size = buf.readUInt32LE(at + 24);
    const nameLen = buf.readUInt16LE(at + 28);
    const extraLen = buf.readUInt16LE(at + 30);
    const commentLen = buf.readUInt16LE(at + 32);
    const local = buf.readUInt32LE(at + 42);
    const name = buf.subarray(at + 46, at + 46 + nameLen).toString('utf8');
    at += 46 + nameLen + extraLen + commentLen;
    if (name.endsWith('/') || size > LIMIT || local + 30 > buf.length || buf.readUInt32LE(local) !== LOCAL) continue;
    const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    const bytes = buf.subarray(start, start + packed);
    if (method === 0) files.push({ name, data: Buffer.from(bytes) });
    else if (method === 8) files.push({ name, data: inflateRawSync(bytes, { maxOutputLength: LIMIT }) });
  }
  return files;
}
