import temptationsCover from "../assets/temptations-cover-new.jpg";
import mournCover from "../assets/mourn-cover.jpg";
import romsCover from "../assets/roms-cover.png";

const artistProfileLinks = [
  { label: "Spotify", href: "https://open.spotify.com/artist/70OkZeqSvvUWVVDaEp7mXq" },
  { label: "Apple Music", href: "https://music.apple.com/us/artist/levine/1895478668" },
  { label: "SoundCloud", href: "https://soundcloud.com/levinesmith" },
  { label: "YouTube", href: "https://www.youtube.com/@Levinesmith" },
];

const mournPlatformLinks = [
  { label: "Spotify", href: "https://open.spotify.com/track/4CeKpL7nDatODvuUmgHZFV" },
  { label: "Apple Music", href: "https://music.apple.com/us/album/mourn-single/6816171905" },
  { label: "SoundCloud", href: "https://soundcloud.com/levinesmith/mourn?si=7dbebf47c92e4b5288084687a088db14&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing" },
  { label: "YouTube", href: "https://youtu.be/_DsX5Mk0UR8?si=1hHmzZABKOjACqF4" },
];

// Release catalog: oldest to newest for the Music-page navigation.
const releases = [
  {
    title: "Temptation", subtitle: "Music",
    description: "Levine - I do not think the music world is dark. I think where people come from is what makes their music dark. Life is fun, but it has a dark side too, and I think that is what makes it relatable. We have all been through things. Hope you enjoy.",
    backgroundImage: temptationsCover, backgroundVideo: "/hero-walk.mp4", coverArt: temptationsCover,
    platformLinks: [
      { label: "Spotify", href: "https://open.spotify.com/album/3gqFDs8SUPl3xbqpUkKRS0" },
      { label: "Apple Music", href: "https://music.apple.com/us/album/temptations-single/1895888107" },
      { label: "SoundCloud", href: "https://soundcloud.com/levinesmith/levine-temptations" },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=oy8kYbYEcM4" },
    ],
  },
  {
    title: "Toxic Little Me", subtitle: "Music",
    description: "We all have that dark and light side of us, but it's okay to balance both. Join me.",
    backgroundImage: "/toxic-little-me-cover-new.jpg", backgroundVideo: "/toxic-little-me-hero.mp4",
    coverArt: "/toxic-little-me-cover-new.jpg", watermark: "ENIVEL",
    platformLinks: [
      { label: "Spotify", href: "https://open.spotify.com/album/1UQk2YZJW9fjYFVYx3udSm?si=EHmaB4CxR12h6EN58XFwJw" },
      { label: "Apple Music", href: "https://music.apple.com/us/album/toxic-little-me-single/6772158910" },
      { label: "SoundCloud", href: "https://soundcloud.com/levinesmith/toxic-little-me" },
      { label: "YouTube", href: "https://youtu.be/UFjd2Oec9ac?si=wvVncHzq063WhDoE" },
    ],
  },
  {
    title: "Almost There", subtitle: "Music",
    description: "I made this song on a personal note for anyone going through struggles with their mental health or dealing with things that feel heavy. I've been through experiences that changed me and helped me grow into a better person. One thing I've learned is that no matter what you're facing, you can get through it. Keep going. You're a lot stronger than you think.",
    backgroundImage: "/almost-there-cover-new.jpg", backgroundVideo: "/almost-there-hero.mp4",
    coverArt: "/almost-there-cover-new.jpg", watermark: "ALMOST",
    platformLinks: [
      { label: "Spotify", href: "https://open.spotify.com/album/48y9AY6oNQkpFrgRrV60T6" },
      { label: "Apple Music", href: "https://music.apple.com/us/album/almost-there-single/6779420377" },
      { label: "SoundCloud", href: "https://soundcloud.com/levinesmith/almost-there?si=7256881891ff4194886a03df8c76d719&utm_source=clipboard&utm_medium=text&utm_campaign=social_sharing" },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=NHINPnC9jq4" },
    ],
  },
  {
    title: "Broken Crown", subtitle: "Music",
    description: "We face ego all the time, but we're never higher than God. Once we feel that we're higher, that's where we lose. Hope you enjoy.",
    backgroundImage: "/broken-crown-cover-new.jpg", backgroundVideo: "/broken-crown-hero.mp4",
    coverArt: "/broken-crown-cover-new.jpg", watermark: "CROWN",
    platformLinks: [
      { label: "Spotify", href: "https://open.spotify.com/album/5PSfdrvqxBOxAlBlgKjjEg" },
      { label: "Apple Music", href: "https://music.apple.com/us/album/broken-crown-single/6789707204" },
      { label: "SoundCloud", href: "https://soundcloud.com/levinesmith/tracks" },
      { label: "YouTube", href: "https://www.youtube.com/watch?v=NcOfxJ0QrZE" },
    ],
  },
  {
    title: "Mourn", subtitle: "Music",
    description: "For anyone who’s been in a toxic relationship, it can feel contradictory. Two people can both be hurting and feel like victims, but they may express their pain differently. Sometimes you’re left watching each other mourn what the relationship became, even while you still miss each other.",
    backgroundImage: mournCover, backgroundVideo: "/mourn-hero.mp4", coverArt: mournCover, watermark: "MOURN",
    platformLinks: mournPlatformLinks,
  },
  {
    title: "R.O.M.S.", subtitle: "Music", description: "", backgroundImage: romsCover,
    backgroundVideo: "/roms-hero.mp4", coverArt: romsCover, watermark: "R.O.M.S.",
    platformLinks: [
      { label: "Spotify", href: "https://open.spotify.com/album/2RUlTkX1aUIxB8FaZcCo8v" },
      { label: "Apple Music", href: "https://music.apple.com/us/album/r-o-m-s/6827395828?i=6827395829" },
      { label: "SoundCloud", href: "https://soundcloud.com/levinesmith/r-o-m-s-ft-sinner" },
      { label: "YouTube", href: "https://youtu.be/5qSZ68pFnaM" },
    ],
  },
];

const homepageFeature = {
  title: "Mourn Music Video",
  announcement: "Mourn Music Video Out Now",
  releaseDate: "2026-11-22T19:00:00-05:00",
  backgroundImage: mournCover,
  backgroundVideo: "/mourn-music-video.mp4",
  platformLinks: mournPlatformLinks,
  primaryCta: {
    label: "Watch Mourn Music Video",
    href: "https://youtu.be/C5JJxrbQU_I",
  },
};

export const artistContent = {
  artistName: "Levine",
  labelName: "Enivel Records",
  previewNote: "Preview",
  featuredRelease: homepageFeature,
  heroReleaseLinks: artistProfileLinks,
  heroMusicLabel: "Levine's Music",
  showHeroPromo: false,
  showHeroPlatforms: false,
  showHeroCommunity: false,
  upcomingRelease: {
    title: "TETHERED",
    status: "Coming soon",
    releaseDateLabel: "Friday, January 15, 2027",
  },
  music: {
    eyebrow: "Latest Release",
    community: {
      label: "Join the Discord",
      href: "https://discord.gg/USee37HxBa",
      note: "Join the space if you want to stay close to the music, future drops, and the world around it.",
    },
    releases,
  },
  about: {
    bio: "Music for overthinkers. Real emotions, real stories. Built to feel quiet, heavy, and honest.",
  },
  engineering: {
    eyebrow: "Engineering & Mixing",
    title: "The room behind the record",
    intro: "Enivel Records is also a place to mix and engineer other artists. Sessions are built in Studio One and Logic, with Waves plugins in the chain.",
    bookingStatus: "Booking opens soon",
    inquiryLabel: "Inquire about mixing",
    services: [
      {
        name: "Mixing",
        note: "Coming soon",
        detail: "Full-record mixing for artists who want the song to sit with weight, space, and clarity.",
        coverArt: "/broken-crown-cover-new.jpg",
      },
      {
        name: "Vocal mixing",
        note: "Coming soon",
        detail: "Vocal-focused mixing that keeps the performance close, intimate, and in front of the record.",
        coverArt: "/toxic-little-me-cover-new.jpg",
      },
      {
        name: "Mastering",
        note: "Coming soon",
        detail: "Final polish so the mix translates cleanly across streaming, speakers, and headphones.",
        coverArt: mournCover,
      },
    ],
    tools: ["Studio One", "Logic", "Waves"],
  },
  visuals: {
    eyebrow: "Visuals & Creative",
    title: "The pictures around the music",
    intro: "Short films, video edits, portraits, and websites. This is the visual side of the same world.",
    camera: "Sony a6000",
    youtube: {
      label: "Watch on YouTube",
      href: "https://www.youtube.com/@Levinesmith",
    },
    areas: [
      {
        name: "Short films & video edits",
        note: "Coming soon",
        detail: "Short films and edits shot on a Sony a6000. Selected pieces will live here as they are ready to share.",
        coverArt: "/almost-there-cover-new.jpg",
      },
      {
        name: "Portrait photography",
        note: "Coming soon",
        detail: "Portrait work from the same eye as the films. A gallery will open here when the selects are ready.",
        coverArt: temptationsCover,
      },
      {
        name: "Web design",
        note: "Coming soon",
        detail: "Websites built with the same care as the records. Project notes will be posted here. No client list is published yet.",
        coverArt: romsCover,
      },
    ],
  },
  journal: {
    eyebrow: "Life & Behind the Scenes",
    title: "Notes from the days around the work",
    intro: "A quiet journal for the life around the songs, the sessions, and the camera. Entries will land here as they are written.",
    entries: [
      {
        kicker: "Journal",
        title: "First pages",
        note: "Coming soon",
        detail: "Behind-the-scenes notes, stills, and small observations from the work. Nothing is posted yet.",
        coverArt: "/toxic-little-me-cover-new.jpg",
      },
      {
        kicker: "Studio",
        title: "Session notes",
        note: "Coming soon",
        detail: "A place for the hours around mixing, filming, and finishing a record. Opening with the rest of the journal.",
        coverArt: "/broken-crown-cover-new.jpg",
      },
      {
        kicker: "Life",
        title: "Off the clock",
        note: "Coming soon",
        detail: "The personal side of the world around Enivel. Kept blank until there is something real to share.",
        coverArt: "/almost-there-cover-new.jpg",
      },
    ],
  },
  contact: {
    bookingEmail: "Levinesmith246@gmail.com",
    socialLinks: [
      { label: "Instagram", href: "https://www.instagram.com/levinenivel/" },
      { label: "TikTok", href: "https://www.tiktok.com/@saylevine" },
    ],
  },
};
