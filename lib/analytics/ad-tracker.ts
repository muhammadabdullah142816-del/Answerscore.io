/**
 * Ad impression and click tracking utility for AnswerScore.io
 */

export interface AdEvent {
    slotId: string;
    type: string;
    timestamp: number;
    action: 'impression' | 'click';
}

/**
 * Tracks an ad impression
 */
export function trackAdImpression(slotId: string, type: string) {
    const event: AdEvent = {
        slotId,
        type,
        timestamp: Date.now(),
        action: 'impression'
    };

    console.log(`[AdTracker] Impression: ${slotId} (${type})`);

    // In production, this would send data to a backend endpoint or analytics provider
    if (typeof window !== 'undefined') {
        const history = JSON.parse(localStorage.getItem('ad_history') || '[]');
        history.push(event);
        localStorage.setItem('ad_history', JSON.stringify(history.slice(-100))); // Keep last 100 events
    }
}

/**
 * Tracks an ad click
 */
export function trackAdClick(slotId: string, type: string) {
    const event: AdEvent = {
        slotId,
        type,
        timestamp: Date.now(),
        action: 'click'
    };

    console.log(`[AdTracker] Click: ${slotId} (${type})`);

    if (typeof window !== 'undefined') {
        const history = JSON.parse(localStorage.getItem('ad_history') || '[]');
        history.push(event);
        localStorage.setItem('ad_history', JSON.stringify(history.slice(-100)));
    }
}

/**
 * Retrieves ad performance metrics
 */
export function getAdMetrics() {
    if (typeof window === 'undefined') return null;

    const history: AdEvent[] = JSON.parse(localStorage.getItem('ad_history') || '[]');

    const impressions = history.filter(e => e.action === 'impression').length;
    const clicks = history.filter(e => e.action === 'click').length;
    const ctr = impressions > 0 ? (clicks / impressions) * 100 : 0;

    return {
        impressions,
        clicks,
        ctr: ctr.toFixed(2) + '%'
    };
}
