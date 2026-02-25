export interface FeaturedImage {
    sourceUrl: string;
    altText: string;
}

export interface Author {
    name: string;
    slug?: string;
    description?: string;
    avatar: {
        url: string;
    };
}

export interface Category {
    name: string;
    slug: string;
    count?: number | null;
    description?: string;
}

export interface Tag {
    name: string;
    slug: string;
}

export interface Post {
    id: string;
    title: string;
    slug: string;
    date: string;
    modified: string;
    excerpt: string;
    content: string;
    featuredImage: {
        node: FeaturedImage;
    } | null;
    author: {
        node: Author;
    };
    categories: {
        nodes: Category[];
    };
    tags: {
        nodes: Tag[];
    };
    seo?: {
        title?: string;
        metaDesc?: string;
        opengraphImage?: {
            sourceUrl: string;
        };
    };
}

export interface PageInfo {
    hasNextPage: boolean;
    hasPreviousPage: boolean;
    endCursor: string;
    startCursor: string;
}

export interface PostsResponse {
    posts: {
        nodes: Post[];
        pageInfo: PageInfo;
    };
}

export interface PostResponse {
    post: Post;
}

export interface CategoriesResponse {
    categories: {
        nodes: Category[];
    };
}

export interface SearchPost {
    title: string;
    slug: string;
    excerpt: string;
    date: string;
    categories: string[];
}
