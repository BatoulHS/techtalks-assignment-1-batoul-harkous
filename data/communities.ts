export interface Community {
  slug: string;
  name: string;
  description: string;
  memberCount: number;
  postCount: number;
}

export const communities: Community[] = [
  {
    slug: "web-development",
    name: "Web Development",
    description:
      "A community for developers building websites, APIs, and web apps.",
    memberCount: 1204,
    postCount: 38,
  },
  {
    slug: "mobile-development",
    name: "Mobile Development",
    description:
      "Discuss iOS, Android, and cross-platform app development.",
    memberCount: 892,
    postCount: 21,
  },
  {
    slug: "ui-ux",
    name: "UI/UX",
    description:
      "Share design work, get feedback, and talk about user experience.",
    memberCount: 645,
    postCount: 17,
  },
  {
    slug: "data-science",
    name: "Data Science",
    description:
      "Discuss machine learning, analytics, and data engineering.",
    memberCount: 743,
    postCount: 26,
  },
  {
    slug: "cybersecurity",
    name: "Cybersecurity",
    description:
      "Share security best practices, threat insights, and defensive strategies.",
    memberCount: 531,
    postCount: 14,
  },
  {
    slug: "devops",
    name: "DevOps",
    description:
      "Discuss deployment pipelines, automation, monitoring, and cloud operations.",
    memberCount: 678,
    postCount: 19,
  },
  {
    slug: "ai",
    name: "Artificial Intelligence",
    description:
      "Share AI research, models, and practical applications in software development.",
    memberCount: 512,
    postCount: 22,
  },
];

export function getCommunityBySlug(slug: string): Community | undefined {
  return communities.find((community) => community.slug === slug);
}
