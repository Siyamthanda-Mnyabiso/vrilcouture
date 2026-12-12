// src/pages/account/Orders.tsx
import { useEffect, useState } from 'react';
import { useAuth } from '../../hooks/useAuth';
import { supabase } from '../../lib/supabase';
import { Loader } from '../../components/ui/Loader';

interface OrderItem {
    id: string;
    product_name: string;
    quantity: number;
    price: number;
    size?: string | null;
    color?: string | null;
}

interface Order {
    id: string;
    status: string;
    total: number;
    created_at: string;
    items?: OrderItem[];
}

// A 'pending' order that never got a webhook confirmation is, from the
// customer's perspective, indistinguishable from one that failed — no money
// was received either way — so both display as "Not Paid".
const statusLabels: Record<string, string> = {
    pending: 'Not Paid',
    paid: 'Paid',
    failed: 'Not Paid',
    fulfilled: 'Fulfilled',
    cancelled: 'Cancelled',
};

export default function AccountOrders() {
    const { user } = useAuth();
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchOrders = async () => {
            if (!user?.id) {
                setLoading(false);
                return;
            }
            setLoading(true);
            const { data: ordersData, error } = await supabase
                .from('orders')
                .select('*')
                .eq('user_id', user.id)
                .order('created_at', { ascending: false });

            if (error || !ordersData) {
                console.error('Failed to fetch orders:', error?.message);
                setLoading(false);
                return;
            }

            const ordersWithItems = await Promise.all(
                ordersData.map(async (order) => {
                    const { data: items } = await supabase
                        .from('order_items')
                        .select('*')
                        .eq('order_id', order.id);
                    return { ...order, items: items ?? [] };
                })
            );

            setOrders(ordersWithItems);
            setLoading(false);
        };

        fetchOrders();
    }, [user]);

    if (loading) {
        return (
            <div className="flex justify-center py-24">
                <Loader size="lg" />
            </div>
        );
    }

    return (
        <main className="max-w-3xl mx-auto py-16 px-6">
            <h1 className="font-display text-2xl font-black uppercase mb-8">Orders</h1>

            {orders.length === 0 ? (
                <p className="text-gray-500 text-sm">You haven't placed any orders yet.</p>
            ) : (
                <div className="space-y-6">
                    {orders.map((order) => (
                        <div key={order.id} className="border border-black p-5">
                            <div className="flex items-center justify-between mb-3">
                                <p className="text-sm font-medium">
                                    Order #{order.id.slice(0, 8)}
                                </p>
                                <span className="text-xs uppercase tracking-wide border border-black px-2 py-1">
                                    {statusLabels[order.status || 'pending'] || order.status}
                                </span>
                            </div>

                            <p className="text-xs text-gray-500 mb-3">
                                {order.created_at ? new Date(order.created_at).toLocaleDateString() : 'N/A'}
                            </p>

                            {order.items && order.items.length > 0 && (
                                <ul className="text-sm space-y-1 mb-3">
                                    {order.items.map((item) => (
                                        <li key={item.id} className="flex justify-between">
                                            <span>
                                                {item.product_name} × {item.quantity}
                                                {(item.size || item.color) && (
                                                    <span className="block text-xs text-gray-500">
                                                        {[item.size && `Size ${item.size}`, item.color && `Colour ${item.color}`]
                                                            .filter(Boolean)
                                                            .join(' · ')}
                                                    </span>
                                                )}
                                            </span>
                                            <span>R{(item.price || 0).toFixed(2)}</span>
                                        </li>
                                    ))}
                                </ul>
                            )}

                            <p className="text-sm font-bold text-right">
                                Total: R{(order.total || 0).toFixed(2)}
                            </p>
                        </div>
                    ))}
                </div>
            )}
        </main>
    );
}