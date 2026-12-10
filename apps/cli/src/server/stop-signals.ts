/**
 * Aborts on SIGTERM or SIGINT. The listeners must stay registered (`on`, not `once`): a lock
 * library the brain loads re-raises a signal, killing the process, when it finds itself the only
 * listener left, and a `once` listener has already removed itself by then.
 */
export function stopSignal(target: NodeJS.EventEmitter = process): AbortSignal {
  const stop = new AbortController();
  const abort = () => stop.abort();
  target.on("SIGTERM", abort);
  target.on("SIGINT", abort);
  return stop.signal;
}
