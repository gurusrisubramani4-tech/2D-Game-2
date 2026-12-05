// Shared game settings and runtime state.
window.G0634 = {
  canvas: null, ctx: null, width: 960, height: 600,
  currentLevel: 0, player: null, fragments: [], score: 0,
  timeLeft: 0, running: false, ended: false, lastFrame: 0,
  geometryTime: 0, nearbyFragment: null, toastTime: 0,
  keys: Object.create(null)
};
