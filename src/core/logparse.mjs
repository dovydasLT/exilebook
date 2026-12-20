// Turns one line of the game's Client.txt into an event the app cares about.
// The log is the only thing read from the game: no memory, no process access.

const HEAD = /^(\d{4}\/\d\d\/\d\d \d\d:\d\d:\d\d) \d+ \w+ \[(?:INFO|DEBUG|WARN|CRIT) Client \d+\] /;
// System messages start with ": " right after the header; chat starts with #, $, @, % or &.
const LEVEL = /^: (.+?) \(([A-Za-z][A-Za-z ]*)\) is now level (\d+)$/;
const AREA = /^Generating level (\d+) area "([^"]+)" with seed \d+$/;
const PASSIVE = /^Successfully (un)?allocated passive skill id: (\S+), name: /;
const POINTS = /^: You have received (\d+) Passive Skill Points?\.$/;
const LOGIN = /^Async connecting to \S+\.login\./;
const DEATH = /^: (.+?) has been slain\.$/;
const FAIL = /^: Failed to apply item: (.+?)\.?$/;
const SCENE = /^\[SCENE\] Set Source \[(.+)\]$/;

/**
 * @param {string} line
 * @returns {null
 *   | {type:'level', name:string, cls:string, level:number, time:string}
 *   | {type:'area', code:string, areaLevel:number, time:string}
 *   | {type:'scene', name:string, time:string}
 *   | {type:'passive', key:string, taken:boolean, time:string}  a point taken or refunded on the tree
 *   | {type:'points', points:number, time:string}               passive points from a quest
 *   | {type:'login', time:string}
 *   | {type:'death', name:string, time:string}
 *   | {type:'fail', reason:string, time:string}}   a currency item that could not be used                               another character may be played from here on
 */
export function parseLogLine(line) {
  if (typeof line !== 'string') return null;
  const head = HEAD.exec(line);
  if (!head) return null;
  const time = head[1];
  const body = line.slice(head[0].length).trimEnd();

  let m = LEVEL.exec(body);
  if (m) return { type: 'level', name: m[1], cls: m[2], level: Number(m[3]), time };

  m = AREA.exec(body);
  if (m) return { type: 'area', code: m[2], areaLevel: Number(m[1]), time };

  m = PASSIVE.exec(body);
  if (m) return { type: 'passive', key: m[2], taken: !m[1], time };

  m = POINTS.exec(body);
  if (m) return { type: 'points', points: Number(m[1]), time };

  if (LOGIN.test(body)) return { type: 'login', time };

  m = FAIL.exec(body);
  if (m) return { type: 'fail', reason: m[1], time };

  m = DEATH.exec(body);
  if (m) return { type: 'death', name: m[1], time };

  m = SCENE.exec(body);
  if (m && !/^\(.*\)$/.test(m[1])) return { type: 'scene', name: m[1], time };

  return null;
}
