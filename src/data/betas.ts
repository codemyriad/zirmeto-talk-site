// Promote only after verifying every public mirror against the GitHub release digest.
// Keep all package links and their displayed metadata together in one revision.
export const betas = {
  android: {
    tag: "android-internal-69", version: "0.4.3-beta.9", publishedAt: "2026-12-16", size: 106424507,
    label: "Download beta APK", file: "cassini-android-0.4.3-beta.9-arm64-v8a.apk",
    note: "Installs as Cassini talk on 64-bit ARM devices.",
  },
  mac: {
    tag: "v0.1.4-beta.30", version: "0.1.4-beta.30", publishedAt: "2026-12-18", size: 109749071,
    label: "Download Mac beta", file: "Zirmeto-0.1.4-test.30.dmg",
  },
  linux: {
    tag: "v0.4.5-beta.10", version: "0.4.5-beta.10", publishedAt: "2026-12-18", size: 36817298,
    label: "Download Ubuntu 26.04 beta", file: "zirmeto_0.4.5.beta.10.ubuntu26.04_amd64.deb",
    links: [
      ["Debian testing (.deb)", "zirmeto_0.4.5.beta.10.debian-testing_amd64.deb"],
      ["Fedora 44 (.rpm)", "zirmeto-0.4.5.beta.10-1.fc44.x86_64.rpm"],
      ["openSUSE Tumbleweed (.rpm)", "zirmeto-0.4.5.beta.10-1.opensuse_tumbleweed.x86_64.rpm"],
      ["Arch", "zirmeto-0.4.5beta10-1-x86_64.pkg.tar.zst"],
    ],
  },
};
