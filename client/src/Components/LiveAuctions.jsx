
import React, { useState, useEffect } from 'react';
import {
    Box,
    Typography,
    Button,
    Grid,
    Card,
    CardContent,
    Chip
} from '@material-ui/core';

const auctionProducts = [
    {
        id: 'product1',
        name: 'Pigeon Electric Kettle',
        category: 'Home & Kitchen',
        video: '/videos/live_kettel.mp4'
    },
    {
        id: 'product2',
        name: 'Flipkart SmartBuy Sandwich Maker',
        category: 'Sandwich Makers',
        video: '/videos/live_toster.mp4'
    },
    {
        id: 'product3',
        name: 'AJRO DEAL Resistance Tube',
        category: 'Fitness Gear',
        video: '/videos/live_gear.mp4'
    },
    {
        id: 'product4',
        name: 'Molife Sense 500 Smartwatch',
        category: 'Smart Watches',
        video: '/videos/live_watch.mp4'
    },
    {
        id: 'product5',
        name: 'Nova Professional Hair Dryer',
        category: 'Personal Care',
        video: '/videos/live_dryer.mp4'
    },
    {
        id: 'product6',
        name: 'Portable Table Fan',
        category: 'Home Appliances',
        video: '/videos/live_fan.mp4'
    },
    {
        id: 'product7',
        name: 'boAt Rockerz 235v2 Headphones',
        category: 'Audio',
        video: '/videos/live-headphone.mp4'
    }
];

const LiveAuctions = ({ onBack }) => {
    const [points, setPoints] = useState(100);
    const [highestBid, setHighestBid] = useState(500);
    const [timeLeft, setTimeLeft] = useState(120);
    const [bidCount, setBidCount] = useState(0);
    const [message, setMessage] = useState('');
    const [selectedProduct, setSelectedProduct] = useState(
        auctionProducts[3]
    );
    const [videoError, setVideoError] = useState(false);

    useEffect(() => {
        if (timeLeft <= 0) return;

        const timer = setInterval(() => {
            setTimeLeft(previous => Math.max(previous - 1, 0));
        }, 1000);

        return () => clearInterval(timer);
    }, [timeLeft]);

    const placeBid = () => {
        if (points < 10 || timeLeft <= 0) return;

        setHighestBid(previous => previous + 100);
        setPoints(previous => previous - 10);
        setBidCount(previous => previous + 1);
        setMessage('Your demo bid was placed successfully!');
    };

    const handleProductChange = event => {
        const selected = auctionProducts.find(
            item => item.id === event.target.value
        );

        if (selected) {
            setSelectedProduct(selected);

            // Start a fresh demo auction for the selected product.
            setHighestBid(500);
            setTimeLeft(120);
            setBidCount(0);
            setMessage('');
            setVideoError(false);
        }
    };

    const formatTime = () => {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;

        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    };

    return (
        <Box style={{
            padding: 25,
            background: '#f1f5f9',
            minHeight: '100vh'
        }}>
            <Box style={{
                background: '#172554',
                color: 'white',
                padding: 22,
                borderRadius: 10
            }}>
                <Typography variant="h4">
                    ⚡ ShopOn Live Auctions
                </Typography>

                <Typography>
                    Discover products and participate in demo auctions.
                </Typography>

                <Box style={{ marginTop: 12 }}>
                    <Chip
                        label="● LIVE DEMO"
                        style={{
                            background: '#dc2626',
                            color: 'white'
                        }}
                    />
                </Box>
            </Box>

            <Box style={{
                background: 'white',
                padding: 20,
                borderRadius: 12,
                marginTop: 20
            }}>
                <Typography variant="h6">
                    🛍️ Select Auction Product
                </Typography>

                <select
                    value={selectedProduct.id}
                    onChange={handleProductChange}
                    style={{
                        width: '100%',
                        padding: 12,
                        marginTop: 12,
                        borderRadius: 6,
                        border: '1px solid #cbd5e1',
                        fontSize: 16
                    }}
                >
                    {auctionProducts.map(item => (
                        <option key={item.id} value={item.id}>
                            {item.name}
                        </option>
                    ))}
                </select>
            </Box>

            <Grid container spacing={3} style={{ marginTop: 5 }}>
                <Grid item xs={12} md={8}>
                    <Card style={{ borderRadius: 12 }}>
                        <Box style={{
                            background: '#dbeafe',
                            padding: 15,
                            textAlign: 'center'
                        }}>
                            <Chip
                                label="🔴 AUCTION VIDEO"
                                style={{
                                    background: '#dc2626',
                                    color: 'white',
                                    marginBottom: 12
                                }}
                            />

                            {!videoError ? (
                                <video
                                    key={selectedProduct.video}
                                    autoPlay
                                    muted
                                    loop
                                    playsInline
                                    preload="metadata"
                                    onError={() => setVideoError(true)}
                                    onVolumeChange={event => {
                                        if (!event.currentTarget.muted) {
                                            event.currentTarget.muted = true;
                                        }
                                    }}
                                    style={{
                                        width: '100%',
                                        maxHeight: 430,
                                        display: 'block',
                                        background: '#000',
                                        borderRadius: 8
                                    }}
                                >
                                    <source
                                        src={selectedProduct.video}
                                        type="video/mp4"
                                    />
                                </video>
                            ) : (
                                <Typography style={{
                                    padding: 35,
                                    color: '#dc2626'
                                }}>
                                    Video unavailable. Please check the video filename.
                                </Typography>
                            )}

                            <Typography variant="h5" style={{
                                marginTop: 15,
                                fontWeight: 'bold'
                            }}>
                                {selectedProduct.name}
                            </Typography>

                            <Typography color="textSecondary">
                                {selectedProduct.category}
                            </Typography>

                            <Typography color="textSecondary">
                                Featured Auction Product
                            </Typography>
                        </Box>

                        <CardContent>
                            <Typography variant="h5" color="primary">
                                Current Highest Bid: ₹{highestBid}
                            </Typography>

                            <Typography style={{ marginTop: 12 }}>
                                Auction Time Remaining: {formatTime()}
                            </Typography>

                            <Typography style={{ marginTop: 8 }}>
                                Total Demo Bids: {bidCount}
                            </Typography>

                            <Button
                                variant="contained"
                                color="primary"
                                fullWidth
                                disabled={points < 10 || timeLeft <= 0}
                                onClick={placeBid}
                                style={{ marginTop: 20 }}
                            >
                                Place Demo Bid (+₹100)
                            </Button>

                            {timeLeft <= 0 && (
                                <Typography style={{
                                    color: '#dc2626',
                                    marginTop: 12
                                }}>
                                    Auction ended!
                                </Typography>
                            )}

                            {message && (
                                <Typography style={{
                                    color: '#15803d',
                                    marginTop: 12
                                }}>
                                    {message}
                                </Typography>
                            )}
                        </CardContent>
                    </Card>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Card style={{ borderRadius: 12 }}>
                        <CardContent>
                            <Typography variant="h6">
                                Your Auction Wallet
                            </Typography>

                            <Typography variant="h3" style={{
                                color: '#172554',
                                marginTop: 12
                            }}>
                                {points}
                            </Typography>

                            <Typography color="textSecondary">
                                Demo Points
                            </Typography>

                            <Typography style={{ marginTop: 20 }}>
                                Each demo bid uses 10 points.
                            </Typography>

                            <Typography style={{ marginTop: 12 }}>
                                Your bids: {bidCount}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            <Button
                variant="contained"
                onClick={onBack}
                style={{
                    marginTop: 25,
                    background: '#ff4757',
                    color: 'white'
                }}
            >
                Back to Shopping
            </Button>
        </Box>
    );
};

export default LiveAuctions;


