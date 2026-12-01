interface Entry {
  name: string;
  note?: string;
  url?: string;
}

interface Section {
  title: string;
  id: string;
  items: Entry[];
}

export const SITE = {
  "site": {
    "url": ""
  },
  "author": {
    "firstName": "Emmanouil",
    "lastName": "Papadeas",
    "fullName": "Emmanouil Papadeas",
    "shortName": "Emmanouil",
    "jobTitle": "Programmer",
    "twitterHandle": "OVLDD"
  },
  "location": {
    "countryName": "Greece",
    "countryCode": "GR",
    "timezone": "Europe/Athens"
  },
  links: {
    "Itch.io": "https://overloadedorama.itch.io/",
    "GitHub": "https://github.com/OverloadedOrama",
    "Mastodon": "https://mastodon.social/@Overloaded",
    "BlueSky": "https://bsky.app/profile/overloadedorama.bsky.social",
    "LinkedIn": "https://www.linkedin.com/in/overloadedorama/",
    "Steam": "https://steamcommunity.com/id/OverloadedOrama/",
    "Discord": "https://discord.com/users/129676715961090048",
  },
  projects: [
    {name: "Pixelorama", "note": "A powerful free & open source pixel art editor", "url": "https://pixelorama.org/"},
    {name: "Dunestake", "note": "A high-risk & high-reward auto battler, with an emphasis on combat bets and strategy.", "url": "https://store.steampowered.com/app/3010900/Dunestake/"},
  ],
  skills: [
    {
      title: "Skills",
      id: "my-skills",
      items: [
        {name: "Software development"},
        {name: "Game design"},
        {name: "Project management"},
        {name: "Community management"},
        {name: "Web development"},
      ],
    },
    {
      title: "Programming languages",
      id: "programming-languages",
      items: [
        {name: "GDScript"},
        {name: "C++"},
        {name: "C#"},
        {name: "Python"},
      ],
    },
    {
      title: "Tools",
      id: "tools",
      items: [
        {name: "Godot"},
        {name: "Pixelorama"},
        {name: "Git"},
        {name: "Linux"},
        {name: "Unity"},
      ],
    },
  ],
  interests: [
    {
      title: "Hobbies & interests",
      id: "hobbies",
      items: [
        { name: "Coding" },
        { name: "Game development" },
        { name: "Open source software" },
        { name: "Gaming" },
        { name: "Dungeons and Dragons and TTRPGs in general" },
        { name: "Politics (anarchism, solarpunk & anti-capitalism)" },
        { name: "Language learning (currently Russian & German)" },
        { name: "Theatre workshops" },
        {
          name: "Reading books & watching videos on science, history, philosophy, psychology, politics",
        },
        { name: "Slowly teaching myself how to play the guitar" },
        { name: "...Very slowly trying to get into music composition" },
      ],
    },
    {
      title: "Favorite games",
      id: "games",
      items: [
        { name: "Kingdom Hearts" },
        { name: "Dark Souls" },
        { name: "Sekiro" },
        { name: "Outer Wilds" },
        { name: "Disco Elysium" },
        { name: "Undertale" },
        { name: "Deltarune" },
        { name: "Omori" },
        { name: "To The Moon" },
        { name: "Nine Sols" },
        { name: "Elden Ring" },
        { name: "Clair Obscur: Expedition 33" },
        { name: "Age of Empires II" },
        { name: "Civilization V" },
        { name: "Detroit: Become Human" },
        { name: "Horizon Zero Dawn" },
        { name: "Where Winds Meet" },
        { name: "Elite Dangerous" },
        { name: "Divinity: Original Sin" },
        { name: "Half-Life" },
        { name: "Portal" },
        { name: "The Witcher 3" },
        { name: "The Elder Scrolls V: Skyrim" },
      ],
    },
    {
      title: "Favorite bands & singers",
      id: "bands",
      items: [
        { name: "Evanescence" },
        { name: "Bring Me The Horizon" },
        { name: "Twenty One Pilots" },
        { name: "Utada Hikaru" },
        { name: "Linkin Park" },
        { name: "AURORA" },
        { name: "IC3PEAK" },
        { name: "Sleep Token" },
        { name: "билборды" },
      ],
    },
    {
      title: "Favorite series",
      id: "series",
      items: [
        { name: "Star Wars: Andor" },
        { name: "Avatar: The Last Airbender" },
        { name: "Doctor Who" },
      ],
    },
    {
      title: "Favorite movies",
      id: "movies",
      items: [
        { name: "V for Vendetta" },
        { name: "The Hunchback of Notre Dame" },
        { name: "Finding Nemo"},
      ],
    },
  ],
  "visitedCountries": [
    "Greece",
    "Bulgaria",
    "United Kingdom",
    "Germany"
  ],
};
