/**
 * ComplianceKit Cookie Consent Script
 * This script runs on client websites to manage cookie consent
 */

(function() {
  'use strict';

  // Configuration
  const CONFIG = {
    API_BASE: 'http://localhost:3000/api/v1', // Will be updated dynamically
    COOKIE_NAME: 'compliancekit_consent',
    COOKIE_EXPIRES: 365, // days
    BANNER_ID: 'compliancekit-banner',
    OVERLAY_ID: 'compliancekit-overlay'
  };

  // Get site ID from script tag and determine API base
  const currentScript = document.currentScript ||
    Array.from(document.scripts).find(s => s.src.includes('script.js') && s.dataset.siteId);

  if (!currentScript || !currentScript.dataset.siteId) {
    console.error('ComplianceKit: Site ID not found. Ensure data-site-id is set on the script tag.');
    return;
  }

  const SITE_ID = currentScript.dataset.siteId;

  // Determine API base URL from script source
  const scriptUrl = new URL(currentScript.src);
  CONFIG.API_BASE = `${scriptUrl.protocol}//${scriptUrl.host}/api/v1`;

  // State management
  let bannerConfig = null;
  let cookieCategories = null;
  let blockedScripts = [];
  let isProcessing = false;

  /**
   * Cookie utilities
   */
  const CookieUtils = {
    set(name, value, days) {
      const expires = new Date(Date.now() + days * 24 * 60 * 60 * 1000).toUTCString();
      document.cookie = `${name}=${encodeURIComponent(JSON.stringify(value))}; expires=${expires}; path=/; SameSite=Lax`;
    },

    get(name) {
      const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
      if (match) {
        try {
          return JSON.parse(decodeURIComponent(match[2]));
        } catch (e) {
          return null;
        }
      }
      return null;
    },

    delete(name) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;`;
    }
  };

  /**
   * Script blocking utilities
   */
  const ScriptBlocker = {
    // Known tracking domains and scripts to block
    BLOCKED_DOMAINS: [
      'google-analytics.com',
      'googletagmanager.com',
      'facebook.net',
      'connect.facebook.net',
      'doubleclick.net',
      'googlesyndication.com',
      'hotjar.com',
      'intercom.io',
      'mixpanel.com',
      'segment.com'
    ],

    init() {
      this.interceptScriptInsertion();
      this.blockExistingScripts();
    },

    interceptScriptInsertion() {
      // Override createElement to intercept script creation
      const originalCreateElement = document.createElement;
      document.createElement = function(tagName) {
        const element = originalCreateElement.call(this, tagName);

        if (tagName.toLowerCase() === 'script') {
          const originalSrcSetter = Object.getOwnPropertyDescriptor(HTMLScriptElement.prototype, 'src').set;

          Object.defineProperty(element, 'src', {
            set: function(value) {
              if (ScriptBlocker.shouldBlock(value)) {
                console.log('ComplianceKit: Blocked script:', value);
                blockedScripts.push(value);
                return; // Don't set the src
              }
              originalSrcSetter.call(this, value);
            },
            get: function() {
              return this.getAttribute('src');
            }
          });
        }

        return element;
      };

      // Override appendChild to catch script insertions
      const originalAppendChild = Node.prototype.appendChild;
      Node.prototype.appendChild = function(child) {
        if (child.tagName === 'SCRIPT' && ScriptBlocker.shouldBlock(child.src)) {
          console.log('ComplianceKit: Blocked script appendChild:', child.src);
          blockedScripts.push(child.src);
          return child; // Return the script but don't actually append it
        }
        return originalAppendChild.call(this, child);
      };
    },

    blockExistingScripts() {
      // Find and disable existing tracking scripts
      const scripts = document.querySelectorAll('script[src]');
      scripts.forEach(script => {
        if (this.shouldBlock(script.src)) {
          console.log('ComplianceKit: Disabled existing script:', script.src);
          script.type = 'text/plain';
          script.dataset.blocked = 'true';
          blockedScripts.push(script.src);
        }
      });
    },

    shouldBlock(src) {
      if (!src) return false;

      // Don't block our own script
      if (src.includes('compliancekit')) return false;

      return this.BLOCKED_DOMAINS.some(domain => src.includes(domain));
    },

    unblockScripts() {
      // Re-enable blocked scripts after consent
      blockedScripts.forEach(src => {
        const newScript = document.createElement('script');
        newScript.src = src;
        newScript.async = true;
        document.head.appendChild(newScript);
      });

      // Re-enable disabled scripts
      document.querySelectorAll('script[data-blocked="true"]').forEach(script => {
        script.type = 'text/javascript';
        script.removeAttribute('data-blocked');

        // Create new script to execute
        const newScript = document.createElement('script');
        newScript.src = script.src;
        newScript.async = true;
        document.head.appendChild(newScript);
      });

      blockedScripts = [];
    }
  };

  /**
   * API utilities
   */
  const API = {
    async fetchBannerConfig() {
      try {
        const response = await fetch(`${CONFIG.API_BASE}/banner_config?site_id=${SITE_ID}`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        return await response.json();
      } catch (error) {
        console.error('ComplianceKit: Failed to fetch banner config:', error);
        return null;
      }
    },

    async recordConsent(choices) {
      try {
        await fetch(`${CONFIG.API_BASE}/consent`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            site_id: SITE_ID,
            choices,
            timestamp: new Date().toISOString(),
            user_agent: navigator.userAgent,
            ip: null // Will be detected server-side
          })
        });
      } catch (error) {
        console.error('ComplianceKit: Failed to record consent:', error);
      }
    }
  };

  /**
   * Banner UI utilities
   */
  const BannerUI = {
    create() {
      if (!bannerConfig) return;

      const banner = document.createElement('div');
      banner.id = CONFIG.BANNER_ID;
      banner.innerHTML = this.getHTML();
      banner.style.cssText = this.getCSS();

      // Add event listeners
      this.addEventListeners(banner);

      // Insert into DOM
      if (bannerConfig.style === 'modal') {
        this.createOverlay();
      }

      document.body.appendChild(banner);

      // Trigger animation
      requestAnimationFrame(() => {
        banner.classList.add('ck-banner-visible');
      });
    },

    getHTML() {
      const { title, message, acceptText, declineText, showDecline, showSettings } = bannerConfig;

      return `
        <div class="ck-banner-content">
          ${title ? `<h3 class="ck-banner-title">${this.escapeHTML(title)}</h3>` : ''}
          <p class="ck-banner-message">${this.escapeHTML(message)}</p>
          <div class="ck-banner-buttons">
            <button class="ck-btn ck-btn-accept" data-action="accept">
              ${this.escapeHTML(acceptText)}
            </button>
            ${showDecline ? `
              <button class="ck-btn ck-btn-decline" data-action="decline">
                ${this.escapeHTML(declineText)}
              </button>
            ` : ''}
            ${showSettings ? `
              <button class="ck-btn ck-btn-settings" data-action="settings">
                Customize Settings
              </button>
            ` : ''}
          </div>
        </div>
      `;
    },

    getCSS() {
      const { style, primaryColor, textColor, backgroundColor, position } = bannerConfig;

      const baseStyles = `
        position: fixed;
        z-index: 999999;
        font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
        font-size: 14px;
        line-height: 1.5;
        color: ${textColor};
        background-color: ${backgroundColor};
        border: 1px solid #e5e7eb;
        box-shadow: 0 10px 25px rgba(0,0,0,0.1);
        opacity: 0;
        transform: translateY(100%);
        transition: all 0.3s ease-in-out;
      `;

      const positionStyles = {
        'bottom-bar': 'bottom: 0; left: 0; right: 0; padding: 20px;',
        'top-bar': 'top: 0; left: 0; right: 0; padding: 20px;',
        'modal': `
          top: 50%; left: 50%; 
          transform: translate(-50%, -50%) scale(0.9);
          max-width: 500px; width: 90%;
          border-radius: 12px; padding: 24px;
        `,
        'corner-popup': `
          ${position.includes('bottom') ? 'bottom: 20px;' : 'top: 20px;'}
          ${position.includes('right') ? 'right: 20px;' : 'left: 20px;'}
          max-width: 380px; border-radius: 12px; padding: 20px;
        `
      };

      return baseStyles + positionStyles[style];
    },

    createOverlay() {
      const overlay = document.createElement('div');
      overlay.id = CONFIG.OVERLAY_ID;
      overlay.style.cssText = `
        position: fixed;
        top: 0; left: 0; right: 0; bottom: 0;
        background-color: rgba(0,0,0,0.5);
        z-index: 999998;
        opacity: 0;
        transition: opacity 0.3s ease-in-out;
      `;
      document.body.appendChild(overlay);

      requestAnimationFrame(() => {
        overlay.style.opacity = '1';
      });
    },

    addEventListeners(banner) {
      banner.addEventListener('click', (e) => {
        const action = e.target.dataset.action;
        if (action) {
          this.handleAction(action);
        }
      });

      // Add CSS for visible state
      const style = document.createElement('style');
      style.textContent = `
        .ck-banner-visible {
          opacity: 1 !important;
          transform: ${bannerConfig.style === 'modal' ? 'translate(-50%, -50%) scale(1)' : 'translateY(0)'} !important;
        }
        .ck-banner-content { max-width: 100%; }
        .ck-banner-title { 
          margin: 0 0 12px 0; 
          font-size: 18px; 
          font-weight: 600; 
        }
        .ck-banner-message { 
          margin: 0 0 20px 0; 
          opacity: 0.9; 
        }
        .ck-banner-buttons { 
          display: flex; 
          gap: 12px; 
          flex-wrap: wrap; 
        }
        .ck-btn {
          padding: 10px 20px;
          border: none;
          border-radius: 6px;
          font-size: 14px;
          font-weight: 500;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .ck-btn-accept {
          background-color: ${bannerConfig.primaryColor};
          color: white;
        }
        .ck-btn-accept:hover {
          filter: brightness(1.1);
        }
        .ck-btn-decline, .ck-btn-settings {
          background-color: transparent;
          color: ${bannerConfig.primaryColor};
          border: 1px solid ${bannerConfig.primaryColor};
        }
        .ck-btn-decline:hover, .ck-btn-settings:hover {
          background-color: ${bannerConfig.primaryColor};
          color: white;
        }
        @media (max-width: 640px) {
          .ck-banner-buttons { flex-direction: column; }
          .ck-btn { text-align: center; }
        }
      `;
      document.head.appendChild(style);
    },

    handleAction(action) {
      if (isProcessing) return;
      isProcessing = true;

      switch (action) {
        case 'accept':
          this.acceptAll();
          break;
        case 'decline':
          this.declineAll();
          break;
        case 'settings':
          this.showSettings();
          break;
      }
    },

    acceptAll() {
      const consent = {
        consented: true,
        categories: {
          necessary: true,
          analytics: true,
          marketing: true,
          functional: true
        },
        timestamp: new Date().toISOString(),
        version: '1.0'
      };

      CookieUtils.set(CONFIG.COOKIE_NAME, consent, CONFIG.COOKIE_EXPIRES);
      API.recordConsent(consent);
      ScriptBlocker.unblockScripts();
      this.remove();
    },

    declineAll() {
      const consent = {
        consented: false,
        categories: {
          necessary: true,
          analytics: false,
          marketing: false,
          functional: false
        },
        timestamp: new Date().toISOString(),
        version: '1.0'
      };

      CookieUtils.set(CONFIG.COOKIE_NAME, consent, CONFIG.COOKIE_EXPIRES);
      API.recordConsent(consent);
      this.remove();
    },

    showSettings() {
      // TODO: Implement detailed cookie settings modal
      // For now, default to accept all
      this.acceptAll();
    },

    remove() {
      const banner = document.getElementById(CONFIG.BANNER_ID);
      const overlay = document.getElementById(CONFIG.OVERLAY_ID);

      if (banner) {
        banner.style.opacity = '0';
        banner.style.transform = bannerConfig.style === 'modal' ?
          'translate(-50%, -50%) scale(0.9)' : 'translateY(100%)';

        setTimeout(() => {
          banner.remove();
        }, 300);
      }

      if (overlay) {
        overlay.style.opacity = '0';
        setTimeout(() => {
          overlay.remove();
        }, 300);
      }

      isProcessing = false;
    },

    escapeHTML(text) {
      const div = document.createElement('div');
      div.textContent = text;
      return div.innerHTML;
    }
  };

  /**
   * Main initialization
   */
  async function init() {
    console.log('ComplianceKit: Initializing for site', SITE_ID);

    // Check for existing consent
    const existingConsent = CookieUtils.get(CONFIG.COOKIE_NAME);

    if (existingConsent) {
      console.log('ComplianceKit: Existing consent found', existingConsent);

      if (existingConsent.consented) {
        // User has consented, allow all scripts to run normally
        return;
      } else {
        // User has declined, continue blocking scripts but don't show banner
        ScriptBlocker.init();
        return;
      }
    }

    // No consent found, show banner and block scripts
    console.log('ComplianceKit: No consent found, showing banner');

    // Initialize script blocking
    ScriptBlocker.init();

    // Fetch banner configuration
    const config = await API.fetchBannerConfig();

    if (!config) {
      console.error('ComplianceKit: Could not load banner configuration');
      return;
    }

    bannerConfig = config.banner;
    cookieCategories = config.cookies;

    // Create and show banner
    BannerUI.create();
  }

  // Initialize when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Expose global API for advanced usage
  window.ComplianceKit = {
    getConsent: () => CookieUtils.get(CONFIG.COOKIE_NAME),
    updateConsent: (consent) => {
      CookieUtils.set(CONFIG.COOKIE_NAME, consent, CONFIG.COOKIE_EXPIRES);
      API.recordConsent(consent);
    },
    showBanner: () => {
      CookieUtils.delete(CONFIG.COOKIE_NAME);
      init();
    },
    version: '1.0.0'
  };

})();
