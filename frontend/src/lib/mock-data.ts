export const topArtists = [
  { id: "1", name: "The Weeknd", listeners: "98M", img: "https://picsum.photos/seed/weeknd/300" },
  { id: "2", name: "Tame Impala", listeners: "42M", img: "https://picsum.photos/seed/tame/300" },
  { id: "3", name: "Billie Eilish", listeners: "78M", img: "https://picsum.photos/seed/billie/300" },
  { id: "4", name: "Arctic Monkeys", listeners: "56M", img: "https://picsum.photos/seed/arctic/300" },
  { id: "5", name: "Frank Ocean", listeners: "31M", img: "https://picsum.photos/seed/frank/300" },
  { id: "6", name: "Daft Punk", listeners: "29M", img: "https://picsum.photos/seed/daft/300" },
  { id: "7", name: "Kendrick Lamar", listeners: "65M", img: "https://picsum.photos/seed/kendrick/300" },
  { id: "8", name: "Phoebe Bridgers", listeners: "18M", img: "https://picsum.photos/seed/phoebe/300" },
];

export const topTracks = [
  { id: "t1", title: "Blinding Lights", artist: "The Weeknd", plays: 412, img: "https://picsum.photos/seed/bl/200" },
  { id: "t2", title: "The Less I Know The Better", artist: "Tame Impala", plays: 388, img: "https://picsum.photos/seed/less/200" },
  { id: "t3", title: "Happier Than Ever", artist: "Billie Eilish", plays: 341, img: "https://picsum.photos/seed/happier/200" },
  { id: "t4", title: "Do I Wanna Know?", artist: "Arctic Monkeys", plays: 312, img: "https://picsum.photos/seed/diwk/200" },
  { id: "t5", title: "Pink + White", artist: "Frank Ocean", plays: 290, img: "https://picsum.photos/seed/pink/200" },
  { id: "t6", title: "Get Lucky", artist: "Daft Punk", plays: 268, img: "https://picsum.photos/seed/lucky/200" },
  { id: "t7", title: "HUMBLE.", artist: "Kendrick Lamar", plays: 251, img: "https://picsum.photos/seed/humble/200" },
  { id: "t8", title: "Motion Sickness", artist: "Phoebe Bridgers", plays: 233, img: "https://picsum.photos/seed/motion/200" },
];

export const playlists = [
  { id: "p1", title: "Daily Mix 1", desc: "The Weeknd, Dua Lipa, and more", img: "https://picsum.photos/seed/dm1/300" },
  { id: "p2", title: "Discover Weekly", desc: "Your weekly mixtape of fresh music", img: "https://picsum.photos/seed/dw/300" },
  { id: "p3", title: "Release Radar", desc: "Catch all the latest music", img: "https://picsum.photos/seed/rr/300" },
  { id: "p4", title: "Chill Vibes", desc: "Kick back to the best new and recent chill hits", img: "https://picsum.photos/seed/chill/300" },
  { id: "p5", title: "Indie Mix", desc: "Indie favorites you've been loving", img: "https://picsum.photos/seed/indie/300" },
  { id: "p6", title: "Throwback Jams", desc: "All the throwback hits", img: "https://picsum.photos/seed/throw/300" },
];

export const listeningByDay = [
  { day: "Mon", minutes: 124 },
  { day: "Tue", minutes: 86 },
  { day: "Wed", minutes: 152 },
  { day: "Thu", minutes: 98 },
  { day: "Fri", minutes: 187 },
  { day: "Sat", minutes: 224 },
  { day: "Sun", minutes: 168 },
];

export const moodLyrics: Record<string, { title: string; artist: string; lyric: string }[]> = {
  default: [
    { title: "Sunflower", artist: "Post Malone, Swae Lee", lyric: "Then you're left in the dust, unless I stuck by ya" },
    { title: "Electric Feel", artist: "MGMT", lyric: "All along the western shore" },
    { title: "Redbone", artist: "Childish Gambino", lyric: "But stay woke, n***as creepin'" },
    { title: "Dreams", artist: "Fleetwood Mac", lyric: "Thunder only happens when it's raining" },
    { title: "Heat Waves", artist: "Glass Animals", lyric: "Sometimes all I think about is you" },
    { title: "Vampire", artist: "Olivia Rodrigo", lyric: "Bloodsucker, fame fucker" },
    { title: "As It Was", artist: "Harry Styles", lyric: "In this world, it's just us" },
    { title: "Flowers", artist: "Miley Cyrus", lyric: "I can buy myself flowers" },
    { title: "Kill Bill", artist: "SZA", lyric: "I might kill my ex, not the best idea" },
    { title: "Anti-Hero", artist: "Taylor Swift", lyric: "It's me, hi, I'm the problem, it's me" },
  ],
};