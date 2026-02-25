import type { Post, PostsResponse, PostResponse, CategoriesResponse, Category } from './types';

const GRAPHQL_URL = import.meta.env.WORDPRESS_GRAPHQL_URL || 'https://blog.ratex.co/graphql';

// ── Generic Fetch ─────────────────────────────────────────────
async function fetchGraphQL<T>(query: string, variables: Record<string, unknown> = {}): Promise<T> {
  const response = await fetch(GRAPHQL_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });

  if (!response.ok) {
    throw new Error(`GraphQL request failed: ${response.status} ${response.statusText}`);
  }

  const json = await response.json();

  if (json.errors) {
    console.error('GraphQL errors:', JSON.stringify(json.errors, null, 2));
    throw new Error(`GraphQL errors: ${json.errors.map((e: { message: string }) => e.message).join(', ')}`);
  }

  return json.data as T;
}

// ── Post Fragments ────────────────────────────────────────────
const POST_CARD_FIELDS = `
  id
  title
  slug
  date
  excerpt
  featuredImage {
    node {
      sourceUrl
      altText
    }
  }
  author {
    node {
      name
      avatar {
        url
      }
    }
  }
  categories {
    nodes {
      name
      slug
    }
  }
`;

const POST_FULL_FIELDS = `
  id
  title
  slug
  date
  modified
  excerpt
  content
  featuredImage {
    node {
      sourceUrl
      altText
    }
  }
  author {
    node {
      name
      description
      avatar {
        url
      }
    }
  }
  categories {
    nodes {
      name
      slug
    }
  }
  tags {
    nodes {
      name
      slug
    }
  }
`;

// ── All Posts (with pagination) ───────────────────────────────
export async function getAllPosts(first: number = 100, after?: string): Promise<PostsResponse> {
  const query = `
    query GetAllPosts($first: Int!, $after: String) {
      posts(first: $first, after: $after, where: { status: PUBLISH }) {
        nodes {
          ${POST_CARD_FIELDS}
        }
        pageInfo {
          hasNextPage
          hasPreviousPage
          endCursor
          startCursor
        }
      }
    }
  `;
  return fetchGraphQL<PostsResponse>(query, { first, after });
}

// ── Get ALL Posts for static paths (recurse through pages) ───
export async function getAllPostSlugs(): Promise<{ slug: string }[]> {
  const allSlugs: { slug: string }[] = [];
  let hasNextPage = true;
  let after: string | undefined = undefined;

  while (hasNextPage) {
    const query = `
      query GetPostSlugs($after: String) {
        posts(first: 100, after: $after, where: { status: PUBLISH }) {
          nodes {
            slug
          }
          pageInfo {
            hasNextPage
            endCursor
          }
        }
      }
    `;
    const data = await fetchGraphQL<{ posts: { nodes: { slug: string }[]; pageInfo: { hasNextPage: boolean; endCursor: string } } }>(query, { after });
    allSlugs.push(...data.posts.nodes);
    hasNextPage = data.posts.pageInfo.hasNextPage;
    after = data.posts.pageInfo.endCursor;
  }

  return allSlugs;
}

// ── Single Post by Slug ───────────────────────────────────────
export async function getPostBySlug(slug: string): Promise<Post | null> {
  const query = `
    query GetPostBySlug($slug: ID!) {
      post(id: $slug, idType: SLUG) {
        ${POST_FULL_FIELDS}
      }
    }
  `;
  const data = await fetchGraphQL<PostResponse>(query, { slug });
  return data.post ?? null;
}

// ── Posts by Category ─────────────────────────────────────────
export async function getPostsByCategory(categorySlug: string, first: number = 50): Promise<Post[]> {
  const query = `
    query GetPostsByCategory($categorySlug: String!, $first: Int!) {
      posts(first: $first, where: { categoryName: $categorySlug, status: PUBLISH }) {
        nodes {
          ${POST_CARD_FIELDS}
        }
      }
    }
  `;
  const data = await fetchGraphQL<PostsResponse>(query, { categorySlug, first });
  return data.posts.nodes;
}

// ── Categories ────────────────────────────────────────────────
export async function getCategories(): Promise<Category[]> {
  const query = `
    query GetCategories {
      categories(first: 50, where: { hideEmpty: true }) {
        nodes {
          name
          slug
          count
          description
        }
      }
    }
  `;
  const data = await fetchGraphQL<CategoriesResponse>(query);
  return data.categories.nodes;
}

// ── Related Posts (by category, excluding current) ────────────
export async function getRelatedPosts(categorySlug: string, excludeSlug: string, first: number = 3): Promise<Post[]> {
  const query = `
    query GetRelatedPosts($categorySlug: String!, $first: Int!) {
      posts(first: $first, where: { categoryName: $categorySlug, status: PUBLISH }) {
        nodes {
          ${POST_CARD_FIELDS}
        }
      }
    }
  `;
  const data = await fetchGraphQL<PostsResponse>(query, { categorySlug, first: first + 1 });
  return data.posts.nodes.filter((p) => p.slug !== excludeSlug).slice(0, first);
}

// ── Utility: Reading Time ─────────────────────────────────────
export function getReadingTime(content: string): number {
  const text = content.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
  const words = text.split(' ').length;
  return Math.max(1, Math.ceil(words / 238));
}

// ── Utility: Format Date ──────────────────────────────────────
export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// ── Utility: Strip HTML ───────────────────────────────────────
export function stripHtml(html: string): string {
  return html.replace(/<[^>]*>/g, '').trim();
}

// ── Utility: Extract headings for TOC ─────────────────────────
export interface TocItem {
  id: string;
  text: string;
  level: number;
}

export function extractHeadings(content: string): TocItem[] {
  const headingRegex = /<h([23])[^>]*(?:id="([^"]*)")?[^>]*>(.*?)<\/h[23]>/gi;
  const headings: TocItem[] = [];
  let match;

  while ((match = headingRegex.exec(content)) !== null) {
    const level = parseInt(match[1]);
    const text = match[3].replace(/<[^>]*>/g, '').trim();
    const id = match[2] || text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
    headings.push({ id, text, level });
  }

  return headings;
}

// ── Utility: Add IDs to headings in content ───────────────────
export function addHeadingIds(content: string): string {
  return content.replace(
    /<h([23])([^>]*)>(.*?)<\/h[23]>/gi,
    (match, level, attrs, text) => {
      const plainText = text.replace(/<[^>]*>/g, '').trim();
      const id = plainText.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
      if (attrs.includes('id=')) return match;
      return `<h${level} id="${id}"${attrs}>${text}</h${level}>`;
    }
  );
}
