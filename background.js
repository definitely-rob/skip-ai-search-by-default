const GOOG_HOST = /^(www\.)?google\.[a-z.]+$/;
const BING_HOST = /^(www\.|cn\.)?bing\.com$/;
const DDG_HOST = /^(www\.)?duckduckgo\.com$/;
const BING_MENTIONS_AI = /\b(ai|a\.i)\b/i;
let settings;
const pendingChanges = {};

browser.storage.onChanged.addListener((changes, area) => {
  if (area !== "local") return;

    for (const [key, { newValue }] of Object.entries(changes)) {
      if (!Object.hasOwn(DEFAULTS, key)) continue;

      const value = newValue === undefined ? DEFAULTS[key] : newValue;

      if (settings === undefined) {
        pendingChanges[key] = value;
      } else if (settings !== null) {
        settings[key] = value;
      }
    }
});

async function initializeSettings() {
  try {
    const stored = await browser.storage.local.get(DEFAULTS);
    settings = { ...DEFAULTS, ...stored, ...pendingChanges };
  } catch (error) {
    console.error("Unable to read extension settings.", error);
    settings = null;
  } finally {
    for (const key of Object.keys(pendingChanges)) {
      delete pendingChanges[key];
    }
  }
}

const settingsReady = initializeSettings();

function sameSearchOrigin(url, originUrl) {
  if (!originUrl) return null;

  let origin;
  try {
    origin = new URL(originUrl);
  } catch {
    return null;
  }

  if (!GOOG_HOST.test(origin.hostname) ||
      origin.pathname !== "/search") return null;

  const from = origin.searchParams;

  return from.get("q") === url.searchParams.get("q") ? from : null;
}

function google(url, s, details) {
  const params = url.searchParams;

  if (params.has("tbm")) return null;

  const udm = params.get("udm");
  const from = sameSearchOrigin(url, details.originUrl);
  const wantsTools = s.googleTools && isToolQuery(params.get("q"));

  if (udm === "14") {
    if (!wantsTools || from) return null;

    params.delete("udm");

    return url;
  }

  if (udm && udm !== "50") return null;
  if (!udm && from && (from.has("udm") || from.has("tbm"))) return null;
  if (!udm && wantsTools) return null;

  params.set("udm", "14");

  return url;
}

function bing(url) {
  const query = url.searchParams.get("q");

  if (BING_MENTIONS_AI.test(query)) return null;

  url.searchParams.set("q", `${query.trim()} -ai`);

  return url;
}

function duckDuckGo(url) {
  url.hostname = "noai.duckduckgo.com";

  return url;
}

function onBeforeRequest(details) {
  if (details.method !== "GET") return {};

  const url = new URL(details.url);
  const query = url.searchParams.get("q");

  if (!query || !query.trim()) return {};

  const isGoogle = GOOG_HOST.test(url.hostname) &&
    url.pathname === "/search";

  const isBing = BING_HOST.test(url.hostname) &&
    url.pathname === "/search";

  const isDDG = DDG_HOST.test(url.hostname) &&
    url.pathname === "/";

  if (!isGoogle && !isBing && !isDDG) return {};
  
  if (settings === undefined) {
    return settingsReady.then(() => redirectSearch());
  }

  return redirectSearch();

  function redirectSearch() {
    if (settings === null) return {};

    const s = settings;
    let result = null;

    if (isGoogle && s.google) {
      result = google(url, s, details);
    } else if (isBing && s.bing) {
      result = bing(url);
    } else if (isDDG && s.ddgNoai) {
      result = duckDuckGo(url);
    }

    return result ? { redirectUrl: result.toString() } : {};
  }
}

const SEARCH_URLS = browser.runtime.getManifest().host_permissions
  .map(pattern => pattern.includes("duckduckgo.com")
    ? pattern
    : pattern.replace(/\/\*$/, "/search*"));

browser.webRequest.onBeforeRequest.addListener(
  onBeforeRequest,
  { urls: SEARCH_URLS, types: ["main_frame"] },
  ["blocking"]
);