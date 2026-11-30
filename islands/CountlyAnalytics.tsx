import { useEffect } from "preact/hooks";
import Countly from "countly-sdk-web";

// "Microgamma Website" on the staging server. Both values ship to every
// visitor's browser, so they are config, not secrets.
const APP_KEY = "ddc4e7c49e2b827b3fece036a01351700fde3e39";
const SERVER = "https://staging.count.ly";

export default function CountlyAnalytics() {
  useEffect(() => {
    Countly.init({ app_key: APP_KEY, url: SERVER, debug: false });

    Countly.track_sessions();
    Countly.track_clicks();
    Countly.track_links();
    Countly.track_pageview();
  }, []);

  return null;
}
