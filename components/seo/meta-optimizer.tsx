import React from 'react';
import Head from 'next/head';

interface MetaOptimizerProps {
    title: string;
    description: string;
    image?: string;
    url?: string;
    type?: 'website' | 'article' | 'profile';
    twitterHandle?: string;
    keywords?: string[];
    noIndex?: boolean;
}

/**
 * MetaOptimizer - A component to dynamically generate SEO and social meta tags
 * that are optimized for both human search and AI engine indexing.
 */
export function MetaOptimizer({
    title,
    description,
    image = 'https://answerscore.io/og-image.jpg',
    url = 'https://answerscore.io',
    type = 'website',
    twitterHandle = '@AnswerScore',
    keywords = ['AI citation', 'GEO optimization', 'ChatGPT SEO', 'LLM visibility'],
    noIndex = false
}: MetaOptimizerProps) {
    const fullTitle = `${title} | AnswerScore.io`;

    return (
        <Head>
            {/* Standard Meta Tags */}
            <title>{fullTitle}</title>
            <meta name="description" content={description} />
            <meta name="keywords" content={keywords.join(', ')} />
            {noIndex && <meta name="robots" content="noindex, nofollow" />}

            {/* Open Graph / Facebook */}
            <meta property="og:type" content={type} />
            <meta property="og:url" content={url} />
            <meta property="og:title" content={title} />
            <meta property="og:description" content={description} />
            <meta property="og:image" content={image} />
            <meta property="og:site_name" content="AnswerScore.io" />

            {/* Twitter */}
            <meta name="twitter:card" content="summary_large_image" />
            <meta name="twitter:url" content={url} />
            <meta name="twitter:title" content={title} />
            <meta name="twitter:description" content={description} />
            <meta name="twitter:image" content={image} />
            <meta name="twitter:site" content={twitterHandle} />
            <meta name="twitter:creator" content={twitterHandle} />

            {/* Geo/AI Specific Meta Tags */}
            <meta name="citation_language" content="en" />
            <meta name="citation_title" content={title} />
            <meta name="citation_author" content="AnswerScore Research" />

            {/* Machine Readability */}
            <link rel="alternate" type="application/json+oembed" href={`${url}/api/oembed`} title={title} />
        </Head>
    );
}
