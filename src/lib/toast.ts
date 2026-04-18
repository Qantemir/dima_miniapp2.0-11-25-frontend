import { toast as sonnerToast } from 'sonner';

const _recent = new Map<string, number>();
function shouldShow(msg: string) {
  const now = Date.now();
  const last = _recent.get(msg) ?? 0;
  if (now - last < 2000) return false;
  _recent.set(msg, now);
  // Periodically prune
  if (_recent.size > 50) {
    for (const [k, t] of _recent) if (now - t > 10000) _recent.delete(k);
  }
  return true;
}

export const toast = {
  success: (message: string) => {
    if (!shouldShow(message)) return;
    sonnerToast.success(message);
  },
  error: (message: string) => {
    if (!shouldShow(message)) return;
    sonnerToast.error(message);
  },
  info: (message: string) => {
    if (!shouldShow(message)) return;
    sonnerToast.info(message);
  },
  warning: (message: string) => {
    if (!shouldShow(message)) return;
    sonnerToast.warning(message);
  },
  // Для обратной совместимости - показываем как info
  show: (message: string) => {
    if (!shouldShow(message)) return;
    sonnerToast.info(message);
  },
};
