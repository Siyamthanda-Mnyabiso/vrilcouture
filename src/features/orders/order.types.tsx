export interface OrderItem {
    id: string;
    order_id: string;
    product_id: string | null;
    product_name: string;
    quantity: number;
    price: number;
    size: string | null;
    color: string | null;
}

export interface DeliveryAddress {
    firstName: string;
    lastName: string;
    phone: string;
    address: string;
    city: string;
    postalCode: string;
    country: string;
}

export interface Order {
    // Orders placed before this was recorded have none.
    shipping_address: DeliveryAddress | null;
    id: string;
    user_id: string;
    status: 'pending' | 'paid' | 'failed' | 'fulfilled' | 'cancelled';
    total: number;
    created_at: string;
    updated_at: string;
    items?: OrderItem[];
    // Only on the admin orders list, which loads each order's items with it.
    order_items?: OrderItem[];
}