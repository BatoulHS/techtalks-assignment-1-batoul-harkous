export interface Post {
  id: string;
  username: string;
  title: string;
  content: string;
}

export const posts: Post[] = [
  {
    id: "1",
    username: "sukaina",
    title: "Why I switched to Server Components",
    content:
      "Server Components cut down the JavaScript sent to the browser and made my pages load noticeably faster.",
  },
  {
    id: "2",
    username: "batoul",
    title: "Designing scalable APIs",
    content:
      "A few patterns I rely on when building APIs that need to handle growth without a rewrite.",
  },
  {
    id: "3",
    username: "fatima",
    title: "5 UI patterns every designer should know",
    content:
      "These patterns show up again and again in well-designed products, and they're worth having in your toolkit.",
  },
  {
    id: "4",
    username: "batoul",
    title: "Optimizing PostgreSQL queries for high traffic",
    content:
      "A quick guide on indexing strategies, connection pooling, and avoiding N+1 queries in modern backend systems.",
  },
];

export function getPostById(id: string): Post | undefined {
  return posts.find((post) => post.id === id);
}

export function getPostsByUsername(username: string): Post[] {
  return posts.filter((post) => post.username === username);
}
