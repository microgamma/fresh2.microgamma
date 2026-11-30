import { useEffect } from "preact/hooks";
import Countly from "countly-sdk-web";
import {
  type Segmentation,
  TRACK_EVENT,
  type TrackDetail,
} from "../utils/track.ts";

// "Microgamma Website" on the staging server. Both values ship to every
// visitor's browser, so they are config, not secrets.
const APP_KEY = "ddc4e7c49e2b827b3fece036a01351700fde3e39";
const SERVER = "https://staging.count.ly";

const WEB_APP_HOST = "play.microgamma.io";

function send(key: string, segmentation: Segmentation = {}) {
  Countly.add_event({
    key,
    count: 1,
    segmentation: { ...segmentation, page: location.pathname },
  });
}

// data-track-platform="x" → { platform: "x" }
function segmentationOf(el: HTMLElement): Segmentation {
  const seg: Segmentation = {};
  for (const [k, v] of Object.entries(el.dataset)) {
    if (k.startsWith("track") && k.length > 5 && v !== undefined) {
      seg[k[5].toLowerCase() + k.slice(6)] = v;
    }
  }
  return seg;
}

function onClick(e: MouseEvent) {
  const target = e.target as Element | null;
  const tagged = target?.closest<HTMLElement>("[data-track]");
  if (tagged && tagged.tagName !== "DETAILS") {
    send(tagged.dataset.track!, segmentationOf(tagged));
    return;
  }

  // Links worth an event wherever they appear, without tagging each one.
  const a = target?.closest("a");
  if (!a?.href) return;
  const url = new URL(a.href, location.href);
  if (url.host === WEB_APP_HOST) send("open_web_app");
  else if (url.origin === location.origin && url.pathname === "/login") {
    send("login_click");
  }
}

function onToggle(e: Event) {
  const el = e.target as HTMLElement;
  if (el instanceof HTMLDetailsElement && el.open && el.dataset.track) {
    send(el.dataset.track, segmentationOf(el));
  }
}

function onTrack(e: Event) {
  const { key, segmentation } = (e as CustomEvent<TrackDetail>).detail;
  send(key, segmentation);
}

// Fresh's client navigation swaps pages with pushState, which never reloads
// the SDK, so report each new path as a view ourselves.
function watchNavigation(): () => void {
  let path = location.pathname;
  const check = () => {
    if (location.pathname !== path) {
      path = location.pathname;
      Countly.track_pageview(path);
    }
  };
  const push = history.pushState;
  const replace = history.replaceState;
  history.pushState = function (...args) {
    push.apply(this, args);
    check();
  };
  history.replaceState = function (...args) {
    replace.apply(this, args);
    check();
  };
  addEventListener("popstate", check);
  return () => {
    history.pushState = push;
    history.replaceState = replace;
    removeEventListener("popstate", check);
  };
}

export default function CountlyAnalytics() {
  useEffect(() => {
    Countly.init({ app_key: APP_KEY, url: SERVER, debug: false });

    Countly.track_sessions();
    Countly.track_pageview();
    Countly.track_clicks();
    Countly.track_scrolls();
    Countly.track_links();
    Countly.track_errors();

    document.addEventListener("click", onClick, true);
    document.addEventListener("toggle", onToggle, true);
    document.addEventListener(TRACK_EVENT, onTrack);
    const unwatch = watchNavigation();
    return () => {
      document.removeEventListener("click", onClick, true);
      document.removeEventListener("toggle", onToggle, true);
      document.removeEventListener(TRACK_EVENT, onTrack);
      unwatch();
    };
  }, []);

  return null;
}
