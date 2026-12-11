const installPromptScript = `(() => {
  if (window.__memoryN0ctPwaInstallPrompt) return;
  window.__memoryN0ctPwaInstallPrompt = true;

  const STORAGE_KEY = 'memory-n0tes:pwa-install';
  const DISMISS_FOR_MS = 14 * 24 * 60 * 60 * 1000;
  let deferredInstallPrompt;
  let panel;

  const isStandalone = () =>
    window.matchMedia?.('(display-mode: standalone)').matches === true ||
    navigator.standalone === true;

  const isIosOrIpados = () =>
    /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  function readState() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch {
      return {};
    }
  }

  function writeState(patch) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...readState(), ...patch }));
    } catch {
      // The install flow remains usable when storage is unavailable.
    }
  }

  function isSuppressed() {
    const state = readState();
    return state.installed === true || Number(state.dismissedUntil || 0) > Date.now();
  }

  function removePanel() {
    panel?.remove();
    panel = undefined;
  }

  function dismissPrompt() {
    writeState({ dismissedUntil: Date.now() + DISMISS_FOR_MS });
    removePanel();
  }

  function markInstalled() {
    writeState({ installed: true, dismissedUntil: 0 });
    deferredInstallPrompt = undefined;
    removePanel();
  }

  function createPanel(manualInstructions = false) {
    if (panel || isStandalone() || isSuppressed()) return;
    if (!document.body) {
      window.setTimeout(() => createPanel(manualInstructions), 50);
      return;
    }

    const aside = document.createElement('aside');
    aside.className = 'memory-n0tes-install-prompt';
    aside.setAttribute('role', 'status');
    aside.setAttribute('aria-live', 'polite');
    aside.setAttribute('aria-label', 'Install Memory N0tes');

    const heading = document.createElement('div');
    heading.className = 'memory-n0tes-install-heading';

    const iconLink = document.querySelector('link[rel="icon"]');
    if (iconLink?.href) {
      const icon = document.createElement('img');
      icon.className = 'memory-n0tes-install-icon';
      icon.src = iconLink.href;
      icon.alt = '';
      icon.width = 44;
      icon.height = 44;
      heading.append(icon);
    }

    const textBlock = document.createElement('div');
    textBlock.className = 'memory-n0tes-install-copy';
    const title = document.createElement('strong');
    title.textContent = 'Install Memory N0tes';
    const description = document.createElement('p');
    description.textContent = manualInstructions
      ? 'On iPhone or iPad, open the Share menu and choose “Add to Home Screen”.'
      : 'Keep your Class XII notes one tap away in a focused app window.';
    textBlock.append(title, description);
    heading.append(textBlock);

    const actions = document.createElement('div');
    actions.className = 'memory-n0tes-install-actions';

    if (manualInstructions) {
      const gotIt = document.createElement('button');
      gotIt.type = 'button';
      gotIt.className = 'memory-n0tes-install-primary';
      gotIt.textContent = 'Got it';
      gotIt.addEventListener('click', dismissPrompt);
      actions.append(gotIt);
    } else {
      const install = document.createElement('button');
      install.type = 'button';
      install.className = 'memory-n0tes-install-primary';
      install.textContent = 'Install';
      install.addEventListener('click', async () => {
        if (install.getAttribute('aria-disabled') === 'true') return;
        const promptEvent = deferredInstallPrompt;
        if (!promptEvent) {
          removePanel();
          return;
        }

        // This event is single-use. Call prompt() directly from this click
        // handler before awaiting anything, preserving the browser user gesture.
        deferredInstallPrompt = undefined;
        install.setAttribute('aria-disabled', 'true');
        try {
          const promptPromise = promptEvent.prompt();
          const choicePromise = promptEvent.userChoice;
          await promptPromise;
          const choice = await choicePromise;
          if (choice?.outcome === 'accepted') markInstalled();
          else dismissPrompt();
        } catch (error) {
          console.warn('[Memory N0tes] The browser install prompt could not be completed.', error);
          dismissPrompt();
        } finally {
          install.removeAttribute('aria-disabled');
          removePanel();
        }
      });
      actions.append(install);
    }

    const later = document.createElement('button');
    later.type = 'button';
    later.className = 'memory-n0tes-install-later';
    later.textContent = 'Not now';
    later.addEventListener('click', dismissPrompt);
    actions.append(later);

    aside.append(heading, actions);
    panel = aside;
    document.body.append(aside);
    requestAnimationFrame(() => panel?.classList.add('is-visible'));
  }

  const style = document.createElement('style');
  style.dataset.memoryN0ctInstallPrompt = '';
  style.textContent = [
    '.memory-n0tes-install-prompt{position:fixed;z-index:10000;inset-inline-end:max(1rem,env(safe-area-inset-right));inset-block-end:max(1rem,env(safe-area-inset-bottom));box-sizing:border-box;width:min(25rem,calc(100vw - 2rem));padding:1rem;border:1px solid var(--n0ct-border-strong,#555b78);border-radius:1rem;color:var(--n0ct-text-primary,#e6eaf8);background:var(--n0ct-surface-elevated,#171a2a);box-shadow:var(--n0ct-shadow-popover,0 16px 48px rgb(0 0 0 / 28%));opacity:0;transform:translateY(.7rem);transition:opacity 180ms ease,transform 180ms ease}',
    '.memory-n0tes-install-prompt.is-visible{opacity:1;transform:translateY(0)}',
    '.memory-n0tes-install-heading{display:flex;align-items:center;gap:.8rem}',
    '.memory-n0tes-install-icon{flex:none;width:2.75rem;height:2.75rem;border-radius:.7rem}',
    '.memory-n0tes-install-copy{min-width:0}',
    '.memory-n0tes-install-copy strong{display:block;color:var(--n0ct-text-primary,#e6eaf8);font-size:.98rem;font-weight:750;line-height:1.35}',
    '.memory-n0tes-install-copy p{margin:.22rem 0 0;color:var(--n0ct-text-secondary,#b7bfdc);font-size:.82rem;line-height:1.45}',
    '.memory-n0tes-install-actions{display:flex;justify-content:flex-end;flex-wrap:wrap;gap:.55rem;margin-top:.9rem}',
    '.memory-n0tes-install-actions button{min-height:2.35rem;padding:.45rem .9rem;border:1px solid transparent;border-radius:.58rem;font:inherit;font-size:.82rem;font-weight:700;cursor:pointer}',
    '.memory-n0tes-install-primary{color:#080a15;background:linear-gradient(115deg,#f25cff 0%,#8c42ff 52%,#00e5ff 100%)}',
    '.memory-n0tes-install-primary[aria-disabled="true"]{cursor:wait;opacity:.7}',
    '.memory-n0tes-install-later{border-color:var(--n0ct-border,#444a66)!important;color:var(--n0ct-text-secondary,#b7bfdc);background:transparent}',
    '@media(max-width:38rem){.memory-n0tes-install-prompt{inset-inline:max(.75rem,env(safe-area-inset-left));inset-block-end:max(.75rem,env(safe-area-inset-bottom));width:auto}}',
    '@media(prefers-reduced-motion:reduce){.memory-n0tes-install-prompt{transition:none;transform:none}}',
  ].join('\n');
  document.head.append(style);

  window.addEventListener('beforeinstallprompt', (event) => {
    if (isStandalone() || isSuppressed()) return;
    event.preventDefault();
    deferredInstallPrompt = event;
    window.setTimeout(() => createPanel(false), 1800);
  });

  window.addEventListener('appinstalled', markInstalled);

  // beforeinstallprompt is not available on iOS. Offer accurate manual
  // Add to Home Screen instructions there rather than a non-functional button.
  if (isIosOrIpados() && !isStandalone() && !isSuppressed()) {
    const showManualPrompt = () => window.setTimeout(() => {
      if (!deferredInstallPrompt) createPanel(true);
    }, 5000);
    if (document.readyState === 'complete') showManualPrompt();
    else window.addEventListener('load', showManualPrompt, { once: true });
  }
})();`;

export function createMemoryN0ctInstallPromptIntegration() {
  return {
    name: 'memory-n0tes-pwa-install-prompt',
    hooks: {
      'astro:config:setup': ({ command, injectScript }) => {
        if (command !== 'build') return;
        injectScript('page', installPromptScript);
      },
    },
  };
}
