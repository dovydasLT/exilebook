// The only bridge between the windows and the main process: a fixed list of calls, nothing generic.
const { contextBridge, ipcRenderer } = require('electron');

const call = (channel) => (...args) => ipcRenderer.invoke(channel, ...args);

contextBridge.exposeInMainWorld('api', {
  data: call('data'),
  getState: call('state:get'),
  listBuilds: call('builds:list'),
  saveBuild: call('builds:save'),
  deleteBuild: call('builds:delete'),
  openBuildsFolder: call('builds:openFolder'),
  activateCharacter: call('character:activate'),
  patchCharacter: call('character:patch'),
  rereadCharacter: call('character:reread'),
  removeCharacter: call('character:remove'),
  openLink: call('link:open'),
  checkItem: call('item:check'),
  wearItem: call('item:wear'),
  dismissItem: call('item:dismiss'),
  scanItems: call('item:scan'),
  writeFilter: call('filter:write'),
  writePlanner: call('planner:write'),
  choosePlannerFiles: call('planner:choose'),
  addCharacter: call('character:add'),
  patchSettings: call('settings:patch'),
  chooseLog: call('log:choose'),
  autoLog: call('log:auto'),
  setOverlayVisible: call('overlay:setVisible'),
  setOverlayMouse: call('overlay:setMouse'),
  copyText: call('clipboard:write'),
  readClipboard: call('clipboard:read'),
  checkUpdate: call('update:check'),
  installUpdate: call('update:install'),
  /** Subscribe to 'state' or 'builds'; returns an unsubscribe function. */
  on(channel, listener) {
    if (channel !== 'state' && channel !== 'builds') return () => {};
    const wrapped = (_event, payload) => listener(payload);
    ipcRenderer.on(channel, wrapped);
    return () => ipcRenderer.removeListener(channel, wrapped);
  },
});
