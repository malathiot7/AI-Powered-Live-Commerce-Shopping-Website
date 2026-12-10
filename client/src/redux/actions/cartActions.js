import * as actionTypes from '../constants/cartConstants';
import axios from 'axios';

export const addToCart = (id, quantity) => async (dispatch, getState) => {
    try {
        const username = localStorage.getItem('account');

        if (!username) {
            alert('Please login before adding products to your cart.');
            return;
        }

        const { data } = await axios.get(
            `http://localhost:8000/product/${id}`
        );

        await axios.post('http://localhost:8000/cart/add', {
            username,
            productId: id,
            quantity
        });

        dispatch({
            type: actionTypes.ADD_TO_CART,
            payload: { ...data, quantity }
        });

        localStorage.setItem(
            'cart',
            JSON.stringify(getState().cart.cartItems)
        );

        alert('Product added to your ShopOn cart!');
    } catch (error) {
        console.log('Cart error:', error.response?.data || error.message);
        alert('Unable to add product to cart.');
    }
};


export const removeFromCart = (id) => (dispatch, getState) => {
    dispatch({
        type: actionTypes.REMOVE_FROM_CART,
        payload: id
    });

    localStorage.setItem(
        'cart',
        JSON.stringify(getState().cart.cartItems)
    );
};

