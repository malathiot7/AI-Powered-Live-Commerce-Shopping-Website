
import Cart from '../model/cartSchema.js';

export const addItemInCart = async (request, response) => {
    try {
        const { username, productId, quantity } = request.body;

        if (!username || !productId) {
            return response.status(400).json({
                message: 'Username and product ID are required'
            });
        }

        const result = await Cart.addItem(
            username,
            productId,
            quantity || 1
        );

        return response.status(200).json(result);

    } catch (error) {
        console.error('Cart error:', error.message);

        return response.status(500).json({
            message: 'Unable to add product to cart'
        });
    }
};

export const getCartItems = async (request, response) => {
    try {
        const { username } = request.params;

        if (!username) {
            return response.status(400).json({
                message: 'Username is required'
            });
        }

        const items = await Cart.getCart(username);

        return response.json(items);

    } catch (error) {
        console.error('Get cart error:', error.message);

        return response.status(500).json({
            message: 'Unable to fetch cart'
        });
    }
};

export const removeCartItem = async (request, response) => {
    try {
        const { username, productId } = request.body;

        if (!username || !productId) {
            return response.status(400).json({
                message: 'Username and product ID are required'
            });
        }

        const removed = await Cart.removeItem(username, productId);

        if (!removed) {
            return response.status(404).json({
                message: 'Cart item not found'
            });
        }

        return response.json({
            success: true,
            message: 'Product removed from cart'
        });

    } catch (error) {
        console.error('Remove cart error:', error.message);

        return response.status(500).json({
            message: 'Unable to remove cart item'
        });
    }
};


export const updateCartQuantity = async (request, response) => {
    try {
        const { username, productId, quantity } = request.body;

        if (!username || !productId || !Number.isInteger(quantity) || quantity < 1) {
            return response.status(400).json({
                message: 'Valid username, product ID and quantity are required'
            });
        }

        const updated = await Cart.updateQuantity(
            username,
            productId,
            quantity
        );

        if (!updated) {
            return response.status(404).json({
                message: 'Cart item not found'
            });
        }

        return response.json({
            success: true,
            message: 'Cart quantity updated'
        });

    } catch (error) {
        console.error('Update quantity error:', error.message);

        return response.status(500).json({
            message: 'Unable to update cart quantity'
        });
    }
};

