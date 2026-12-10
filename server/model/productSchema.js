
import db from '../database/db.js';

const Product = {
    findAll: async () => {
        const [rows] = await db.execute(
            `SELECT
                product_id AS id,
                url,
                detail_url AS detailUrl,
                title,
                price,
                quantity,
                description,
                discount,
                tagline
             FROM products`
        );

        return rows;
    },

    findById: async (id) => {
        const [rows] = await db.execute(
            `SELECT
                product_id AS id,
                url,
                detail_url AS detailUrl,
                title,
                price,
                quantity,
                description,
                discount,
                tagline
             FROM products
             WHERE product_id = ?`,
            [id]
        );

        return rows[0];
    }
};

export default Product;
