
import User from '../model/userSchema.js';
import bcrypt from 'bcryptjs';

export const userLogIn = async (request, response) => {
    try {
        const { email, password } = request.body;

        const user = await User.findByEmail(email);

        if (!user) {
            return response.status(401).json('Invalid Login');
        }

        const isMatch = await bcrypt.compare(password, user.password);

        if (!isMatch) {
            return response.status(401).json('Invalid Login');
        }

        return response.json({ username: user.username });

    } catch (error) {
        console.error(error);
        return response.status(500).json({ message: 'Login failed' });
    }
};

export const userSignUp = async (request, response) => {
    try {
        const {
            firstname,
            lastname,
            username,
            email,
            password,
            phone
        } = request.body;

        const existingUser = await User.findByUsername(username);
        const existingEmail = await User.findByEmail(email);

        if (existingUser || existingEmail) {
            return response.status(409).json({
                message: 'Username or email already exists'
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            firstname,
            lastname,
            username,
            email,
            password: hashedPassword,
            phone
        });

        return response.status(201).json({
            message: 'User registered successfully'
        });

    } catch (error) {
        console.error(error);
        return response.status(500).json({
            message: 'Registration failed'
        });
    }
};




