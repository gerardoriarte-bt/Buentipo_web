export interface Project {
    id: string;
    title: string;
    slug: string;
    excerpt: string;
    content: string;
    featuredImage?: string; // URL
    awards?: string[];
    credits?: {
        role: string;
        name: string;
    }[];
    gallery?: string[];
    vimeoId?: string;
}
