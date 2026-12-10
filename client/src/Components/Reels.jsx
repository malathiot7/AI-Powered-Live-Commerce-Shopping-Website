
import React, { useEffect, useRef, useState } from 'react';
import {
    Box,
    Typography,
    Button,
    Card,
    CardContent
} from '@material-ui/core';

const reelProducts = [
    {
        name: 'Molife Sense 500 Smart Watch',
        price: '₹4,049',
        category: 'Electronics',
        description: 'Discover this stylish smartwatch.',
        video: '/videos/reels-smartwatch.mp4'
    },
    {
        name: 'boAt Rockerz Bluetooth Headset',
        price: '₹1,199',
        category: 'Audio',
        description: 'Enjoy your favourite audio.',
        video: '/videos/reels-headset.mp4'
    },
    {
        name: 'Pigeon Electric Kettle',
        price: '₹625',
        category: 'Home & Kitchen',
        description: 'Explore this useful kitchen product.',
        video: '/videos/reels-kettle.mp4'
    },
    {
        name: 'Nova Professional Hair Dryer',
        price: '₹1,124',
        category: 'Personal Care',
        description: 'Discover this personal care product.',
        video: '/videos/reels-hair-dryer.mp4'
    }
];

const Reels = ({ onBack }) => {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [likes, setLikes] = useState({});
    const [liked, setLiked] = useState({});
    const [message, setMessage] = useState('');
    const [isSpeaking, setIsSpeaking] = useState(false);

    const videoRef = useRef(null);
    const speakingRef = useRef(false);

    const currentProduct = reelProducts[currentIndex];

    useEffect(() => {
        return () => {
            speakingRef.current = false;
            window.speechSynthesis.cancel();
        };
    }, []);

    const stopVoice = () => {
        speakingRef.current = false;
        window.speechSynthesis.cancel();
        setIsSpeaking(false);
    };

    const handleSpeak = () => {
        if (speakingRef.current) return;

        if (!('speechSynthesis' in window)) {
            setMessage('Voice is not supported in this browser.');
            if (videoRef.current) videoRef.current.pause();
            return;
        }

        window.speechSynthesis.cancel();

        const script = `
            Hello everyone! Welcome to ShopOn Reels!

            Today, let me introduce ${currentProduct.name}.

            ${currentProduct.description}

            This product belongs to the ${currentProduct.category} category.

            The price of this product is ${currentProduct.price}.

            Explore this product on ShopOn and discover more details.

            Thank you for shopping with ShopOn!
        `;

        const speech = new SpeechSynthesisUtterance(script);

        speech.lang = 'en-US';
        speech.rate = 0.9;
        speech.pitch = 0.85;
        speech.volume = 1;

        const voices = window.speechSynthesis.getVoices();

        const englishVoices = voices.filter(voice =>
            voice.lang.toLowerCase().startsWith('en')
        );

        const preferredVoice = englishVoices.find(voice =>
            /male|david|mark|guy|ryan|daniel|james/i.test(voice.name)
        );

        if (preferredVoice) {
            speech.voice = preferredVoice;
        } else if (englishVoices.length > 0) {
            speech.voice = englishVoices[0];
        }

        speakingRef.current = true;

        speech.onstart = () => {
            setIsSpeaking(true);
            setMessage('ShopOn AI seller is demonstrating the product!');
        };

        speech.onend = () => {
            speakingRef.current = false;
            setIsSpeaking(false);
            setMessage('Seller demonstration completed.');

            if (videoRef.current) {
                videoRef.current.pause();
            }
        };

        speech.onerror = () => {
            speakingRef.current = false;
            setIsSpeaking(false);
            setMessage('Unable to play seller voice.');

            if (videoRef.current) {
                videoRef.current.pause();
            }
        };

        window.speechSynthesis.speak(speech);
    };

    const handleVideoPause = () => {
        if (speakingRef.current) {
            stopVoice();
            setMessage('Reel paused. Seller voice stopped.');
        }
    };

    const changeReel = (newIndex) => {
        if (videoRef.current) {
            videoRef.current.pause();
        }

        stopVoice();

        setCurrentIndex(newIndex);
        setMessage('');
    };

    const nextReel = () => {
        changeReel((currentIndex + 1) % reelProducts.length);
    };

    const previousReel = () => {
        changeReel(
            (currentIndex - 1 + reelProducts.length) %
            reelProducts.length
        );
    };

    const handleLike = () => {
        const alreadyLiked = liked[currentIndex];

        setLiked(previous => ({
            ...previous,
            [currentIndex]: !alreadyLiked
        }));

        setLikes(previous => ({
            ...previous,
            [currentIndex]: Math.max(
                0,
                (previous[currentIndex] || 0) +
                (alreadyLiked ? -1 : 1)
            )
        }));
    };

    const handleShopNow = () => {
        setMessage(
            `${currentProduct.name} selected! Visit the Shop section to explore products.`
        );
    };

    const handleBack = () => {
        if (videoRef.current) {
            videoRef.current.pause();
        }

        stopVoice();
        onBack();
    };

    return (
        <Box style={{
            padding: 25,
            background: '#0f172a',
            color: 'white',
            minHeight: '100vh'
        }}>
            <Typography variant="h4">
                🎬 ShopOn Reels
            </Typography>

            <Typography style={{
                marginTop: 8,
                color: '#cbd5e1'
            }}>
                Watch product demonstrations with your ShopOn AI seller.
            </Typography>

            <Card style={{
                maxWidth: 420,
                margin: '25px auto',
                borderRadius: 14,
                overflow: 'hidden'
            }}>
                <Box style={{
                    background: '#172554',
                    padding: 10
                }}>
                    <video
                        key={currentProduct.video}
                        ref={videoRef}
                        controls
                        loop
                        muted
                        playsInline
                        preload="metadata"
                        onPlay={handleSpeak}
                        onPause={handleVideoPause}
                        style={{
                            width: '100%',
                            height: 420,
                            objectFit: 'contain',
                            background: '#000',
                            borderRadius: 10
                        }}
                    >
                        <source
                            src={currentProduct.video}
                            type="video/mp4"
                        />
                        Your browser does not support video playback.
                    </video>

                    <Typography style={{
                        color: 'white',
                        textAlign: 'center',
                        marginTop: 10
                    }}>
                        🤖 ShopOn AI Seller
                    </Typography>

                    <Typography style={{
                        color: isSpeaking ? '#86efac' : '#cbd5e1',
                        textAlign: 'center',
                        marginTop: 8
                    }}>
                        {isSpeaking
                            ? '🔊 AI Seller is speaking...'
                            : message || 'Press Play to start video and seller voice.'}
                    </Typography>
                </Box>

                <CardContent>
                    <Typography variant="h6">
                        {currentProduct.name}
                    </Typography>

                    <Typography color="textSecondary">
                        {currentProduct.description}
                    </Typography>

                    <Typography color="textSecondary">
                        {currentProduct.category}
                    </Typography>

                    <Typography variant="h5" style={{
                        marginTop: 12,
                        color: '#172554'
                    }}>
                        {currentProduct.price}
                    </Typography>

                    <Box style={{
                        display: 'flex',
                        flexWrap: 'wrap',
                        gap: 10,
                        marginTop: 18
                    }}>
                        <Button
                            variant="contained"
                            color="secondary"
                            onClick={handleLike}
                        >
                            {liked[currentIndex] ? '❤️ Liked' : '🤍 Like'}
                            {' '}({likes[currentIndex] || 0})
                        </Button>

                        <Button
                            variant="contained"
                            style={{
                                background: '#ff4757',
                                color: 'white'
                            }}
                            onClick={handleShopNow}
                        >
                            Shop Now
                        </Button>
                    </Box>

                    {message && (
                        <Typography style={{
                            color: '#15803d',
                            marginTop: 15
                        }}>
                            {message}
                        </Typography>
                    )}
                </CardContent>
            </Card>

            <Box style={{
                display: 'flex',
                justifyContent: 'center',
                flexWrap: 'wrap',
                gap: 12
            }}>
                <Button
                    variant="contained"
                    onClick={previousReel}
                >
                    ← Previous
                </Button>

                <Button
                    variant="contained"
                    color="primary"
                    onClick={nextReel}
                >
                    Next Reel →
                </Button>
            </Box>

            <Box style={{
                textAlign: 'center',
                marginTop: 25
            }}>
                <Button
                    variant="contained"
                    onClick={handleBack}
                    style={{
                        background: '#ff4757',
                        color: 'white'
                    }}
                >
                    Back to Shopping
                </Button>
            </Box>
        </Box>
    );
};

export default Reels;




