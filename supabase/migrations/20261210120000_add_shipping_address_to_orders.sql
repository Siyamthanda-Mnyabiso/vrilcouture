-- The delivery details entered at checkout. Stored on the order itself, so a
-- later change to the customer's account does not alter where it was sent.
alter table public.orders add column if not exists shipping_address jsonb;
