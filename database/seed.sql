INSERT INTO brand (name) VALUES ('Samsung'), ('Apple'), ('Xiaomi') ON CONFLICT DO NOTHING;

INSERT INTO model (brand_id, name) VALUES
((SELECT id FROM brand WHERE name='Samsung'), 'Galaxy S24'),
((SELECT id FROM brand WHERE name='Apple'), 'iPhone 15'),
((SELECT id FROM brand WHERE name='Xiaomi'), 'Redmi Note 12')
ON CONFLICT DO NOTHING;

INSERT INTO phone (name, price, brand_id, model_id, color, display, ram, memory)
VALUES
('Galaxy S24 Ultra', 12999000, (SELECT id FROM brand WHERE name='Samsung'), (SELECT id FROM model WHERE name='Galaxy S24'), 'black', 6.8, '12GB', '512GB'),
('iPhone 15 Pro', 23999000, (SELECT id FROM brand WHERE name='Apple'), (SELECT id FROM model WHERE name='iPhone 15'), 'silver', 6.1, '8GB', '256GB')
ON CONFLICT DO NOTHING;

INSERT INTO customer (name, phone_number) VALUES ('Alisher Karimov', '+998901234567'), ('Laylo Akbarova', '+998909998800') ON CONFLICT DO NOTHING;
