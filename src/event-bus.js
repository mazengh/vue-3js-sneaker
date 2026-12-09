const listeners = new Map();
export default { $on(event, fn) { if (!listeners.has(event)) listeners.set(event, new Set()); listeners.get(event).add(fn); }, $off(event, fn) { if (fn) listeners.get(event)?.delete(fn); else listeners.delete(event); }, $emit(event, ...args) { for (const fn of [...(listeners.get(event) || [])]) fn(...args); } };
