
import React, { useEffect, useState } from 'react';
import { Box, makeStyles, Typography, Button, Grid } from '@material-ui/core';
import CartItem from './CartItem';
import TotalView from './TotalView';
import EmptyCart from './EmptyCart';

const useStyle = makeStyles(theme => ({
    component: {
        padding: '30px 135px',
        display: 'flex',
        [theme.breakpoints.down('sm')]: {
            padding: '15px 0'
        }
    },
    leftComponent: {
        paddingRight: 15,
        [theme.breakpoints.down('sm')]: {
            marginBottom: 15
        }
    },
    header: {
        padding: '15px 24px',
        background: '#fff'
    },
    bottom: {
        padding: '16px 22px',
        background: '#fff',
        borderTop: '1px solid #f0f0f0'
    },
    placeOrder: {
        display: 'flex',
        marginLeft: 'auto',
        background: '#172554',
        color: '#fff',
        width: 250,
        height: 51
    }
}));

const Cart = () => {
    const classes = useStyle();
    const [cartItems, setCartItems] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchCart = async () => {
        const username = localStorage.getItem('account');

        if (!username) {
            setCartItems([]);
            setLoading(false);
            return;
        }

        try {
            const response = await fetch(
                `http://localhost:8000/cart/${encodeURIComponent(username)}`
            );

            if (!response.ok) {
                throw new Error('Unable to fetch cart');
            }

            const data = await response.json();
            setCartItems(data);
        } catch (error) {
            console.error('Cart error:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCart();
    }, []);

    const removeItemFromCart = async (id) => {
        try {
            const username = localStorage.getItem('account');

            const response = await fetch('http://localhost:8000/cart/remove', {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username,
                    productId: id
                })
            });

            if (!response.ok) {
                throw new Error('Unable to remove product');
            }

            await fetchCart();

        } catch (error) {
            console.error('Remove cart error:', error);
            alert('Unable to remove product from cart.');
        }
    };

    const updateQuantity = async (id, quantity) => {
        try {
            const username = localStorage.getItem('account');

            const response = await fetch('http://localhost:8000/cart/update', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username,
                    productId: id,
                    quantity
                })
            });

            if (!response.ok) {
                throw new Error('Unable to update quantity');
            }

            await fetchCart();

        } catch (error) {
            console.error('Quantity update error:', error);
            alert('Unable to update product quantity.');
        }
    };

    const onIncrement = (id) => {
        const item = cartItems.find(item => item.id === id);
        if (item) {
            updateQuantity(id, Number(item.quantity) + 1);
        }
    };

    const onDecrement = (id) => {
        const item = cartItems.find(item => item.id === id);

        if (item && Number(item.quantity) > 1) {
            updateQuantity(id, Number(item.quantity) - 1);
        }
    };

    if (loading) {
        return <Typography>Loading your ShopOn cart...</Typography>;
    }

    return (
        <>
            {cartItems.length ? (
                <Grid container className={classes.component}>
                    <Grid
                        item
                        lg={9}
                        md={9}
                        sm={12}
                        xs={12}
                        className={classes.leftComponent}
                    >
                        <Box className={classes.header}>
                            <Typography style={{ fontWeight: 600, fontSize: 18 }}>
                                My Cart ({cartItems.length})
                            </Typography>
                        </Box>

                        {cartItems.map(item => (
                            <CartItem
                                key={item.id}
                                item={item}
                                removeItemFromCart={removeItemFromCart}
                                onIncrement={onIncrement}
                                onDecrement={onDecrement}
                            />
                        ))}

                        <Box className={classes.bottom}>
                            <Button
                                variant="contained"
                                className={classes.placeOrder}
                                onClick={() => alert('ShopOn demo checkout! No real payment is enabled.')}
                            >
                                Continue
                            </Button>
                        </Box>
                    </Grid>

                    <Grid item lg={3} md={3} sm={12} xs={12}>
                        <TotalView cartItems={cartItems} />
                    </Grid>
                </Grid>
            ) : (
                <EmptyCart />
            )}
        </>
    );
};

export default Cart;


