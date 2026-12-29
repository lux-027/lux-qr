// Client-side QR form drafts — lets the user go back from the QR result page
// and edit without losing their inputs (stored in sessionStorage).
export function saveQrDraft(pageKey: string, path: string, data: unknown, qrId?: string) {
  try {
    sessionStorage.setItem(`qr:draft:${pageKey}`, JSON.stringify(data));
    sessionStorage.setItem('qr:draft:last', path);
    if (qrId) sessionStorage.setItem(`qr:draft:for:${qrId}`, path);
  } catch {}
}

export function loadQrDraft<T>(pageKey: string): T | null {
  try {
    const raw = sessionStorage.getItem(`qr:draft:${pageKey}`);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

export function getLastDraftPath(): string | null {
  try {
    return sessionStorage.getItem('qr:draft:last');
  } catch {
    return null;
  }
}

export function getDraftPathForQr(qrId: string): string | null {
  try {
    return sessionStorage.getItem(`qr:draft:for:${qrId}`) || sessionStorage.getItem('qr:draft:last');
  } catch {
    return null;
  }
}
