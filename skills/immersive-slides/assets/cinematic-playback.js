/**
 * Beat clock for a full-screen click-through.
 * A beat samples normalized progress [0, 1]. Progress 1 is an indefinite hold.
 * A single early Next is queued. Reverse and replay discard a queued advance.
 */
export function createPlayback(beats, { draw, announce, enter, reducedMotion }) {
  let index = 0;
  let elapsed = 0;
  let queued = false;

  function duration() {
    return reducedMotion() ? 0 : beats[index].seconds;
  }

  function go(destination, { settled = false } = {}) {
    const next = Math.max(0, Math.min(destination, beats.length - 1));
    const previous = index;
    index = next;
    queued = false;
    elapsed = settled ? duration() : 0;
    enter?.(beats[index], previous);
    announce?.(beats[index], index);
  }

  return {
    get index() { return index; },
    get beat() { return beats[index]; },
    get settled() { return elapsed >= duration(); },
    next() {
      if (index === beats.length - 1) return;
      if (elapsed < duration()) {
        queued = true;
        return;
      }
      go(index + 1);
    },
    previous() {
      if (index > 0) go(index - 1, { settled: true });
      else go(0, { settled: true });
    },
    replay() { go(0); },
    start() { go(0); },
    frame(delta, ambientTime) {
      const length = duration();
      elapsed += delta;
      const progress = length === 0 ? 1 : Math.min(1, elapsed / length);
      draw(beats[index], progress, ambientTime);
      if (queued && progress === 1) go(index + 1);
    }
  };
}
