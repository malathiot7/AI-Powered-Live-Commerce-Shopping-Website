
import { useMemo } from 'react';
import { Box, makeStyles, Typography } from '@material-ui/core';
import clsx from 'clsx';

const useStyle = makeStyles({
    component: {},
    header: {
        padding: '15px 24px',
        background: '#fff'
    },
    greyTextColor: {
        color: '#878787'
    },
    container: {
        '& > *': {
            marginBottom: 20,
            fontSize: 14
        }
    },
    price: {
        float: 'right'
    },
    totalAmount: {
        fontSize: 18,
        fontWeight: 600,
        borderTop: '1px dashed #e0e0e0',
        padding: '20px 0',
        borderBottom: '1px dashed #e0e0e0'
    }
});

const TotalView = ({ cartItems }) => {
    const classes = useStyle();

    const { price, discount, quantity } = useMemo(() => {
        let totalPrice = 0;
        let totalDiscount = 0;
        let totalQuantity = 0;

        cartItems.forEach(item => {
            const mrp = Number(item.price?.mrp) || 0;
            const cost = Number(item.price?.cost) || 0;
            const itemQuantity = Number(item.quantity) || 1;

            totalPrice += mrp * itemQuantity;
            totalDiscount += (mrp - cost) * itemQuantity;
            totalQuantity += itemQuantity;
        });

        return {
            price: totalPrice,
            discount: totalDiscount,
            quantity: totalQuantity
        };
    }, [cartItems]);

    const deliveryCharges = cartItems.length > 0 ? 40 : 0;
    const total = price - discount + deliveryCharges;

    return (
        <Box className={classes.component}>
            <Box
                className={classes.header}
                style={{ borderBottom: '1px solid #f0f0f0' }}
            >
                <Typography className={classes.greyTextColor}>
                    PRICE DETAILS
                </Typography>
            </Box>

            <Box className={clsx(classes.header, classes.container)}>
                <Typography>
                    Price ({quantity} items)
                    <span className={classes.price}>₹{price.toFixed(2)}</span>
                </Typography>

                <Typography>
                    Discount
                    <span className={classes.price}>
                        -₹{discount.toFixed(2)}
                    </span>
                </Typography>

                <Typography>
                    Delivery Charges
                    <span className={classes.price}>₹{deliveryCharges}</span>
                </Typography>

                <Typography className={classes.totalAmount}>
                    Total Amount
                    <span className={classes.price}>
                        ₹{total.toFixed(2)}
                    </span>
                </Typography>

                <Typography style={{ fontSize: 16, color: 'green' }}>
                    You will save ₹{discount.toFixed(2)} on this order
                </Typography>
            </Box>
        </Box>
    );
};

export default TotalView;
