import { MetadataRoute } from 'next';
import { getSortedPostsData } from '@/lib/blog-utils';
import comparisons from '@/data/comparisons.json';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = 'https://answerscore.io';

    // Static routes
    const staticRoutes = [
        '',
        '/blog',
        '/analyzer',
        '/leaderboard',
        '/hallucinations',
        '/boost-visibility',
        '/tools',
        '/tools/traffic-estimator',
        '/tools/rewriter',
        '/tools/schema-generator',
        '/about',
        '/privacy',
        '/terms',
        '/signup',
        '/glossary',
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date(),
        changeFrequency: 'daily' as const,
        priority: route === '' ? 1.0 : route.startsWith('/tools') ? 0.9 : 0.8,
    }));

    // Blog posts
    const posts = getSortedPostsData();
    const blogRoutes = posts.map((post) => ({
        url: `${baseUrl}/blog/${post.slug}`,
        lastModified: new Date(post.date),
        changeFrequency: 'weekly' as const,
        priority: 0.7,
    }));

    // Comparison pages
    const comparisonRoutes = Object.keys(comparisons).map((slug) => ({
        url: `${baseUrl}/compare/${slug}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.6,
    }));

    return [...staticRoutes, ...blogRoutes, ...comparisonRoutes];
}
