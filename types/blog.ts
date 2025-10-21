export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar: string;
  };
  publishedAt: string;
  readingTime: number;
  tags: string[];
  image?: string;
}

export interface BlogMetadata {
  title: string;
  description: string;
  author: string;
  socialLinks: {
    github?: string;
    twitter?: string;
    linkedin?: string;
  };
}