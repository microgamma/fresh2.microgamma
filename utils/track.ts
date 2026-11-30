// Custom analytics events. Anything can call track(); the CountlyAnalytics
// island, mounted only in production, forwards each event to Countly. In dev
// nothing listens, so events go nowhere.
//
// Server-rendered markup needs no JS of its own: put data-track="<event>" on
// a link, or on a <details> to report it being opened, and every
// data-track-<key>="<value>" becomes segmentation. The island picks it up.

export const TRACK_EVENT = "mg:track";

export type Segmentation = Record<string, string | number | boolean>;

export interface TrackDetail {
  key: string;
  segmentation: Segmentation;
}

export function track(key: string, segmentation: Segmentation = {}) {
  document.dispatchEvent(
    new CustomEvent<TrackDetail>(TRACK_EVENT, {
      detail: { key, segmentation },
    }),
  );
}
