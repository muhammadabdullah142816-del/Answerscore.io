import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
    return {
        rules: [
            {
                userAgent: '*',
                allow: '/',
                disallow: ['/api/', '/admin/', '/_next/'],
            },
            // Explicitly allow all major AI crawlers
            {
                userAgent: [
                    'GPTBot',           // OpenAI ChatGPT
                    'ChatGPT-User',     // ChatGPT Search
                    'Google-Extended',  // Google Bard/Gemini
                    'GoogleOther',      // Google AI experiments
                    'PerplexityBot',    // Perplexity AI
                    'anthropic-ai',     // Claude
                    'ClaudeBot',        // Claude crawler
                    'Claude-Web',       // Claude web search
                    'Applebot-Extended',// Apple Intelligence
                    'Bytespider',       // TikTok/ByteDance
                    'YouBot',           // You.com
                    'cohere-ai',        // Cohere
                ],
                allow: '/',
                crawlDelay: 1,
            },
            // Block CommonCrawl (used for training, not search)
            {
                userAgent: 'CCBot',
                disallow: '/',
            },
        ],
        sitemap: 'https://answerscore.io/sitemap.xml',
    };
}

