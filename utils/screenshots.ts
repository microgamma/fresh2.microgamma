import { generatePublicUrl, listAllObjects } from "./releases.ts";

// CI in the microgamma repo screenshots every release and overwrites fixed
// keys under PREFIX: <view>.webp (a still, used as the poster) and <view>.webm
// (a short scrolling loop). The site never hardcodes a version: it lists the
// prefix and cache-busts each file with its LastModified, so a new release
// shows up as soon as the job has uploaded it.
const PREFIX = "screenshots/latest/";
const bucket = "release-microgamma-io";

// For previewing a set locally before CI uploads one: drop the files in
// static/screenshots/preview/ (gitignored). Used only when S3 has nothing.
const LOCAL_DIR = "static/screenshots/preview/";
const LOCAL_URL = "/screenshots/preview/";

// file name (e.g. "album.webm") → public URL
async function listS3(): Promise<Map<string, string>> {
  try {
    const objects: { Key: string; LastModified: Date }[] = await listAllObjects(
      bucket,
      PREFIX,
    );
    return new Map(
      objects.map((o) => [
        o.Key.slice(PREFIX.length),
        `${generatePublicUrl(bucket, o.Key)}?v=${
          new Date(o.LastModified).getTime()
        }`,
      ]),
    );
  } catch {
    return new Map();
  }
}

async function listLocal(): Promise<Map<string, string>> {
  const files = new Map<string, string>();
  try {
    for await (const e of Deno.readDir(LOCAL_DIR)) {
      if (e.isFile) files.set(e.name, LOCAL_URL + e.name);
    }
  } catch {
    // no preview set
  }
  return files;
}

export interface Media {
  poster: string;
  video?: string;
}

export interface View {
  name: string;
  title: string;
  body: string;
  alt: string;
  desktop?: Media;
  phone?: Media;
}

// Display order and copy. Each view has a desktop shot (<name>) and a phone
// shot (<name>-phone); a view with neither uploaded is skipped, so the page
// still renders before the first upload, or after a view is dropped.
const VIEWS: Omit<View, "desktop" | "phone">[] = [
  {
    name: "library",
    title: "Your whole collection",
    body:
      "Point Microgamma at your music folder and it builds the library. Browse and search it on the machine itself, or from any device you connect.",
    alt: "Microgamma's library",
  },
  {
    name: "album",
    title: "Albums, the way you bought them",
    body:
      "Every album page shows the cover, the exact release you own, and more records like it, from your shelf and beyond.",
    alt: "Microgamma's album page",
  },
  {
    name: "queue-station",
    title: "Stations from music you own",
    body:
      "Start a station from any song and the queue keeps going with what's in your library, steered by a theme if you give it one. Similar songs sit right beside it.",
    alt: "Microgamma's queue with a station running",
  },
];

function media(files: Map<string, string>, name: string): Media | undefined {
  const poster = files.get(`${name}.webp`);
  return poster ? { poster, video: files.get(`${name}.webm`) } : undefined;
}

export async function getScreenshots(): Promise<View[]> {
  let files = await listS3();
  if (files.size === 0) files = await listLocal();
  return VIEWS.flatMap((v) => {
    const desktop = media(files, v.name);
    const phone = media(files, `${v.name}-phone`);
    return desktop || phone ? [{ ...v, desktop, phone }] : [];
  });
}
