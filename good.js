/* good.js - user.js statements I note as good
   date: 14-Aug-24 */

/** privacy and security **/

/* disable DRM which uses EME */
user_pref("media.eme.enabled", false);
user_pref("browser.eme.ui.enabled", false);

/* enable PB mode */
user_pref("browser.privatebrowsing.autostart", true);

/* enable RFP */
user_pref("privacy.resistFingerprinting", true);
user_pref("privacy.resistFingerprinting.pbmode", true);

/* enable RFP letterboxing */
user_pref("privacy.resistFingerprinting.letterboxing", true);

/* disable geolocation */
user_pref("geo.enabled", false);

/* disable fullscreen API */
user_pref("full-screen-api.enabled", false);

/* block permissions
   0=always ask (default), 1=allow, 2=block
   WARNING: arkenfox says these prefs make you easily fingerprinted */
user_pref("permissions.default.geo", 2);
user_pref("permissions.default.camera", 2);
user_pref("permissions.default.microphone", 2);
user_pref("permissions.default.desktop-notification", 2);
user_pref("permissions.default.xr", 2);

/* disable WebRTC */
user_pref("media.peerconnection.enabled", false);

/* disable WASM */
user_pref("javascript.options.wasm", false);

/* disable pdfjs */
user_pref("pdfjs.disabled", true);
user_pref("pdfjs.enableScripting", false);

/* allow extensions to only use "profile" and "application" directories */
user_pref("extensions.enabledScopes", 5);
user_pref("extensions.autoDisableScopes", 15);

/* allow installing extensions without signatures */
user_pref("xpinstall.signatures.required", false);
user_pref("xpinstall.whitelist.required", false);

/* disable web and push notifications */
user_pref("dom.webnotifications.enabled", false);
user_pref("dom.push.enabled", false);

/* disable icon fonts */
user_pref("gfx.downloadable_fonts.enabled", false);
user_pref("gfx.downloadable_fonts.fallback_delay", -1);

/* spoof referers */
user_pref("network.http.referer.spoofSource", true);

/** misc **/

/* disable smooth scroll */
user_pref("general.smoothScroll", false);

/* disable spellcheck */
user_pref("layout.spellcheckDefault", 0);

/* disable hardware acceleration */
user_pref("browser.preferences.defaultPerformanceSettings.enabled", false);
user_pref("layers.acceleration.disabled", true);

/* disable password breach alerts */
user_pref("signon.management.page.breach-alerts.enabled", false);

/* disable loading custom fonts */
user_pref("browser.display.use_document_fonts", 0);

/* isolate requests to first party domains */
user_pref("privacy.firstparty.isolate", true);

/* (hopefully) disable extension auto-updates */
user_pref("extensions.update.autoUpdateDefault", false);
