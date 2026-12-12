// supabase/functions/send-confirmation-email/templates/itemName.ts
//
// The product name for an order email row, with its size and colour underneath.
// Product names and sizes come from the database, so they are escaped.

import type { EmailItem } from './types.ts';

const escape = (value: string) =>
    value
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');

export function renderItemName(item: EmailItem): string {
    const details = [item.size && `Size ${item.size}`, item.color && `Colour ${item.color}`]
        .filter(Boolean)
        .join(' · ');
    return details
        ? `${escape(item.name)}<br><span style="font-size:12px; color:#777777;">${escape(details)}</span>`
        : escape(item.name);
}
