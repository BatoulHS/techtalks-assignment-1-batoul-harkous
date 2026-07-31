export interface Developer {
  username: string;
  name: string;
  role: string;
  location: string;
  bio: string;
}

export const developers: Developer[] = [
  {
    username: "sukaina",
    name: "Sukaina Al Hajj",
    role: "Frontend Developer",
    location: "London",
    bio: "I build polished user interfaces and love turning ideas into elegant web experiences.",
  },
  {
    username: "batoul",
    name: "Batoul Harkous",
    role: "Backend Developer",
    location: "Toronto",
    bio: "I enjoy crafting reliable APIs and scalable systems for modern applications.",
  },
  {
    username: "fatima",
    name: "Fatima Hammoud",
    role: "UI/UX Designer",
    location: "Dubai",
    bio: "I focus on creating intuitive products with thoughtful, human-centered design.",
  },
];

export function getDeveloperByUsername(username: string): Developer | undefined {
  return developers.find((developer) => developer.username === username);
}
