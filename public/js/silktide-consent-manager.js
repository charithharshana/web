// Cookie Consent Manager
window.silktideCookieBannerManager = (function() {
  let config = {};
  let consentData = {};
  let preferencesTrigger = null;
  
  // Default configuration
  const defaultConfig = {
    background: {
      showBackground: true
    },
    cookieIcon: {
      position: "bottomLeft"
    },
    cookieTypes: [],
    text: {
      banner: {
        description: "We use cookies to enhance your experience.",
        acceptAllButtonText: "Accept all",
        rejectNonEssentialButtonText: "Reject non-essential",
        preferencesButtonText: "Preferences"
      },
      preferences: {
        title: "Cookie Preferences",
        description: "Manage your cookie preferences."
      }
    },
    position: {
      banner: "bottomLeft"
    }
  };

  function init() {
    // Load existing consent
    loadConsent();
    
    // Create banner HTML
    createBannerHTML();
    
    // Show banner if no consent given
    if (!hasConsent()) {
      showBanner();
    } else {
      applyConsent();
    }
  }

  function updateCookieBannerConfig(newConfig) {
    config = { ...defaultConfig, ...newConfig };
    init();
  }

  function createBannerHTML() {
    // Remove existing elements
    const existingBanner = document.getElementById('cookie-consent-banner');
    const existingModal = document.getElementById('cookie-preferences-modal');
    
    if (existingBanner) existingBanner.remove();
    if (existingModal) existingModal.remove();

    // Create banner
    const banner = document.createElement('div');
    banner.id = 'cookie-consent-banner';
    banner.className = 'cookie-consent-banner hidden';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie settings');
    banner.innerHTML = `
      <h3>🍪 Cookie Settings</h3>
      <div>${config.text.banner.description}</div>
      <div class="cookie-consent-buttons">
        <button class="cookie-consent-button accept-all" onclick="silktideCookieBannerManager.acceptAll()">
          ${config.text.banner.acceptAllButtonText}
        </button>
        <button class="cookie-consent-button reject" onclick="silktideCookieBannerManager.rejectNonEssential()">
          ${config.text.banner.rejectNonEssentialButtonText}
        </button>
        <button class="cookie-consent-button preferences" onclick="silktideCookieBannerManager.showPreferences()">
          ${config.text.banner.preferencesButtonText}
        </button>
      </div>
    `;

    // Create preferences modal
    const modal = document.createElement('div');
    modal.id = 'cookie-preferences-modal';
    modal.className = 'cookie-preferences-modal hidden';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'cookie-preferences-title');
    modal.innerHTML = createPreferencesHTML();

    // Keep the initial notice in normal flow so it cannot cover page controls.
    const root = document.getElementById('root');
    if (root) {
      root.parentNode.insertBefore(banner, root);
    } else {
      document.body.appendChild(banner);
    }
    document.body.appendChild(modal);
  }

  function createPreferencesHTML() {
    let cookieTypesHTML = '';
    
    config.cookieTypes.forEach(type => {
      const isRequired = type.required || false;
      const isActive = consentData[type.id] !== false;
      
      cookieTypesHTML += `
        <div class="cookie-type">
          <div class="cookie-type-header">
            <h3>${type.name}</h3>
            <div class="cookie-toggle ${isActive ? 'active' : ''} ${isRequired ? 'disabled' : ''}"
                 role="switch"
                 tabindex="${isRequired ? '-1' : '0'}"
                 aria-checked="${isActive}"
                 aria-label="${type.name} cookies"
                 aria-disabled="${isRequired}"
                 onclick="${isRequired ? '' : `silktideCookieBannerManager.toggleCookieType('${type.id}')`}"
                 onkeydown="${isRequired ? '' : `if(event.key==='Enter'||event.key===' '){event.preventDefault();silktideCookieBannerManager.toggleCookieType('${type.id}')}`}">
              <div class="cookie-toggle-slider" aria-hidden="true"></div>
            </div>
          </div>
          <p>${type.description}</p>
        </div>
      `;
    });

    return `
      <div class="cookie-preferences-content">
        <h2 id="cookie-preferences-title">${config.text.preferences.title}</h2>
        <p>${config.text.preferences.description}</p>
        ${cookieTypesHTML}
        <div class="preferences-buttons">
          <button class="cookie-consent-button reject" onclick="silktideCookieBannerManager.closePreferences()">
            Cancel
          </button>
          <button class="cookie-consent-button accept-all" onclick="silktideCookieBannerManager.savePreferences()">
            Save Preferences
          </button>
        </div>
      </div>
    `;
  }

  function showBanner() {
    const banner = document.getElementById('cookie-consent-banner');
    if (banner) banner.classList.remove('hidden');
  }

  function hideBanner() {
    const banner = document.getElementById('cookie-consent-banner');
    if (banner) banner.classList.add('hidden');
  }

  function showPreferences() {
    const modal = document.getElementById('cookie-preferences-modal');
    if (modal) {
      preferencesTrigger = document.activeElement;
      modal.innerHTML = createPreferencesHTML();
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      const root = document.getElementById('root');
      if (root) root.inert = true;
      const firstButton = modal.querySelector('button');
      if (firstButton) firstButton.focus();
    }
  }

  function closePreferences() {
    const modal = document.getElementById('cookie-preferences-modal');
    if (modal) {
      modal.classList.add('hidden');
      document.body.style.overflow = '';
      const root = document.getElementById('root');
      if (root) root.inert = false;
      if (preferencesTrigger && typeof preferencesTrigger.focus === 'function') {
        preferencesTrigger.focus();
      }
    }
  }

  function handleModalKeydown(event) {
    const modal = document.getElementById('cookie-preferences-modal');
    if (!modal || modal.classList.contains('hidden')) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closePreferences();
      return;
    }

    if (event.key !== 'Tab') return;
    const focusable = Array.from(modal.querySelectorAll('button, [tabindex="0"]'))
      .filter(element => !element.disabled && element.getAttribute('aria-disabled') !== 'true');
    if (focusable.length === 0) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (!modal.contains(document.activeElement)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    } else if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  document.addEventListener('keydown', handleModalKeydown);

  function acceptAll() {
    config.cookieTypes.forEach(type => {
      consentData[type.id] = true;
      if (type.onAccept) type.onAccept();
    });
    saveConsent();
    hideBanner();
  }

  function rejectNonEssential() {
    config.cookieTypes.forEach(type => {
      if (type.required) {
        consentData[type.id] = true;
        if (type.onAccept) type.onAccept();
      } else {
        consentData[type.id] = false;
        if (type.onReject) type.onReject();
      }
    });
    saveConsent();
    hideBanner();
  }

  function toggleCookieType(typeId) {
    const type = config.cookieTypes.find(t => t.id === typeId);
    if (type && !type.required) {
      consentData[typeId] = !consentData[typeId];
      
      // Update toggle UI
      const toggle = document.querySelector(`[onclick*="${typeId}"]`);
      if (toggle) {
        toggle.classList.toggle('active', consentData[typeId]);
        toggle.setAttribute('aria-checked', String(consentData[typeId]));
      }
    }
  }

  function savePreferences() {
    config.cookieTypes.forEach(type => {
      if (consentData[type.id]) {
        if (type.onAccept) type.onAccept();
      } else {
        if (type.onReject) type.onReject();
      }
    });
    saveConsent();
    const trigger = preferencesTrigger;
    closePreferences();
    preferencesTrigger = null;
    hideBanner();
    if (trigger?.closest('#cookie-consent-banner')) {
      document.getElementById('cookie-settings-button')?.focus();
    }
  }

  function saveConsent() {
    localStorage.setItem('cookie-consent', JSON.stringify({
      timestamp: Date.now(),
      consent: consentData
    }));
    applyConsent();
  }

  function loadConsent() {
    const saved = localStorage.getItem('cookie-consent');
    if (saved) {
      const data = JSON.parse(saved);
      consentData = data.consent || {};
    } else {
      // Set defaults
      config.cookieTypes.forEach(type => {
        consentData[type.id] = type.defaultValue !== undefined ? type.defaultValue : type.required || false;
      });
    }
  }

  function hasConsent() {
    const saved = localStorage.getItem('cookie-consent');
    return !!saved;
  }

  function applyConsent() {
    // Apply consent decisions
    config.cookieTypes.forEach(type => {
      if (consentData[type.id] && type.onAccept) {
        type.onAccept();
      } else if (!consentData[type.id] && type.onReject) {
        type.onReject();
      }
    });
  }

  // Public API
  return {
    updateCookieBannerConfig,
    acceptAll,
    rejectNonEssential,
    showPreferences,
    closePreferences,
    toggleCookieType,
    savePreferences
  };
})();

// Initialize when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    // Will be initialized when config is set
  });
}
