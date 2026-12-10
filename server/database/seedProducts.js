
import db from './db.js';
import { products } from '../constants/product.js';

const seedProducts = async () => {
    try {
        for (const product of products) {
            await db.execute(
                `INSERT INTO products
                (product_id, url, detail_url, title, price, quantity, description, discount, tagline)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                ON DUPLICATE KEY UPDATE
                title = VALUES(title)`,
                [
                    product.id,
                    product.url,
                    product.detailUrl,
                    JSON.stringify(product.title),
                    JSON.stringify(product.price),
                    product.quantity,
                    product.description,
                    product.discount,
                    product.tagline
                ]
            );
        }

        console.log('7 products inserted successfully!');
    } catch (error) {
        console.error('Product insertion failed:', error.message);
    } finally {
        await db.end();
    }
};

seedProducts();
