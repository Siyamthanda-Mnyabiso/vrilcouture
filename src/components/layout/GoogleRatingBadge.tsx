// src/components/layout/GoogleRatingBadge.tsx
//
// Floating card showing the shop's live Google rating. It shows nothing at all
// if the rating cannot be fetched. Google requires the words "Google Maps"
// wherever its data is shown without a map, so keep that line.
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

interface Rating {
    rating: number;
    count: number;
    url: string;
}

// Kept off pages where it could sit on top of a pay or checkout button.
const HIDDEN_ON = ['/admin', '/cart', '/checkout', '/order-success'];

// One request per visit, however often the badge is shown or hidden.
let request: Promise<Rating | null> | null = null;

function loadRating(): Promise<Rating | null> {
    request ??= fetch(`${import.meta.env.VITE_SUPABASE_URL}/functions/v1/google-rating`)
        .then((response) => (response.ok ? response.json() : null))
        .then((data) =>
            typeof data?.rating === 'number' && data.count > 0 && typeof data.url === 'string'
                ? (data as Rating)
                : null
        )
        .catch(() => null);
    return request;
}

const STAR = 'M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9z';

const Stars = ({ colour }: { colour: string }) => (
    <span className="flex w-max">
        {[0, 1, 2, 3, 4].map((i) => (
            <svg key={i} viewBox="0 0 20 20" fill={colour} className="w-3 h-3 sm:w-3.5 sm:h-3.5">
                <path d={STAR} />
            </svg>
        ))}
    </span>
);

const GoogleG = () => (
    <svg viewBox="0 0 48 48" aria-hidden="true" className="w-6 h-6 sm:w-7 sm:h-7 shrink-0">
        <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
        <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
        <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
        <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
);

export const GoogleRatingBadge = () => {
    const { pathname } = useLocation();
    const [data, setData] = useState<Rating | null>(null);
    const hidden = HIDDEN_ON.some((path) => pathname === path || pathname.startsWith(`${path}/`));

    useEffect(() => {
        if (hidden) return;
        let cancelled = false;
        loadRating().then((result) => {
            if (!cancelled) setData(result);
        });
        return () => {
            cancelled = true;
        };
    }, [hidden]);

    if (hidden || !data) return null;

    const rating = data.rating.toFixed(1);
    const reviews = `${data.count} ${data.count === 1 ? 'review' : 'reviews'}`;

    // Below the cookie notice, menus and music bar, and raised above the bar.
    return (
        <a
            href={data.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Rated ${rating} out of 5 from ${reviews} on Google Maps. Opens our reviews.`}
            className="fixed left-3 sm:left-4 z-30 flex items-center gap-2 sm:gap-3 bg-white text-[#1F1F1F] rounded-lg border border-black/10 shadow-lg px-2.5 py-1.5 sm:px-3 sm:py-2 hover:shadow-xl transition-shadow"
            style={{ bottom: 'calc(var(--player-bar-height, 0px) + 12px)' }}
        >
            <GoogleG />
            <span className="flex flex-col gap-0.5">
                <span className="flex items-center gap-1.5">
                    <span className="relative inline-block">
                        <Stars colour="#DADCE0" />
                        <span
                            className="absolute inset-y-0 left-0 overflow-hidden"
                            style={{ width: `${(data.rating / 5) * 100}%` }}
                        >
                            <Stars colour="#FBBC04" />
                        </span>
                    </span>
                    <span className="text-sm font-semibold leading-none">{rating}</span>
                </span>
                <span className="text-xs text-[#5E5E5E] whitespace-nowrap" translate="no">
                    Google Maps
                </span>
            </span>
            <span className="self-stretch w-px bg-black/10" />
            <span className="text-xs font-medium whitespace-nowrap">{reviews}</span>
        </a>
    );
};
