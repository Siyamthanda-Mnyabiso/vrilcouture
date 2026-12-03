interface PriceProps {
    price: number;
    originalPrice?: number | null;
    className?: string;
}

// A product is on sale when its original price is higher than its current price.
export function Price({ price, originalPrice, className = '' }: PriceProps) {
    const onSale = originalPrice != null && originalPrice > price;

    return (
        <span className={`flex flex-wrap items-baseline gap-x-2 ${className}`}>
            {onSale && (
                <s className="font-normal opacity-50">
                    <span className="sr-only">Original price </span>
                    R{originalPrice.toFixed(2)}
                </s>
            )}
            <span>
                {onSale && <span className="sr-only">Sale price </span>}
                R{price.toFixed(2)}
            </span>
        </span>
    );
}
