
import React, { useState } from 'react';
import axios from 'axios';
import {
    Box,
    Typography,
    Button,
    TextField,
    MenuItem
} from '@material-ui/core';

const AISellerAssistant = ({ onBack }) => {
    const [productName, setProductName] = useState('');
    const [category, setCategory] = useState('');
    const [features, setFeatures] = useState('');
    const [result, setResult] = useState('');
    const [loading, setLoading] = useState(false);

    const generateContent = async () => {
        if (!productName.trim()) {
            setResult('Please enter a product name.');
            return;
        }

        try {
            setLoading(true);
            setResult('');

            const response = await axios.post(
                'http://localhost:8000/ai/seller',
                {
                    productName,
                    category,
                    features
                }
            );

            setResult(response.data.answer);
        } catch (error) {
            console.error('Seller AI Error:', error);

            setResult(
                error.response?.data?.answer ||
                'Unable to generate content. Please check the backend.'
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <Box style={{
            padding: 25,
            background: '#172554',
            color: 'white',
            minHeight: '100vh'
        }}>
            <Typography variant="h4">
                🤖 ShopOn AI Seller Assistant
            </Typography>

            <Typography style={{ marginTop: 10 }}>
                Create attractive product content with AI.
            </Typography>

            <Box style={{
                background: 'white',
                color: '#172554',
                padding: 20,
                marginTop: 25,
                borderRadius: 8
            }}>
                <TextField
                    fullWidth
                    label="Product Name"
                    variant="outlined"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    style={{ marginBottom: 20 }}
                />

                <TextField
                    select
                    fullWidth
                    label="Product Category"
                    variant="outlined"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    style={{ marginBottom: 20 }}
                >
                    <MenuItem value="Electronics">Electronics</MenuItem>
                    <MenuItem value="Fashion">Fashion</MenuItem>
                    <MenuItem value="Home & Kitchen">Home & Kitchen</MenuItem>
                    <MenuItem value="Fitness">Fitness</MenuItem>
                    <MenuItem value="Beauty">Beauty</MenuItem>
                    <MenuItem value="Other">Other</MenuItem>
                </TextField>

                <TextField
                    fullWidth
                    multiline
                    rows={4}
                    label="Product Features"
                    variant="outlined"
                    value={features}
                    onChange={(e) => setFeatures(e.target.value)}
                    placeholder="Enter product features..."
                />

                <Button
                    fullWidth
                    variant="contained"
                    color="primary"
                    onClick={generateContent}
                    disabled={loading}
                    style={{ marginTop: 20 }}
                >
                    {loading ? 'Generating...' : 'Generate Product Description'}
                </Button>

                {result && (
                    <Box style={{
                        marginTop: 20,
                        padding: 15,
                        background: '#f1f5f9',
                        borderRadius: 8,
                        whiteSpace: 'pre-line'
                    }}>
                        <Typography variant="h6">
                            AI Generated Content
                        </Typography>

                        <Typography style={{ marginTop: 10 }}>
                            {result}
                        </Typography>
                    </Box>
                )}
            </Box>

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

export default AISellerAssistant;
