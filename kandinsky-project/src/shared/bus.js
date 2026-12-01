export const bus = new BroadcastChannel('museum');
bus.postMessage({ type: 'RESET_STAGE' });