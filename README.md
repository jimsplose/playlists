# Fool’s Spring Playlist

A Next.js microsite with front and back cover art, a twelve-track list, an Apple Music player, and the original import guide.

## Run locally

Use Node.js 22.13 or later and pnpm.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm test` for the test suite or `pnpm build` for the production build.

The default page uses the Apple Music embed. To test the original-style local player with audio you can use, provide files matching the paths in `lib/playlist.ts` and run the app with `LOCAL_PLAYLIST_AUDIO=1`. Git ignores the local audio directory. The playlist ZIP is excluded.

## Recovery

The artwork, fonts, guide, track metadata, and recoverable source were verified against Vercel production deployment `dpl_jdnXFZ6grcjXSePAYdfWSwmLWhkh`. The deployment file connector truncated the larger source files. The layout, playlist component, and image viewer were reconstructed from the deployed page and its JavaScript. The stylesheet was restored from the deployed CSS and adapted for the default tracklist. The pnpm lockfile was regenerated from the recovered manifest.

The earlier recovery commit records the [original inventory of missing files](https://github.com/jimsplose/playlists/blob/5a5c20e4c007144a2bc56b8f9c739862c7cfe78d/README.md). Unused UI templates and tests missing from that snapshot were outside the runtime build path.
