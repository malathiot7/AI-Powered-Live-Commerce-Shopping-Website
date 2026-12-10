
import express from 'express';

import {
    getProductById,
    getProducts
} from '../controller/product-controller.js';

import {
    userSignUp,
    userLogIn
} from '../controller/user-controller.js';

import {
    addItemInCart,
    getCartItems,
    removeCartItem,
    updateCartQuantity
} from '../controller/cart-controller.js';

import {
    createOrder,
    payOrder,
    paymentResponse
} from '../controller/payment-controller.js';

import {
    askAI,
    generateSellerContent
} from '../controller/ai-controller.js';

const router = express.Router();

// Login and Signup
router.post('/signup', userSignUp);
router.post('/login', userLogIn);

// Products
router.get('/products', getProducts);
router.get('/product/:id', getProductById);

// Cart
router.post('/cart/add', addItemInCart);
router.get('/cart/:username', getCartItems);
router.delete('/cart/remove', removeCartItem);
router.put('/cart/update', updateCartQuantity);

// Payment
router.get('/get-razorpay-key', (req, res) => {
    res.send({ key: process.env.RAZORPAY_KEY_ID });
});

router.post('/create-order', createOrder);
router.post('/pay-order', payOrder);
router.get('/pay-res', paymentResponse);

// AI Shopping Assistant
router.post('/ai/ask', askAI);

// AI Seller Assistant
router.post('/ai/seller', generateSellerContent);

export default router;
