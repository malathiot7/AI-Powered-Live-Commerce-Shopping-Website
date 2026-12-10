
import React, { useEffect, useState } from 'react';
import { Box, Typography, Button } from '@material-ui/core';

const AIRecommendations = ({ onBack }) => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetch('http://localhost:8000/products')
            .then(response => {
                if (!response.ok) {
                    throw new Error('Unable to fetch products');
                }
                return response.json();
            })
            .then(data => {
                setProducts(data);
                setLoading(false);
            })
            .catch(error => {
                console.error(error);
                setLoading(false);
            });
    }, []);

    return (
        <Box style={{
            padding: 25,
            background: '#172554',
            color: 'white',
            minHeight: '100vh'
        }}>
            <Typography variant="h4">
                ✨ ShopOn AI Picks
            </Typography>

            <Typography style={{ marginTop: 10 }}>
                Discover products from our store.
            </Typography>

            {loading && <Typography>Loading products...</Typography>}

            {!loading && products.length === 0 && (
                <Typography>No products available.</Typography>
            )}

            {products.map((item, index) => (
                <Box key={item.id || index} style={{
                    background: 'white',
                    color: '#172554',
                    padding: 20,
                    marginTop: 15,
                    borderRadius: 8
                }}>
                    <Typography variant="h6">
                        {item.title?.shortTitle || item.title?.longTitle || 'ShopOn Product'}
                    </Typography>

                    <img
                        src={item.url}
                        alt="Product"
                        style={{
                            width: 120,
                            height: 120,
                            objectFit: 'contain',
                            marginBottom: 10
                        }}
                    />

                    <Typography>
                        Price: ₹{item.price?.cost ?? 'Price unavailable'}
                    </Typography>

                    <Button
                        variant="contained"
                        color="primary"
                        style={{ marginTop: 10 }}
                        onClick={() => alert('Demo purchase selected!')}
                    >
                        Buy Now
                    </Button>

                    <Typography>
                        ✨ Recommended from ShopOn products
                    </Typography>
                </Box>
            ))}

            <Button
                variant="contained"
                style={{
                    marginTop: 20,
                    background: '#ff4757',
                    color: 'white'
                }}
                onClick={onBack}
            >
                Back to Shopping
            </Button>
        </Box>
    );
};

export default AIRecommendations;

