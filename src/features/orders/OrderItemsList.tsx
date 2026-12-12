// src/features/orders/OrderItemsList.tsx
//
// What was ordered, with size and colour. Used by the admin Orders page and the
// admin Dashboard. Orders placed before sizes were stored show no size line.
import type { OrderItem } from './order.types';

export const OrderItemsList = ({ items }: { items?: OrderItem[] }) => {
    if (!items || items.length === 0) return <span className="text-gray-400">No items</span>;

    return (
        <ul className="space-y-1.5">
            {items.map((item) => {
                const details = [item.size && `Size ${item.size}`, item.color && `Colour ${item.color}`]
                    .filter(Boolean)
                    .join(' · ');
                return (
                    <li key={item.id} className="leading-snug">
                        {item.quantity} × {item.product_name}
                        {details && <span className="block text-xs text-gray-500">{details}</span>}
                    </li>
                );
            })}
        </ul>
    );
};
