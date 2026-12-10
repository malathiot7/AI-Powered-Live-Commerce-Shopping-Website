
import React, { useEffect, useState } from 'react';
import { Box, Typography, Button } from '@material-ui/core';

const AISellerAvatar = ({ product }) => {
    const [speaking, setSpeaking] = useState(false);
    const [message, setMessage] = useState('');

    useEffect(() => {
        return () => {
            window.speechSynthesis?.cancel();
        };
    }, []);

    const getName = () =>
        product?.title?.shortTitle ||
        product?.title?.longTitle ||
        product?.title ||
        'Featured product';

    const getPrice = () =>
        product?.price?.cost ||
        product?.price?.current ||
        'Check product page';

    const getDescription = () => {
        const description = product?.description;

        if (typeof description === 'string') return description;

        if (description && typeof description === 'object') {
            return Object.values(description)
                .filter(value => typeof value === 'string')
                .join('. ');
        }

        return 'Please check the product details for more information.';
    };

    const startDemonstration = () => {
        if (!product || !('speechSynthesis' in window)) {
            setMessage('Product or voice service is unavailable.');
            return;
        }

        window.speechSynthesis.cancel();

        const script = `Welcome to ShopOn! Today, let me introduce
        ${getName()}. ${getDescription()}.
        The price is ${getPrice()} rupees.
        Thank you for shopping with ShopOn!`;

        const speech = new SpeechSynthesisUtterance(script);
        speech.lang = 'en-US';
        speech.rate = 0.9;
        speech.pitch = 0.9;

        const voices = window.speechSynthesis.getVoices();
        const englishVoice = voices.find(voice =>
            voice.lang.toLowerCase().startsWith('en')
        );

        if (englishVoice) speech.voice = englishVoice;

        speech.onstart = () => {
            setSpeaking(true);
            setMessage('Your ShopOn AI seller is speaking!');
        };

        speech.onend = () => {
            setSpeaking(false);
            setMessage('Demonstration completed.');
        };

        speech.onerror = () => {
            setSpeaking(false);
            setMessage('Voice playback failed.');
        };

        window.speechSynthesis.speak(speech);
    };

    const stopDemonstration = () => {
        window.speechSynthesis.cancel();
        setSpeaking(false);
        setMessage('Demonstration stopped.');
    };

    if (!product) {
        return <Typography>Loading AI seller...</Typography>;
    }

    return (
        <Box style={{
            background: 'white',
            color: '#172554',
            borderRadius: 12,
            padding: 20,
            textAlign: 'center'
        }}>
            <img
                src="/images/shopon-ai-seller.png"
                alt="ShopOn AI Seller"
                style={{
                    width: 180,
                    height: 180,
                    objectFit: 'cover',
                    borderRadius: 12
                }}
            />

            <Typography variant="h5">
                ShopOn AI Seller
            </Typography>

            <Typography variant="h6" style={{ marginTop: 12 }}>
                {getName()}
            </Typography>

            <Typography style={{ marginTop: 10 }}>
                {getDescription()}
            </Typography>

            <Typography style={{
                fontWeight: 'bold',
                marginTop: 10
            }}>
                Price: ₹{getPrice()}
            </Typography>

            <Button
                variant="contained"
                color="primary"
                onClick={startDemonstration}
                disabled={speaking}
                style={{ marginTop: 15, marginRight: 10 }}
            >
                Play AI Seller Voice
            </Button>

            <Button
                variant="contained"
                onClick={stopDemonstration}
                disabled={!speaking}
                style={{
                    marginTop: 15,
                    background: '#dc2626',
                    color: 'white'
                }}
            >
                Stop
            </Button>

            {message && (
                <Typography style={{ marginTop: 12 }}>
                    {message}
                </Typography>
            )}
        </Box>
    );
};

export default AISellerAvatar;
