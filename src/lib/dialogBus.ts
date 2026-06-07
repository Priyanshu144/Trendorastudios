/** Tiny event bus for opening shared dialogs from anywhere */
const STRATEGY = "trendora-open-strategy-call";

export function openStrategyCall() {
  window.dispatchEvent(new Event(STRATEGY));
}

export function onStrategyCall(cb: () => void) {
  window.addEventListener(STRATEGY, cb);
  return () => window.removeEventListener(STRATEGY, cb);
}
