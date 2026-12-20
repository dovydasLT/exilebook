import { test } from 'node:test';
import assert from 'node:assert/strict';
import { deflateRawSync } from 'node:zlib';
import { unzip } from '../src/main/unzip.mjs';

// A zip written by hand: local headers, then the central directory, then its end record.
function zip(entries) {
  const locals = [];
  const central = [];
  let offset = 0;
  for (const { name, text, store } of entries) {
    const raw = Buffer.from(text);
    const data = store ? raw : deflateRawSync(raw);
    const nameBuf = Buffer.from(name);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0); local.writeUInt16LE(store ? 0 : 8, 8); local.writeUInt32LE(data.length, 18); local.writeUInt32LE(raw.length, 22); local.writeUInt16LE(nameBuf.length, 26);
    const entry = Buffer.alloc(46);
    entry.writeUInt32LE(0x02014b50, 0); entry.writeUInt16LE(store ? 0 : 8, 10); entry.writeUInt32LE(data.length, 20); entry.writeUInt32LE(raw.length, 24); entry.writeUInt16LE(nameBuf.length, 28); entry.writeUInt32LE(offset, 42);
    locals.push(local, nameBuf, data);
    central.push(entry, nameBuf);
    offset += 30 + nameBuf.length + data.length;
  }
  const dir = Buffer.concat(central);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0); end.writeUInt16LE(entries.length, 8); end.writeUInt16LE(entries.length, 10); end.writeUInt32LE(dir.length, 12); end.writeUInt32LE(offset, 16);
  return Buffer.concat([...locals, dir, end]);
}

test('files come out of an archive whole, packed or not', () => {
  const big = JSON.stringify({ passives: Array.from({ length: 300 }, (_, i) => ({ id: `node${i}` })) });
  const files = unzip(zip([{ name: 'Act 1 {1} - Build.build', text: big }, { name: 'plain.build', text: '{"a":1}', store: true }, { name: 'folder/', text: '', store: true }]));
  assert.deepEqual(files.map((f) => f.name), ['Act 1 {1} - Build.build', 'plain.build']);
  assert.equal(files[0].data.toString('utf8'), big);
  assert.equal(files[1].data.toString('utf8'), '{"a":1}');
});

test('something that is not an archive is refused', () => {
  assert.throws(() => unzip(Buffer.from('this is just text, long enough to hold an end record if it had one')));
  assert.throws(() => unzip(Buffer.alloc(4)));
});
