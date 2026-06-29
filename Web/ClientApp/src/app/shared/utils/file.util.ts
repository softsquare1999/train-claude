/**
 * Reveal a fetched Blob in a browser tab (preview, e.g. PDF/image renders inline).
 *
 * Open the tab synchronously during the user gesture — `window.open('', '_blank')` — and pass it
 * here once the blob arrives. This avoids popup blockers and works even when the request needs an
 * auth header (the blob is fetched via HttpClient, then shown from a local object URL).
 */
export function revealBlobInTab(tab: Window | null, blob: Blob): void {
  const url = URL.createObjectURL(blob);
  if (tab) {
    tab.location.href = url;
  } else {
    window.open(url, '_blank');
  }
  // Release the object URL after the tab has had time to load it.
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
}
