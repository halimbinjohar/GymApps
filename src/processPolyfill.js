if (typeof globalThis.process !== 'object' || globalThis.process == null) {
  globalThis.process = {};
}

if (typeof globalThis.process.emitWarning !== 'function') {
  globalThis.process.emitWarning = function emitWarning() {};
}
