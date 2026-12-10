import db from '../database/db.js';

const user = {
    create: async (userData) => {
        const { firstname, lastname, username, email, password, phone } = userData;

        const [result] = await db.execute(
            `INSERT INTO users
            (firstname, lastname, username, email, password, phone)
            VALUES (?, ?, ?, ?, ?, ?)`,
            [firstname, lastname, username.toLowerCase(), email.toLowerCase(), password, phone]
        );

        return result;
    },

    findByUsername: async (username) => {
        const [rows] = await db.execute(
            'SELECT * FROM users WHERE username = ?',
            [username.toLowerCase()]
        );

        return rows[0];
    },

    findByEmail: async (email) => {
        const [rows] = await db.execute(
            'SELECT * FROM users WHERE email = ?',
            [email.toLowerCase()]
        );

        return rows[0];
    }
};

export default user;