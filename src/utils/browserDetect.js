/**
 * Functions to detect the browser.
 *
 * Note that they are not foolproof but should be reliable enough for most use cases.
 */

/**
 * Returns true if the browser is Safari.
 *
 * This function will return true for both the desktop and mobile versions of
 * Safari, as well as for Safari Technology Preview.
 */
export function isSafari() {
  // Try User-Agent Client Hints first (modern browsers)
  if (navigator.userAgentData?.brands) {
    return navigator.userAgentData.brands.some(b => b.brand === "Safari");
  }

  // Fallback to feature detection
  if (typeof navigator.standalone !== 'undefined' || /Apple/.test(navigator.vendor)) {
    return true;
  }

  // Last resort: UA string
  const ua = navigator.userAgent;
  return /Safari\//.test(ua) && !/Chrome|Chromium|Edg|OPR/.test(ua);
}

/**
 * Returns true if the browser is Firefox on any platform.
 */
export function isFirefox() {
  // Try User-Agent Client Hints first (modern browsers)
  if (navigator.userAgentData?.brands) {
    return navigator.userAgentData.brands.some(b => b.brand === "Firefox");
  }

  // Fallback to feature detection
  if ('mozPower' in navigator || 'buildID' in navigator) {
    return true;
  }

  // Last resort: UA string
  return /Firefox/.test(navigator.userAgent);
}

/**
 * Returns true if the browser is Firefox on desktop.
 */
export function isFirefoxDesktop() {
  if (!isFirefox()) return false;

  // Check if it's NOT a mobile device
  return !/Android|iPhone|iPad|iPod/.test(navigator.userAgent);
}

/**
 * Returns true if the browser is Firefox Mobile on Android or iOS.
 */
export function isFirefoxMobile() {
  if (!isFirefox()) return false;

  // Check if it's a mobile device
  return /Android|iPhone|iPad|iPod/.test(navigator.userAgent);
}
