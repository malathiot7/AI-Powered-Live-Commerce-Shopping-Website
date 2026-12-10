
import db from '../database/db.js';

const Cart = {
    addItem: async (username, productId, quantity = 1) => {
        const connection = await db.getConnection();

        try {
            await connection.beginTransaction();

            const [carts] = await connection.execute(
                'SELECT id FROM carts WHERE username = ?',
                [username]
            );

            let cartId;

            if (carts.length > 0) {
                cartId = carts[0].id;
            } else {
                const [result] = await connection.execute(
                    'INSERT INTO carts (username) VALUES (?)',
                    [username]
                );
                cartId = result.insertId;
            }

            const [products] = await connection.execute(
                `SELECT CAST(JSON_UNQUOTE(JSON_EXTRACT(price, '$.cost')) AS DECIMAL(12,2)) AS price
                 FROM products WHERE product_id = ?`,
                [productId]
            );

            if (products.length === 0) {
                throw new Error('Product not found');
            }

            const price = products[0].price;

            const [items] = await connection.execute(
                'SELECT id FROM cart_items WHERE cart_id = ? AND product_id = ?',
                [cartId, productId]
            );

            if (items.length > 0) {
                await connection.execute(
                    'UPDATE cart_items SET quantity = quantity + ? WHERE id = ?',
                    [quantity, items[0].id]
                );
            } else {
                await connection.execute(
                    `INSERT INTO cart_items
                    (cart_id, product_id, quantity, price)
                    VALUES (?, ?, ?, ?)`,
                    [cartId, productId, quantity, price]
                );
            }

            await connection.commit();

            return { success: true, message: 'Product added to cart' };

        } catch (error) {
            await connection.rollback();
            throw error;
        } finally {
            connection.release();
        }
    },

    getCart: async (username) => {
        const [rows] = await db.execute(
            `SELECT
                ci.product_id AS id,
                ci.quantity,
                p.price,
                p.url,
                p.detail_url AS detailUrl,
                p.title,
                p.description,
                p.discount,
                p.tagline
             FROM carts c
             JOIN cart_items ci ON c.id = ci.cart_id
             JOIN products p ON p.product_id = ci.product_id
             WHERE c.username = ?`,
            [username]
        );

        return rows;
    },

    removeItem: async (username, productId) => {
        const [result] = await db.execute(
            `DELETE ci
             FROM cart_items ci
             JOIN carts c ON ci.cart_id = c.id
             WHERE c.username = ? AND ci.product_id = ?`,
            [username, productId]
        );

        return result.affectedRows > 0;
    },

    updateQuantity: async (username, productId, quantity) => {
        const [result] = await db.execute(
            `UPDATE cart_items ci
             JOIN carts c ON ci.cart_id = c.id
             SET ci.quantity = ?
             WHERE c.username = ? AND ci.product_id = ?`,
            [quantity, username, productId]
        );

        return result.affectedRows > 0;
    }
};

export default Cart;



