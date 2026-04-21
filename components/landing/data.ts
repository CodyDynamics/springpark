export const navLinks = ["About Us", "Leagues", "Our Team", "Facilities"];

export const memberAvatars = [
  "/assets/IMG_7.webp",
  "/assets/IMG_8.webp",
  "/assets/IMG_9.webp",
  "/assets/IMG_10.webp",
];

export const features = [
  {
    icon: "/assets/IMG_14.svg",
    title: "Championship Courts",
    description:
      "12 outdoor lighted courts with premium surfacing for year-round play.",
  },
  {
    icon: "/assets/IMG_15.svg",
    title: "Resort-Style Pool",
    description:
      "Olympic-sized swimming pool with dedicated lap lanes and a family leisure area.",
  },
  {
    icon: "/assets/IMG_16.svg",
    title: "Pro Shop",
    description:
      "Fully stocked with the latest gear, racquets, and professional stringing services.",
  },
  {
    icon: "/assets/IMG_17.svg",
    title: "Sand Volleyball",
    description:
      "Professionally maintained sand courts for casual play and summer tournaments.",
  },
];

export const leagues = [
  {
    icon: "/assets/IMG_18.svg",
    title: "Men's Singles League",
    rating: "3.0 - 5.0 Rating",
    schedule: "Tuesday Evenings",
    format: "8-Week Season",
    registration: "Open Now",
  },
  {
    icon: "/assets/IMG_19.svg",
    title: "Women's Doubles",
    rating: "All Skill Levels",
    schedule: "Thursday Mornings",
    format: "8-Week Season",
    registration: "Open Now",
  },
  {
    icon: "/assets/IMG_20.svg",
    title: "Mixed Social Round Robin",
    rating: "Casual Play",
    schedule: "Friday Nights",
    format: "8-Week Season",
    registration: "Open Now",
  },
];

/** Default initials avatars until real headshots are available. */
function defaultProAvatarUrl(name: string) {
  const q = new URLSearchParams({
    name,
    size: "512",
    background: "2E64D1",
    color: "ffffff",
    bold: "true",
  });
  return `https://ui-avatars.com/api/?${q.toString()}`;
}

export const pros = [
  {
    image: defaultProAvatarUrl("Steve Nolen"),
    name: "Steve Nolen",
    role: "Director of Tennis",
  },
  {
    image: defaultProAvatarUrl("Peter Hancy"),
    name: "Peter Hancy",
    role: "Head Tennis Professional",
  },
  {
    image: defaultProAvatarUrl("Craig Weymer"),
    name: "Craig Weymer",
    role: "Staff Professional",
  },
  {
    image: defaultProAvatarUrl("Sheila Brodus"),
    name: "Sheila Brodus",
    role: "Staff Professional",
  },
];

export const footerColumns = [
  {
    title: "Club",
    links: ["About Us", "Membership Info", "Facility Rules", "Careers"],
  },
  {
    title: "Programs",
    links: ["Adult Leagues", "Junior Academy", "Private Lessons", "Summer Camps"],
  },
];
