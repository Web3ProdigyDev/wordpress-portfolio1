// lib/wordpress.ts
// This is your bridge between WordPress (CMS) and Next.js (frontend)
// WPGraphQL plugin on WordPress exposes all content via GraphQL

import { GraphQLClient, gql } from 'graphql-request';

// Your WordPress site URL — change this to your actual WP install
const WP_GRAPHQL_URL = process.env.NEXT_PUBLIC_WP_GRAPHQL_URL || 'http://localhost:8888/graphql';

export const wpClient = new GraphQLClient(WP_GRAPHQL_URL);

// ─── Types ────────────────────────────────────────────────────────────────────

export type Post = {
  id: string;
  title: string;
  slug: string;
  date: string;
  excerpt: string;
  content: string;
  featuredImage?: {
    node: { sourceUrl: string; altText: string };
  };
  categories: {
    nodes: { name: string; slug: string }[];
  };
};

export type Project = {
  id: string;
  title: string;
  slug: string;
  content: string;
  featuredImage?: {
    node: { sourceUrl: string; altText: string };
  };
  projectMeta: {
    githubUrl: string;
    liveUrl: string;
    techStack: string;
    isSolana: boolean;
  };
};

export type SiteSettings = {
  title: string;
  description: string;
};

// ─── Queries ──────────────────────────────────────────────────────────────────

// Fetch all blog posts (for /blog page)
export async function getAllPosts(): Promise<Post[]> {
  const query = gql`
    query GetAllPosts {
      posts(first: 20, where: { status: PUBLISH }) {
        nodes {
          id
          title
          slug
          date
          excerpt(format: RENDERED)
          featuredImage {
            node {
              sourceUrl
              altText
            }
          }
          categories {
            nodes {
              name
              slug
            }
          }
        }
      }
    }
  `;

  const data = await wpClient.request<{ posts: { nodes: Post[] } }>(query);
  return data.posts.nodes;
}

// Fetch a single post by slug (for /blog/[slug] page)
export async function getPostBySlug(slug: string): Promise<Post | null> {
  const query = gql`
    query GetPost($slug: ID!) {
      post(id: $slug, idType: SLUG) {
        id
        title
        slug
        date
        content(format: RENDERED)
        excerpt(format: RENDERED)
        featuredImage {
          node {
            sourceUrl
            altText
          }
        }
        categories {
          nodes {
            name
            slug
          }
        }
      }
    }
  `;

  const data = await wpClient.request<{ post: Post | null }>(query, { slug });
  return data.post;
}

// Fetch all projects (custom post type — you'll register this in WP)
export async function getAllProjects(): Promise<Project[]> {
  const query = gql`
    query GetAllProjects {
      projects(first: 20) {
        nodes {
          id
          title
          slug
          content(format: RENDERED)
          featuredImage {
            node {
              sourceUrl
              altText
            }
          }
          projectMeta {
            githubUrl
            liveUrl
            techStack
            isSolana
          }
        }
      }
    }
  `;

  try {
    const data = await wpClient.request<{ projects: { nodes: Project[] } }>(query);
    return data.projects.nodes;
  } catch {
    // Returns mock data if WP isn't connected yet — great for dev
    return getMockProjects();
  }
}

// ─── Mock data for dev (before WP is set up) ──────────────────────────────────

export function getMockProjects(): Project[] {
  return [
    {
      id: '1',
      title: 'Solana Token Launchpad',
      slug: 'solana-token-launchpad',
      content: '<p>A decentralized token launchpad built on Solana using Anchor framework. Supports SPL token creation, liquidity pool setup, and vesting schedules.</p>',
      projectMeta: {
        githubUrl: 'https://github.com/yourusername/token-launchpad',
        liveUrl: 'https://launchpad.example.com',
        techStack: 'Rust, Anchor, Next.js, TypeScript',
        isSolana: true,
      },
    },
    {
      id: '2',
      title: 'NFT Marketplace',
      slug: 'nft-marketplace',
      content: '<p>Full-stack NFT marketplace with bidding, royalties, and Metaplex integration. Built with Next.js and Solana Web3.js.</p>',
      projectMeta: {
        githubUrl: 'https://github.com/yourusername/nft-marketplace',
        liveUrl: 'https://nft.example.com',
        techStack: 'Solana, Metaplex, Next.js, Tailwind',
        isSolana: true,
      },
    },
    {
      id: '3',
      title: 'REST API Boilerplate',
      slug: 'rest-api-boilerplate',
      content: '<p>Production-ready Node.js API with auth, rate limiting, and Docker support.</p>',
      projectMeta: {
        githubUrl: 'https://github.com/yourusername/api-boilerplate',
        liveUrl: '',
        techStack: 'Node.js, Express, PostgreSQL, Docker',
        isSolana: false,
      },
    },
  ];
}

export function getMockPosts(): Omit<Post, 'content'>[] {
  return [
    {
      id: '1',
      title: 'How I Built a Token Launchpad on Solana',
      slug: 'solana-token-launchpad-deep-dive',
      date: '2024-03-15',
      excerpt: 'A deep dive into Anchor programs, PDAs, and how to handle SPL token creation on-chain...',
      categories: { nodes: [{ name: 'Solana', slug: 'solana' }] },
    },
    {
      id: '2',
      title: 'Headless WordPress with Next.js: Why It\'s Worth It',
      slug: 'headless-wordpress-nextjs',
      date: '2024-02-20',
      excerpt: 'I resisted WordPress for years as a dev. Here\'s why I changed my mind when I discovered headless...',
      categories: { nodes: [{ name: 'Web Dev', slug: 'web-dev' }] },
    },
  ];
}
