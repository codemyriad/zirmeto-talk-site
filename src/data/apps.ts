import type { Glyph } from "./glyphs";

export interface App {
  /** Anchor on /download, linked from Home's platform tiles. */
  id: "ios" | "android" | "mac" | "linux";
  name: string;
  glyph: Glyph;
  glyphSize: number;
  requirement: string;
  blurb: string;
  /** Half width; two apps per row. */
  width: "half" | "third";
  /** Facts in this card are not confirmed yet. */
  placeholder?: boolean;
  source: string;
  /** Home's platform tile caption. */
  tileCaption: string;
}

export const apps: App[] = [
  {
    id: "ios",
    name: "iPhone and iPad",
    glyph: "apple",
    glyphSize: 22,
    requirement: "iOS 26 or iPadOS 26 or later",
    blurb: "Pause and finish from the Lock Screen, read beside your library in split view on iPad, and keep recording with the screen off.",
    width: "half",
    source: "https://github.com/codemyriad/zirmeto-ios",
    tileCaption: "App Store",
  },
  {
    id: "android",
    name: "Android",
    glyph: "android",
    glyphSize: 22,
    requirement: "Android 8.0 or later · 64-bit ARM",
    blurb: "Read a live draft while it transcribes, with the speakers shown as they appear. Stop at any point and pick up from the last checkpoint.",
    width: "half",
    source: "https://github.com/codemyriad/zirmeto-android",
    tileCaption: "Google Play or APK",
  },
  {
    id: "mac",
    name: "Mac",
    glyph: "apple",
    glyphSize: 22,
    requirement: "macOS 15 or later · Apple silicon and Intel",
    blurb: "A timer in the menu bar while you record, and Quick Look for any .opus file in Finder.",
    width: "half",
    source: "https://github.com/codemyriad/zirmeto-mac",
    tileCaption: "Download",
  },
  {
    id: "linux",
    name: "Linux",
    glyph: "linux",
    glyphSize: 22,
    requirement: "GNOME · 64-bit Intel and AMD",
    blurb: "Native packages for Ubuntu, Debian, Fedora, openSUSE and Arch. Requires GTK 4.18 and libadwaita 1.8.",
    width: "half",
    source: "https://github.com/codemyriad/zirmeto-gnome",
    tileCaption: ".deb, .rpm, Arch",
  },
];
