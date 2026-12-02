import { useEffect, useState } from 'react';

const COPIED_DURATION_MS = 2000;

type ManualCopyStatus = 'idle' | 'copied' | 'failed';

export function useManualCopy() {
  const [status, setStatus] = useState<ManualCopyStatus>('idle');

  useEffect(() => {
    if (status !== 'copied') {
      return;
    }

    const timeoutID = window.setTimeout(() => setStatus('idle'), COPIED_DURATION_MS);

    return () => window.clearTimeout(timeoutID);
  }, [status]);

  async function copyText(text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setStatus('copied');
    } catch {
      setStatus('failed');
    }
  }

  return { isCopied: status === 'copied', isFailed: status === 'failed', copyText };
}
