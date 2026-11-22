# ENIVEL MUSIC — Release Workflow

This repository powers `enivelmusic.com`. Preserve the existing visual system: dark aesthetic, layout, typography, spacing, animations, transitions, streaming-button style, and video presentation. Release work must be limited to song-specific content unless the user explicitly requests another change.

## Release catalog

All release-specific website data lives in `src/data/artistContent.js`.

- The `releases` array is the Music-page catalog, ordered oldest to newest.
- Add a new release at the end, preserving all earlier releases, links, and playback.
- `homepageFeature` controls the homepage independently, so a video campaign can feature an existing song without changing Music-page order.
- Do not add song-specific conditions or duplicate song data in React components.

For each new release, add one new object at the end of `releases` with:

```js
{
  title: "Official Song Title",
  subtitle: "Music",
  description: "", // Use only user-provided copy; an empty string is acceptable.
  backgroundImage: coverArt,
  coverArt,
  backgroundVideo: "/song-music.mp4", // Music-page video
  heroVideo: "/song-home.mp4", // Optional; omit when it matches backgroundVideo
  watermark: "SONG TITLE", // Optional
  releaseDate: "2026-12-31T00:00:00-05:00", // Optional; future dates show the homepage countdown
  announcement: "Official Song Title Out Now", // Optional; this is the post-release homepage text
  primaryCta: { label: "Watch Official Song Title", href: "https://..." }, // Optional homepage campaign button
  platformLinks: [
    { label: "Spotify", href: "https://..." },
    { label: "Apple Music", href: "https://..." },
    { label: "SoundCloud", href: "https://..." },
    { label: "YouTube", href: "https://..." },
  ],
}
```

Only include real, user-provided platform URLs. Never invent an asset, description, release date, or streaming URL. Do not add a placeholder streaming button for an unavailable service.

Store cover art in `src/assets/` and public MP4 files in `public/`. Use the supplied file names or clear release-specific names. For web video, prefer H.264 video, AAC audio, `yuv420p`, `playsInline` compatibility, fast-start MP4 metadata, and a practical web size (well below GitHub's 100 MB regular-file limit and the hosting plan's static-asset limit).

## When the user says “I have a new song dropping”

Ask for any missing items before editing:

1. Official title.
2. Cover art.
3. Homepage video.
4. Music-page video, if it differs from the homepage video.
5. Live Spotify, Apple Music, YouTube, SoundCloud, and any other supported-platform links.
6. Release date/time and timezone, if it is not already out.
7. Optional release description and watermark text.

After receiving the materials, add the new release object last, add its assets, and leave all earlier releases intact. Update `homepageFeature` only when the new song or campaign should replace the current homepage feature. A valid `primaryCta` appears alongside the pre-release countdown as a prominent direct link.

## Validation and deployment

Run the production build and verify the added asset paths, cover art, platform URLs, and release ordering. Check video codec/size when tooling is available. Do not redesign unrelated sections.

Never publish, deploy, or push a production-affecting commit to `main` without the user's explicit approval in the current request. After approval, use the existing GitHub-to-Vercel workflow, then verify the live domain and report the result.
