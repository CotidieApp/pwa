import type { Book } from 'epubjs';

export function openEpubBook(
  book: Book,
  source: string | ArrayBuffer,
  signal: AbortSignal,
  onNavigationError: (error: unknown) => void,
  timeoutMs = 20_000,
) {
  const loadNavigation = book.loadNavigation.bind(book);
  book.loadNavigation = async (packaging) => {
    try {
      return await loadNavigation(packaging);
    } catch (error) {
      if (!signal.aborted) onNavigationError(error);
      // epub.js 0.3.93 leaves loaded.navigation pending on rejection. Its
      // no-index branch still initializes navigation and the page list.
      return loadNavigation({} as typeof packaging);
    }
  };

  // Opening via the constructor reports failures as events and can leave
  // `opened` pending even when the container or package has already failed.
  const opening = Promise.resolve().then(async () => {
    signal.throwIfAborted();
    if (typeof source === 'string') await book.open(source);
    else await book.open(source);
    await book.opened;
  });

  let timer: ReturnType<typeof setTimeout>;
  let onAbort: () => void;
  const interrupted = new Promise<never>((_, reject) => {
    onAbort = () => reject(signal.reason);
    signal.addEventListener('abort', onAbort, { once: true });
    if (signal.aborted) onAbort();
    timer = setTimeout(() => reject(new Error('El EPUB tardó demasiado en abrirse. Cierra y vuelve a intentarlo.')), timeoutMs);
  });
  const ready = Promise.race([opening, interrupted]).finally(() => {
    clearTimeout(timer);
    signal.removeEventListener('abort', onAbort);
  });
  return { opening, ready };
}
