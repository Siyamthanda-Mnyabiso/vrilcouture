// Clothing sizes sorted as text come out as 2XL, L, M, S, XL. This puts them
// from small to big instead.
const LETTER_SIZES = ['XXXS', 'XXS', 'XS', 'S', 'M', 'L', 'XL', '2XL', '3XL', '4XL', '5XL', '6XL'];
const ALIASES: Record<string, string> = { XXL: '2XL', XXXL: '3XL', XXXXL: '4XL' };

function rank(size: string): number {
    const value = size.trim().toUpperCase();
    const letter = LETTER_SIZES.indexOf(ALIASES[value] ?? value);
    if (letter !== -1) return letter;
    // Waist or shoe numbers go after the letter sizes, smallest first.
    const number = parseFloat(value);
    return Number.isNaN(number) ? Number.MAX_SAFE_INTEGER : 1000 + number;
}

export function compareSizes(a: string, b: string): number {
    return rank(a) - rank(b) || a.localeCompare(b);
}
