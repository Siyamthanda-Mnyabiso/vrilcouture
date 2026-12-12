// src/pages/admin/AdminOrders.tsx
import { useEffect } from 'react';
import { useAdminOrders, type OrderStatus } from '../../hooks/useAdminOrders';
import { Loader } from '../../components/ui/Loader';
import { Badge } from '../../components/ui/Badge';
import { formatCurrency } from '../../utils/currency';
import { formatDateTime } from '../../utils/dates';

// A 'pending' order that never got a webhook confirmation is, from the
// customer's perspective, indistinguishable from one that failed — no money
// was received either way — so both display as "Not Paid".
const statusVariant: Record<OrderStatus, 'warning' | 'info' | 'success' | 'error'> = {
    pending: 'error',
    paid: 'info',
    failed: 'error',
    fulfilled: 'success',
    cancelled: 'error',
};

const statusLabels: Record<OrderStatus, string> = {
    pending: 'Not Paid',
    paid: 'Paid',
    failed: 'Not Paid',
    fulfilled: 'Fulfilled',
    cancelled: 'Cancelled',
};

export const AdminOrders = () => {
    const { orders, loading, error, fetchOrders } = useAdminOrders();

    useEffect(() => {
        fetchOrders();
    }, [fetchOrders]);

    if (loading) return <Loader />;

    return (
        <div className="max-w-6xl">
            <h1 className="text-2xl font-semibold mb-6 text-black">Orders</h1>

            {error && <p className="text-red-600 mb-4">{error}</p>}

            <div className="overflow-x-auto border border-gray-200 rounded-lg">
                <table className="w-full text-sm">
                    <thead className="bg-gray-50 text-left">
                    <tr>
                        <th className="p-3 text-gray-500 font-medium">Order ID</th>
                        <th className="p-3 text-gray-500 font-medium">Date</th>
                        <th className="p-3 text-gray-500 font-medium">Status</th>
                        <th className="p-3 text-gray-500 font-medium">Items</th>
                        <th className="p-3 text-gray-500 font-medium">Total</th>
                        <th className="p-3 text-gray-500 font-medium">Deliver to</th>
                    </tr>
                    </thead>
                    <tbody>
                    {orders.map((order) => (
                        <tr key={order.id} className="border-t border-gray-200 align-top">
                            <td className="p-3 font-mono text-xs text-gray-500">
                                {order.id.slice(0, 8)}
                            </td>
                            <td className="p-3 text-black">{formatDateTime(order.created_at)}</td>
                            <td className="p-3">
                                <Badge variant={statusVariant[order.status]} size="sm">
                                    {statusLabels[order.status]}
                                </Badge>
                            </td>
                            <td className="p-3 text-black">
                                {order.order_items && order.order_items.length > 0 ? (
                                    <ul className="space-y-1.5">
                                        {order.order_items.map((item) => (
                                            <li key={item.id} className="leading-snug">
                                                {item.quantity} × {item.product_name}
                                                <span className="block text-xs text-gray-500">
                                                    {[item.size && `Size ${item.size}`, item.color && `Colour ${item.color}`]
                                                        .filter(Boolean)
                                                        .join(' · ')}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <span className="text-gray-400">No items</span>
                                )}
                            </td>
                            <td className="p-3 text-black">{formatCurrency(order.total)}</td>
                            <td className="p-3 text-black">
                                {order.shipping_address ? (
                                    <address className="not-italic leading-relaxed">
                                        {order.shipping_address.firstName} {order.shipping_address.lastName}
                                        <br />
                                        {order.shipping_address.phone}
                                        <br />
                                        {order.shipping_address.address}
                                        <br />
                                        {order.shipping_address.city} {order.shipping_address.postalCode}
                                        <br />
                                        {order.shipping_address.country}
                                    </address>
                                ) : (
                                    <span className="text-gray-400">Not recorded</span>
                                )}
                            </td>
                        </tr>
                    ))}
                    {orders.length === 0 && (
                        <tr>
                            <td colSpan={6} className="p-6 text-center text-gray-400">
                                No orders yet.
                            </td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};