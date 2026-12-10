
import React, { useEffect, useRef, useState } from 'react';
import {
    Box,
    Typography,
    Button,
    Chip
} from '@material-ui/core';
import { useDispatch } from 'react-redux';
import { addToCart } from '../redux/actions/cartActions';

const productVideos = {
    product1: '/videos/live_kettel.mp4',
    product2: '/videos/live_toster.mp4',
    product3: '/videos/live_gear.mp4',
    product4: '/videos/live_watch.mp4',
    product5: '/videos/live_dryer.mp4',
    product6: '/videos/live_fan.mp4',
    product7: '/videos/live-headphone.mp4'
};

const LiveShopping = ({ onBack }) => {
    const [products, setProducts] = useState([]);
    const [product, setProduct] = useState(null);
    const [videoError, setVideoError] = useState(false);
    const [cartMessage, setCartMessage] = useState('');
    const [voiceMessage, setVoiceMessage] = useState('');
    const [isSpeaking, setIsSpeaking] = useState(false);

    const dispatch = useDispatch();
    const videoRef = useRef(null);
    const speakingRef = useRef(false);

    useEffect(() => {
        fetch('http://localhost:8000/products')
            .then(response => {
                if (!response.ok) throw new Error('Unable to load products');
                return response.json();
            })
            .then(data => {
                if (Array.isArray(data) && data.length > 0) {
                    setProducts(data);
                    setProduct(data[0]);
                }
            })
            .catch(error => {
                console.error(error);
                setVoiceMessage('Unable to load products.');
            });

        return () => {
            speakingRef.current = false;
            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
            }
        };
    }, []);

    const getProductName = item =>
        item?.title?.longTitle ||
        item?.title?.shortTitle ||
        'Featured product';

    const getProductPrice = item => {
        const price = item?.price;

        if (typeof price === 'object' && price !== null) {
            return price.cost || price.current || price.mrp || '';
        }

        return price || '';
    };

    const getProductDescription = item => {
        const description = item?.description;

        if (typeof description === 'string' && description.trim()) {
            return description;
        }

        if (Array.isArray(description)) {
            return description.filter(value =>
                typeof value === 'string'
            ).join('. ');
        }

        if (description && typeof description === 'object') {
            return Object.values(description)
                .filter(value => typeof value === 'string')
                .join('. ');
        }

        return 'Discover this product and explore its features.';
    };

    const getProductCategory = item =>
        item?.title?.shortTitle || 'Featured product';

    const productId = product?.id ?? product?.product_id;
    const productName = getProductName(product);
    const productPrice = getProductPrice(product);
    const productDescription = getProductDescription(product);
    const productCategory = getProductCategory(product);

    const productVideo = productVideos[productId] || null;

    const sellerScript = product
        ? `Hello everyone! Welcome to ShopOn Live!

Today, I am introducing ${productName}.

${productDescription}

This product belongs to the ${productCategory} category.

The price of this product is ${productPrice || 'available on the product page'} rupees.

Please review the product details before purchasing.

Click Add to Cart if you are interested.

Thank you for shopping with ShopOn!`
        : '';

    const stopVoice = (message = 'Seller voice stopped.') => {
        speakingRef.current = false;

        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }

        setIsSpeaking(false);
        setVoiceMessage(message);
    };

    const handleSpeak = () => {
        if (!product || speakingRef.current) return;

        if (!('speechSynthesis' in window)) {
            setVoiceMessage('Speech is not supported in this browser.');
            if (videoRef.current) videoRef.current.pause();
            return;
        }

        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(sellerScript);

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
            setVoiceMessage('ShopOn AI seller is demonstrating the product!');
        };

        speech.onend = () => {
            speakingRef.current = false;
            setIsSpeaking(false);
            setVoiceMessage('Seller demonstration completed.');

            if (videoRef.current) {
                videoRef.current.pause();
            }
        };

        speech.onerror = () => {
            speakingRef.current = false;
            setIsSpeaking(false);
            setVoiceMessage('Unable to play seller voice.');

            if (videoRef.current) {
                videoRef.current.pause();
            }
        };

        window.speechSynthesis.speak(speech);
    };

    const handleVideoPause = () => {
        if (speakingRef.current) {
            stopVoice('Video paused. Seller voice stopped.');
        }
    };

    const handleProductChange = event => {
        const selectedProduct = products.find(
            item => String(item.id ?? item.product_id) === event.target.value
        );

        if (videoRef.current) {
            videoRef.current.pause();
        }

        stopVoice('Product changed. Press Play to hear the demonstration.');

        setCartMessage('');
        setVideoError(false);

        if (selectedProduct) {
            setProduct(selectedProduct);
        }
    };

    const handleAddToCart = () => {
        const id = product?.id ?? product?.product_id;

        if (!id) {
            setCartMessage('Product is not available.');
            return;
        }

        dispatch(addToCart(id, 1));
        setCartMessage('Product added to your cart!');
    };

    const handleBack = () => {
        stopVoice();

        if (videoRef.current) {
            videoRef.current.pause();
        }

        onBack();
    };

    return (
        <Box style={{
            padding: 20,
            background: '#172554',
            color: 'white',
            minHeight: '100vh'
        }}>
            <Typography variant="h4">
                🔴 ShopOn Live Shopping
            </Typography>

            <Typography style={{ marginTop: 8 }}>
                Watch product demonstrations with your ShopOn AI seller.
            </Typography>

            <Box style={{
                maxWidth: 850,
                margin: '20px auto',
                background: '#000',
                borderRadius: 12,
                overflow: 'hidden'
            }}>
                <Box style={{
                    padding: 12,
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center'
                }}>
                    <Chip
                        label="● LIVE PRODUCT DEMO"
                        style={{ background: '#dc2626', color: 'white' }}
                    />
                    <Typography>ShopOn Seller</Typography>
                </Box>

                {productVideo && !videoError ? (
                    <video
                        key={productVideo}
                        ref={videoRef}
                        controls
                        loop
                        playsInline
                        preload="metadata"
                        onPlay={handleSpeak}
                        onPause={handleVideoPause}
                        onError={() => setVideoError(true)}
                        style={{
                            width: '100%',
                            maxHeight: 450,
                            display: 'block',
                            background: '#000'
                        }}
                    >
                        <source
                            src={productVideo}
                            type="video/mp4"
                        />
                    </video>
                ) : (
                    <Typography style={{ padding: 30 }}>
                        {videoError
                            ? 'Video unavailable. Check the video filename.'
                            : 'No matching video found for this product.'}
                    </Typography>
                )}
            </Box>

            <Box style={{
                maxWidth: 850,
                margin: '20px auto',
                background: 'white',
                color: '#172554',
                padding: 20,
                borderRadius: 12
            }}>
                <Typography variant="h5">
                    🤖 ShopOn AI Seller Demonstration
                </Typography>

                <Typography variant="h6" style={{ marginTop: 15 }}>
                    {productName}
                </Typography>

                <Typography style={{ marginTop: 10 }}>
                    Category: {productCategory}
                </Typography>

                <Typography style={{ marginTop: 12, lineHeight: 1.8 }}>
                    {productDescription}
                </Typography>

                <Typography style={{
                    marginTop: 12,
                    color: 'green',
                    fontWeight: 'bold'
                }}>
                    Price: ₹{productPrice || 'Loading...'}
                </Typography>

                <Typography style={{
                    marginTop: 15,
                    color: isSpeaking ? '#15803d' : '#475569',
                    fontWeight: 'bold'
                }}>
                    {isSpeaking ? '🔊 ' : 'ℹ️ '}
                    {voiceMessage || 'Press Play to start video and seller voice.'}
                </Typography>
            </Box>

            <Box style={{
                maxWidth: 850,
                background: 'white',
                color: '#172554',
                padding: 20,
                margin: '20px auto',
                borderRadius: 8
            }}>
                <Typography variant="h5">
                    🛍️ Select Product
                </Typography>

                <select
                    value={product ? String(product.id ?? product.product_id) : ''}
                    onChange={handleProductChange}
                    style={{
                        width: '100%',
                        padding: 12,
                        marginTop: 12,
                        borderRadius: 6
                    }}
                >
                    {products.map(item => (
                        <option
                            key={item.id ?? item.product_id}
                            value={String(item.id ?? item.product_id)}
                        >
                            {getProductName(item)}
                        </option>
                    ))}
                </select>

                <Button
                    variant="contained"
                    color="primary"
                    disabled={!product}
                    onClick={handleAddToCart}
                    style={{ marginTop: 15 }}
                >
                    🛒 Add to Cart
                </Button>

                {cartMessage && (
                    <Typography style={{ color: 'green', marginTop: 12 }}>
                        {cartMessage}
                    </Typography>
                )}
            </Box>

            <Box style={{
                background: 'white',
                color: '#172554',
                padding: 20,
                marginTop: 20,
                borderRadius: 8
            }}>
                <Typography variant="h5">💬 Live Chat</Typography>
                <Typography style={{ marginTop: 10 }}>
                    Welcome to ShopOn Live!
                </Typography>
                <Typography>
                    Seller: Welcome! Check out our featured products.
                </Typography>
                <Typography>Viewer: What is the price?</Typography>
                <Typography>
                    Seller: Check the product details above!
                </Typography>
            </Box>

            <Button
                variant="contained"
                onClick={handleBack}
                style={{
                    marginTop: 20,
                    background: '#ff4757',
                    color: 'white'
                }}
            >
                Back to Shopping
            </Button>
        </Box>
    );
};

export default LiveShopping;







