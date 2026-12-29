export class Emitter {
  #handlers = new Map();

  on(event, fn) {
    if (!this.#handlers.has(event)) this.#handlers.set(event, new Set());
    this.#handlers.get(event).add(fn);
    const bucket = this.#handlers.get(event);
    return () => {
      if (!bucket.delete(fn)) return false;
      if (!bucket.size) this.#handlers.delete(event);
      return true;
    };
  }

  once(event, fn) {
    const off = this.on(event, (v) => { off(); fn(v); });
    return off;
  }

  emit(event, value) {
    const bucket = this.#handlers.get(event);
    if (!bucket) return;
    // A listener added by a callback starts with the next dispatch.
    for (const fn of [...bucket]) {
      if (!bucket.has(fn)) continue;
      try { fn(value); } catch (err) { console.error(`[hush] ${event} handler threw`, err); }
    }
  }
}
