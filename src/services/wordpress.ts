import { Project } from '@/interfaces';

const API_URL = process.env.NEXT_PUBLIC_WORDPRESS_API_URL;

// --- GraphQL Queries ---

const GET_PROJECTS_QUERY = `
  query GetProjects($first: Int, $after: String) {
    projects(first: $first, after: $after) {
      pageInfo {
        hasNextPage
        endCursor
      }
      nodes {
        id
        slug
        title
        content
        excerpt
        featuredImage {
          node {
            sourceUrl
          }
        }
        projectFields {
          vimeoId
          awards {
             sourceUrl
          }
          gallery {
             sourceUrl
          }
          credits {
            role
            name
          }
        }
      }
    }
  }
`;

const GET_PROJECT_BY_SLUG_QUERY = `
  query GetProjectBySlug($slug: String!) {
    projectBy(slug: $slug) {
      id
      slug
      title
      content
      excerpt
      featuredImage {
        node {
          sourceUrl
        }
      }
      projectFields {
        vimeoId
        awards {
           sourceUrl
        }
        gallery {
           sourceUrl
        }
        credits {
          role
          name
        }
      }
    }
  }
`;

// --- Fetch Helper ---

async function fetchAPI(query: string, { variables }: { variables?: Record<string, any> } = {}) {
    const headers = { 'Content-Type': 'application/json' };

    if (!API_URL) throw new Error('API_URL is not defined');

    const res = await fetch(API_URL, {
        method: 'POST',
        headers,
        body: JSON.stringify({ query, variables }),
        next: { revalidate: 60 }, // Revalidate every 60 seconds
    });

    const json = await res.json();
    if (json.errors) {
        console.error(json.errors);
        throw new Error('Failed to fetch API');
    }
    return json.data;
}

// --- Mock Data (Fallback) ---

const MOCK_PROJECTS: Project[] = [
    {
        id: '1',
        title: 'Neon Nights Campaign',
        slug: 'neon-nights',
        excerpt: 'Global digital campaign for a leading energy drink brand.',
        content: '<p>Lorem ipsum dolor sit amet...</p>',
        featuredImage: 'https://images.unsplash.com/photo-1555529669-e69e7aaab53e?q=80&w=2070&auto=format&fit=crop',
        awards: [
            'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e5/Cannes_Lions_International_Festival_of_Creativity_Logo.svg/1200px-Cannes_Lions_International_Festival_of_Creativity_Logo.svg.png',
            'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Clio_Awards_logo.svg/2560px-Clio_Awards_logo.svg.png'
        ],
        credits: [
            { role: 'CCO', name: 'Joffre Carmona' },
            { role: 'CEO', name: 'José Mendoza' },
            { role: 'CXO', name: 'Quinet Brugues' },
            { role: 'VP Creative', name: 'Christian Tufano\nJuan Valero' },
        ],
        gallery: [
            'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1514525253440-b393452e8d26?q=80&w=1974&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1561758033-d89a9ad46330?q=80&w=2070&auto=format&fit=crop',
        ],
        vimeoId: '76979871'
    },
    {
        id: '2',
        title: 'Luxury Fashion Week',
        slug: 'luxury-fashion',
        excerpt: 'Art direction for the Spring/Summer collection.',
        content: '<p>Ut enim ad minim veniam...</p>',
        featuredImage: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2070&auto=format&fit=crop',
        gallery: [
            'https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop'
        ]
    },
    {
        id: '3',
        title: 'Urban Sneakers Launch',
        slug: 'urban-sneakers',
        excerpt: 'Integrated social media rollout for the new urban line.',
        content: '<p>Duis aute irure dolor in reprehenderit...</p>',
        featuredImage: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?q=80&w=2070&auto=format&fit=crop',
        gallery: [
            'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?q=80&w=2025&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=2070&auto=format&fit=crop',
            'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=1974&auto=format&fit=crop'
        ]
    },
    {
        id: '4',
        title: 'Future Tech Summit',
        slug: 'future-tech',
        excerpt: 'Branding identity for the worlds largest tech conference.',
        content: '<p>Sed ut perspiciatis unde omnis...</p>',
        featuredImage: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?q=80&w=2012&auto=format&fit=crop',
    },
    {
        id: '5',
        title: 'Eco Friendly Living',
        slug: 'eco-friendly',
        excerpt: 'Sustainability campaign featuring zero-waste products.',
        content: '<p>Nemo enim ipsam voluptatem...</p>',
        featuredImage: 'https://images.unsplash.com/photo-1542601906990-24d4c16419d9?q=80&w=1974&auto=format&fit=crop',
    },
    {
        id: '6',
        title: 'Golden Hour Cosmetics',
        slug: 'golden-hour',
        excerpt: 'Product photography and billboard design for a new makeup line.',
        content: '<p>At vero eos et accusamus...</p>',
        featuredImage: 'https://images.unsplash.com/photo-1596462502278-27bfdd403348?q=80&w=2070&auto=format&fit=crop',
    },
    {
        id: '7',
        title: 'Retro Gaming Console',
        slug: 'retro-gaming',
        excerpt: 'Nostalgic marketing campaign for a limited edition console.',
        content: '<p>Et harum quidem rerum facilis...</p>',
        featuredImage: 'https://images.unsplash.com/photo-1493711662062-fa541adb3fc8?q=80&w=2070&auto=format&fit=crop',
    },
    {
        id: '8',
        title: 'Minimalist Furniture',
        slug: 'minimalist-furniture',
        excerpt: 'Catalog design for modern home aesthetics.',
        content: '<p>Temporibus autem quibusdam...</p>',
        featuredImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?q=80&w=2158&auto=format&fit=crop',
    },
    {
        id: '9',
        title: 'City Roasters Coffee',
        slug: 'city-roasters',
        excerpt: 'Package design and rebranding for local artisan coffee.',
        content: '<p>Itaque earum rerum hic tenetur...</p>',
        featuredImage: 'https://images.unsplash.com/photo-1497935586351-b67a49e012bf?q=80&w=2071&auto=format&fit=crop',
    },
    {
        id: '10',
        title: 'Mountain Adventure Gear',
        slug: 'mountain-gear',
        excerpt: 'Outdoor lifestyle photography for winter collection.',
        content: '<p>Saepe eveniet ut et voluptates...</p>',
        featuredImage: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?q=80&w=2070&auto=format&fit=crop',
    },
    {
        id: '11',
        title: 'Electric Vehicle Expo',
        slug: 'ev-expo',
        excerpt: 'Event graphics and booth design for the automotive future.',
        content: '<p>Nam libero tempore, cum soluta...</p>',
        featuredImage: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=2072&auto=format&fit=crop',
    },
    {
        id: '12',
        title: 'Abstract Art Gallery',
        slug: 'abstract-art',
        excerpt: 'Website and digital invitation for a modern art exhibition.',
        content: '<p>Omnis voluptas assumenda est...</p>',
        featuredImage: 'https://images.unsplash.com/photo-1549490349-8643362247b5?q=80&w=1974&auto=format&fit=crop',
    },
];

// --- Transformer ---

const transformProjectAPI = (node: any): Project => {
    return {
        id: node.id,
        title: node.title,
        slug: node.slug,
        content: node.content,
        excerpt: node.excerpt ? node.excerpt.replace(/<[^>]+>/g, '') : '',
        featuredImage: node.featuredImage?.node?.sourceUrl || '',
        vimeoId: node.projectFields?.vimeoId || '',
        awards: node.projectFields?.awards?.map((a: any) => a.sourceUrl) || [],
        gallery: node.projectFields?.gallery?.map((g: any) => g.sourceUrl) || [],
        credits: node.projectFields?.credits?.map((c: any) => ({
            role: c.role,
            name: c.name
        })) || []
    };
};

// --- Service Methods ---

export const getProjects = async (page = 1, perPage = 12): Promise<Project[]> => {
    if (API_URL) {
        try {
            // Calculate cursor pagination based on page/perPage if needed
            // For simplicity, we just fetch 'first: perPage' for now or handle simple pagination
            // GraphQL pagination usually needs 'after' cursor. 
            // Since our frontend sends 'page' number, mapping to cursor is tricky without state.
            // We will fetch 'first: 100' or similar for now to populate the list, 
            // or implement cursor logic if we really want true infinite scroll on backend.
            const data = await fetchAPI(GET_PROJECTS_QUERY, { variables: { first: 100 } });
            const projects = data.projects.nodes.map(transformProjectAPI);

            // Slice locally for "pagination" since we fetched a batch
            const start = (page - 1) * perPage;
            const end = start + perPage;
            return projects.slice(start, end);
        } catch (error) {
            console.error('Failed to fetch from WordPress API, falling back to mock data:', error);
            // Fallthrough to mock
        }
    }

    // fallback / mock logic
    await new Promise(resolve => setTimeout(resolve, 800));
    const start = (page - 1) * perPage;
    const end = start + perPage;
    const paginatedProjects = [];
    for (let i = start; i < end; i++) {
        const project = { ...MOCK_PROJECTS[i % MOCK_PROJECTS.length] };
        project.id = `${project.id}-${page}-${i}`;
        paginatedProjects.push(project);
    }
    return paginatedProjects;
};

export const getProjectBySlug = async (slug: string): Promise<Project | null> => {
    if (API_URL) {
        try {
            const data = await fetchAPI(GET_PROJECT_BY_SLUG_QUERY, { variables: { slug } });
            if (data.projectBy) {
                return transformProjectAPI(data.projectBy);
            }
        } catch (error) {
            console.error('Failed to fetch project from WordPress API, falling back to mock data:', error);
        }
    }

    await new Promise(resolve => setTimeout(resolve, 500));
    const project = MOCK_PROJECTS.find(p => p.slug === slug);
    return project || null;
};
