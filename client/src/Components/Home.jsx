
import { Box, makeStyles } from '@material-ui/core';
import NavBar from './Home/NarBar';
import Banner from './Home/Banner';
import MidSlide from './Home/MidSlide';
import MidSection from './Home/MidSection';
import Slide from './Home/Slide';
import React, { useEffect, useState } from 'react';
import LiveShopping from './LiveShopping';
import { useSelector, useDispatch } from 'react-redux';
import { getProducts as listProducts } from '../redux/actions/productActions';
import LiveAuctions from './LiveAuctions';
import Reels from './Reels';
import AIAssistant from './AIAssistant';
import AIRecommendations from './AIRecommendations';
import AISellerAssistant from './AISellerAssistant';

const useStyle = makeStyles({
    component: {
        padding: 10,
        background: '#F2F2F2'
    }
});

const Home = () => {
    const classes = useStyle();

    const getProducts = useSelector(state => state.getProducts);
    const { products = [] } = getProducts;

    const [showLiveShopping, setShowLiveShopping] = useState(false);
    const [showLiveAuctions, setShowLiveAuctions] = useState(false);
    const [showReels, setShowReels] = useState(false);
    const [showAIAssistant, setShowAIAssistant] = useState(false);
    const [showAIRecommendations, setShowAIRecommendations] = useState(false);
    const [showAISellerAssistant, setShowAISellerAssistant] = useState(false);

    const dispatch = useDispatch();

    useEffect(() => {
        dispatch(listProducts());
    }, [dispatch]);

    if (showLiveShopping) {
        return <LiveShopping onBack={() => setShowLiveShopping(false)} />;
    }

    if (showLiveAuctions) {
        return <LiveAuctions onBack={() => setShowLiveAuctions(false)} />;
    }

    if (showReels) {
        return <Reels onBack={() => setShowReels(false)} />;
    }

    if (showAIAssistant) {
        return <AIAssistant onBack={() => setShowAIAssistant(false)} />;
    }

    if (showAIRecommendations) {
        return <AIRecommendations onBack={() => setShowAIRecommendations(false)} />;
    }

    if (showAISellerAssistant) {
        return (
            <AISellerAssistant
                onBack={() => setShowAISellerAssistant(false)}
            />
        );
    }

    return (
        <>
            <NavBar />

            <Box style={{
                display: 'flex',
                flexDirection: 'row',
                gap: '12px',
                overflowX: 'auto',
                padding: '10px 0',
                marginBottom: '15px'
            }}>

                <Box style={{
                    flex: '0 0 220px',
                    background: '#172554',
                    color: 'white',
                    padding: '20px',
                    borderRadius: '8px'
                }}>
                    <h3>🔴 ShopOn Live</h3>
                    <p>Watch live demos and interact with sellers.</p>
                    <button onClick={() => setShowLiveShopping(true)}>
                        Watch Live
                    </button>
                </Box>

                <Box style={{
                    flex: '0 0 220px',
                    background: '#ffffff',
                    padding: '20px',
                    borderRadius: '8px'
                }}>
                    <h3>⚡ Live Auctions</h3>
                    <p>Discover products and join demo auctions.</p>
                    <button onClick={() => setShowLiveAuctions(true)}>
                        Explore Auctions
                    </button>
                </Box>

                <Box style={{
                    flex: '0 0 220px',
                    background: '#eef2ff',
                    padding: '20px',
                    borderRadius: '8px'
                }}>
                    <h3>🎬 ShopOn Reels</h3>
                    <p>Discover trending products through videos.</p>
                    <button onClick={() => setShowReels(true)}>
                        Explore Reels
                    </button>
                </Box>

                <Box style={{
                    flex: '0 0 220px',
                    background: '#ffffff',
                    padding: '20px',
                    borderRadius: '8px',
                    border: '1px solid #ddd'
                }}>
                    <h3>🤖 AI Assistant</h3>
                    <p>Get help discovering products and deals.</p>
                    <button onClick={() => setShowAIAssistant(true)}>
                        Ask AI
                    </button>
                </Box>

                <Box style={{
                    flex: '0 0 220px',
                    background: '#eef2ff',
                    padding: '20px',
                    borderRadius: '8px'
                }}>
                    <h3>✨ AI Picks</h3>
                    <p>Discover recommended products.</p>
                    <button onClick={() => setShowAIRecommendations(true)}>
                        View Picks
                    </button>
                </Box>

                <Box style={{
                    flex: '0 0 220px',
                    background: '#172554',
                    color: 'white',
                    padding: '20px',
                    borderRadius: '8px'
                }}>
                    <h3>🛍️ AI Seller Assistant</h3>
                    <p>Create attractive product descriptions with AI.</p>
                    <button onClick={() => setShowAISellerAssistant(true)}>
                        Open Seller AI
                    </button>
                </Box>

            </Box>

            <Box className={classes.component}>
                <Banner />
                <MidSlide products={products} />
                <MidSection />

                <Slide
                    data={products}
                    title="Discounts for You"
                    timer={false}
                    multi={true}
                />

                <Slide
                    data={products}
                    title="Suggested Items"
                    timer={false}
                    multi={true}
                />

                <Slide
                    data={products}
                    title="Top Selection"
                    timer={false}
                    multi={true}
                />

                <Slide
                    data={products}
                    title="Recommended Items"
                    timer={false}
                    multi={true}
                />
            </Box>
        </>
    );
};

export default Home;

