import React from 'react';

interface ProductSchemaProps {
    name: string;
    description: string;
    category?: string;
    offers?: {
        price: string;
        priceCurrency: string;
    };
    aggregateRating?: {
        ratingValue: number;
        reviewCount: number;
    };
}

export function ProductSchema({ name, description, category, offers, aggregateRating }: ProductSchemaProps) {
    const schema = {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": name,
        "description": description,
        "applicationCategory": category || "BusinessApplication",
        "operatingSystem": "Web",
        ...(offers && {
            "offers": {
                "@type": "Offer",
                "price": offers.price,
                "priceCurrency": offers.priceCurrency
            }
        }),
        ...(aggregateRating && {
            "aggregateRating": {
                "@type": "AggregateRating",
                "ratingValue": aggregateRating.ratingValue,
                "reviewCount": aggregateRating.reviewCount
            }
        })
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}

interface FAQItem {
    question: string;
    answer: string;
}

interface FAQSchemaProps {
    faqs: FAQItem[];
}

export function FAQSchema({ faqs }: FAQSchemaProps) {
    const schema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": faqs.map(faq => ({
            "@type": "Question",
            "name": faq.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": faq.answer
            }
        }))
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}

interface BreadcrumbItem {
    name: string;
    url: string;
}

interface BreadcrumbSchemaProps {
    items: BreadcrumbItem[];
}

export function BreadcrumbSchema({ items }: BreadcrumbSchemaProps) {
    const schema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": items.map((item, index) => ({
            "@type": "ListItem",
            "position": index + 1,
            "name": item.name,
            "item": item.url
        }))
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}

interface ReviewSchemaProps {
    itemName: string;
    rating: number;
    reviewCount: number;
    bestRating?: number;
    worstRating?: number;
}

export function ReviewSchema({ itemName, rating, reviewCount, bestRating = 5, worstRating = 1 }: ReviewSchemaProps) {
    const schema = {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": itemName,
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": rating,
            "reviewCount": reviewCount,
            "bestRating": bestRating,
            "worstRating": worstRating
        }
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}

interface HowToStep {
    name: string;
    text: string;
    url?: string;
}

interface HowToSchemaProps {
    name: string;
    description: string;
    steps: HowToStep[];
    totalTime?: string;
}

export function HowToSchema({ name, description, steps, totalTime }: HowToSchemaProps) {
    const schema = {
        "@context": "https://schema.org",
        "@type": "HowTo",
        "name": name,
        "description": description,
        ...(totalTime && { "totalTime": totalTime }),
        "step": steps.map((step, index) => ({
            "@type": "HowToStep",
            "position": index + 1,
            "name": step.name,
            "text": step.text,
            ...(step.url && { "url": step.url })
        }))
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
    );
}
