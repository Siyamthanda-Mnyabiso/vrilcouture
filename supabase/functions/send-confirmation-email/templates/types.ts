// supabase/functions/send-confirmation-email/templates/types.ts

export interface EmailItem {
    name: string;
    quantity: number;
    price: string;
    size?: string;
    color?: string;
}

export interface DeliveryAddress {
    firstName?: string;
    lastName?: string;
    phone?: string;
    address?: string;
    city?: string;
    postalCode?: string;
    country?: string;
}

export interface OrderEmailData {
    shipping_address?: DeliveryAddress | null;
    customer_name: string;
    order_id: string;
    order_total: string;
    transaction_id: string;
    items: EmailItem[];
    order_date: string;
    from_email: string;
    current_year: string;
}

export interface RenderedEmail {
    subject: string;
    html: string;
}
