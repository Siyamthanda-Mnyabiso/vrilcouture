// supabase/functions/google-rating/index.ts
//
// Returns the shop's live Google rating for the badge on the website. The
// Places API key stays here, on the server. Google does not allow the rating to
// be stored, so it is fetched on request. Cost is controlled by the daily quota
// cap set on Places API (New) in Google Cloud.

const cors = {
    'Access-Control-Allow-Origin': 'https://www.vrilcouture.co.za',
    'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

const json = (body: unknown, status = 200) =>
    new Response(JSON.stringify(body), {
        status,
        headers: { ...cors, 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
    });

Deno.serve(async (req) => {
    if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });

    const key = Deno.env.get('GOOGLE_PLACES_API_KEY');
    const placeId = Deno.env.get('GOOGLE_PLACE_ID');
    if (!key || !placeId) return json({ error: 'not configured' }, 503);

    try {
        const response = await fetch(`https://places.googleapis.com/v1/places/${placeId}`, {
            headers: {
                'X-Goog-Api-Key': key,
                'X-Goog-FieldMask': 'rating,userRatingCount,googleMapsUri',
            },
        });
        if (!response.ok) {
            console.error('Places API error', response.status, await response.text());
            return json({ error: 'unavailable' }, 502);
        }

        const place = await response.json();
        return json({ rating: place.rating, count: place.userRatingCount ?? 0, url: place.googleMapsUri });
    } catch (err) {
        console.error('Places API request failed', err);
        return json({ error: 'unavailable' }, 502);
    }
});
