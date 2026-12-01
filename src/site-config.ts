interface Entry {
  name: string;
  note?: string;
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
  "links": {
    "github": "https://github.com/OverloadedOrama",
    "linkedin": "https://www.linkedin.com/in/overloadedorama/",
    "discord": "https://discord.com/users/129676715961090048",
    "email": "manoschool@yahoo.gr"
  },
  interests: [
    {
      title: "Hobbies & interests",
      id: "interests",
      items: [
        { name: "Programming & game development" },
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
