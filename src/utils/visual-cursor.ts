import { Locator, Page } from 'playwright';
import { PLAYWRIGHT_RUNTIME } from '../config/env.js';

const CURSOR_BOOTSTRAP_FN = () => {
  const win = window as unknown as {
    __sdiCursorInstalled?: boolean;
    __sdiSetCursorPos?: (x: number, y: number) => void;
    __sdiSetCursorLabel?: (text: string) => void;
  };

  const ensureElements = () => {
    const root = document.body || document.documentElement;
    if (!root) return null;

    let cursor = document.getElementById('sdi-e2e-cursor');
    if (!cursor) {
      cursor = document.createElement('div');
      cursor.id = 'sdi-e2e-cursor';
      cursor.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style="filter:drop-shadow(0 2px 4px rgba(0,0,0,0.45))"><path d="M4 3L19 12L12.5 13.8L9.5 20L4 3Z" fill="#E11D48" stroke="#FFFFFF" stroke-width="2" stroke-linejoin="round"/></svg>`;
      Object.assign(cursor.style, {
        position: 'fixed',
        top: '24px',
        left: '24px',
        width: '24px',
        height: '24px',
        pointerEvents: 'none',
        zIndex: '2147483647',
        transform: 'translate(-2px, -2px)',
        transition: 'transform 0.08s ease-out'
      });
      root.appendChild(cursor);
    }

    let badge = document.getElementById('sdi-e2e-action-badge');
    if (!badge) {
      badge = document.createElement('div');
      badge.id = 'sdi-e2e-action-badge';
      Object.assign(badge.style, {
        position: 'fixed',
        bottom: '20px',
        left: '20px',
        padding: '8px 14px',
        borderRadius: '10px',
        background: 'rgba(15, 23, 42, 0.92)',
        color: '#F8FAFC',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        fontSize: '13px',
        fontWeight: '600',
        border: '1px solid rgba(225, 29, 72, 0.7)',
        boxShadow: '0 8px 24px rgba(0,0,0,0.35)',
        pointerEvents: 'none',
        zIndex: '2147483647',
        display: 'none',
        maxWidth: '420px',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      });
      root.appendChild(badge);
    }

    return { cursor, badge };
  };

  win.__sdiSetCursorPos = (x: number, y: number) => {
    const els = ensureElements();
    if (!els) return;
    els.cursor.style.left = `${x}px`;
    els.cursor.style.top = `${y}px`;
  };

  win.__sdiSetCursorLabel = (text: string) => {
    const els = ensureElements();
    if (!els) return;
    if (!text) {
      els.badge.style.display = 'none';
    } else {
      els.badge.textContent = text;
      els.badge.style.display = 'block';
    }
  };

  if (!win.__sdiCursorInstalled) {
    win.__sdiCursorInstalled = true;

    document.addEventListener(
      'mousemove',
      (e) => {
        win.__sdiSetCursorPos?.(e.clientX, e.clientY);
      },
      { passive: true, capture: true }
    );

    document.addEventListener(
      'mousedown',
      (e) => {
        const els = ensureElements();
        if (!els) return;
        els.cursor.style.transform = 'translate(-2px, -2px) scale(0.82)';

        // Efek ripple klik
        const ripple = document.createElement('div');
        Object.assign(ripple.style, {
          position: 'fixed',
          left: `${e.clientX}px`,
          top: `${e.clientY}px`,
          width: '28px',
          height: '28px',
          borderRadius: '9999px',
          border: '3px solid #10B981',
          background: 'rgba(16, 185, 129, 0.22)',
          transform: 'translate(-50%, -50%) scale(0.4)',
          opacity: '1',
          pointerEvents: 'none',
          zIndex: '2147483646',
          transition: 'transform 0.35s ease-out, opacity 0.35s ease-out'
        });
        (document.body || document.documentElement).appendChild(ripple);
        requestAnimationFrame(() => {
          ripple.style.transform = 'translate(-50%, -50%) scale(1.6)';
          ripple.style.opacity = '0';
        });
        setTimeout(() => ripple.remove(), 380);
      },
      { passive: true, capture: true }
    );

    document.addEventListener(
      'mouseup',
      () => {
        const els = ensureElements();
        if (!els) return;
        els.cursor.style.transform = 'translate(-2px, -2px) scale(1)';
      },
      { passive: true, capture: true }
    );
  }

  ensureElements();
};

/**
 * Memasang kursor mouse visual & badge aksi secara permanen pada setiap halaman (tahan React hydration).
 */
export async function attachVisualCursor(page: Page): Promise<void> {
  if (PLAYWRIGHT_RUNTIME.headless) return;
  await page.addInitScript(CURSOR_BOOTSTRAP_FN);
  await page.evaluate(CURSOR_BOOTSTRAP_FN).catch(() => {});
}

/**
 * Menampilkan label aksi yang sedang berjalan di sudut kiri bawah browser (mode visual).
 */
export async function showVisualActionLabel(page: Page, label: string): Promise<void> {
  if (PLAYWRIGHT_RUNTIME.headless) return;
  await page
    .evaluate(
      ({ bootstrapSrc, text }) => {
        const win = window as unknown as {
          __sdiCursorInstalled?: boolean;
          __sdiSetCursorLabel?: (t: string) => void;
        };
        if (!win.__sdiCursorInstalled) {
          (0, eval)(`(${bootstrapSrc})()`);
        }
        win.__sdiSetCursorLabel?.(text);
      },
      { bootstrapSrc: CURSOR_BOOTSTRAP_FN.toString(), text: label }
    )
    .catch(() => {});
}

/**
 * Menggerakkan kursor mouse secara halus menuju titik tengah elemen target
 * sekaligus menyorot (outline) elemen aktif pada mode visual.
 */
export async function moveMouseToLocator(
  page: Page,
  locator: Locator,
  actionLabel?: string,
  steps = 18
): Promise<void> {
  if (PLAYWRIGHT_RUNTIME.headless) return;
  try {
    if (actionLabel) {
      await showVisualActionLabel(page, actionLabel);
    }
    const box = await locator.boundingBox({ timeout: 1500 });
    if (!box || box.width <= 0 || box.height <= 0) return;
    const cx = box.x + box.width / 2;
    const cy = box.y + box.height / 2;
    await page.mouse.move(cx, cy, { steps });
  } catch {
    // Abaikan jika elemen sedang transisi/di luar viewport
  }
}

/**
 * Mengisi input dengan efek ketik terlihat pada mode visual + jeda singkat agar terbaca,
 * atau langsung `.fill()` cepat pada mode headless.
 */
export async function humanFillLocator(
  page: Page,
  locator: Locator,
  value: string,
  fieldLabel?: string
): Promise<void> {
  if (PLAYWRIGHT_RUNTIME.headless) {
    await locator.fill(value);
    return;
  }

  await moveMouseToLocator(page, locator, fieldLabel ? `✏️ Mengisi: ${fieldLabel}` : undefined);
  await locator.click({ force: true }).catch(() => {});
  await locator.fill('');

  // Ketik karakter demi karakter secara halus (batasi delay agar teks panjang tetap proporsional)
  const delay = value.length > 60 ? Math.min(PLAYWRIGHT_RUNTIME.typingDelayMs, 10) : PLAYWRIGHT_RUNTIME.typingDelayMs;
  if (delay > 0 && value.length <= 260) {
    await locator.pressSequentially(value, { delay });
  } else {
    await locator.fill(value);
  }

  if (PLAYWRIGHT_RUNTIME.formStepDelayMs > 0) {
    await page.waitForTimeout(PLAYWRIGHT_RUNTIME.formStepDelayMs);
  }
}

/**
 * Jeda visual antar interaksi form (hanya aktif saat mode visual / non-headless).
 */
export async function visualPause(page: Page, multiplier = 1): Promise<void> {
  if (PLAYWRIGHT_RUNTIME.headless || PLAYWRIGHT_RUNTIME.formStepDelayMs <= 0) return;
  await page.waitForTimeout(Math.round(PLAYWRIGHT_RUNTIME.formStepDelayMs * multiplier));
}
