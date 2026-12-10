
import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';
import {
    Box,
    Typography,
    Button,
    TextField,
    Card,
    CardContent
} from '@material-ui/core';

const AIAssistant = ({ onBack }) => {
    const [question, setQuestion] = useState('');
    const [answer, setAnswer] = useState('');
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [listening, setListening] = useState(false);
    const [voiceMessage, setVoiceMessage] = useState('');

    const recognitionRef = useRef(null);

    useEffect(() => {
        return () => {
            if (recognitionRef.current) {
                recognitionRef.current.stop();
            }

            if ('speechSynthesis' in window) {
                window.speechSynthesis.cancel();
            }
        };
    }, []);

    const askAI = async (spokenQuestion) => {
        const currentQuestion = spokenQuestion || question;

        if (!currentQuestion.trim()) {
            setAnswer('Please enter a product question.');
            return;
        }

        try {
            setLoading(true);
            setAnswer('');
            setProducts([]);
            setVoiceMessage('');

            const response = await axios.post(
                'http://localhost:8000/ai/ask',
                { question: currentQuestion }
            );

            setAnswer(
                response.data.answer || 'Here are your shopping results.'
            );

            // Supports product data returned by the backend.
            const resultProducts =
                response.data.products ||
                response.data.matches ||
                (response.data.product ? [response.data.product] : []);

            setProducts(
                Array.isArray(resultProducts) ? resultProducts : []
            );

        } catch (error) {
            console.error('AI Assistant Error:', error);

            setAnswer(
                error.response?.data?.answer ||
                error.response?.data?.message ||
                'Unable to connect to ShopOn AI. Please check the backend.'
            );
        } finally {
            setLoading(false);
        }
    };

    const startListening = () => {
        const SpeechRecognition =
            window.SpeechRecognition ||
            window.webkitSpeechRecognition;

        if (!SpeechRecognition) {
            setVoiceMessage(
                'Speech recognition is not supported. Please use Google Chrome.'
            );
            return;
        }

        if (recognitionRef.current) {
            recognitionRef.current.stop();
        }

        const recognition = new SpeechRecognition();

        recognition.lang = 'en-IN';
        recognition.continuous = false;
        recognition.interimResults = false;

        recognition.onstart = () => {
            setListening(true);
            setVoiceMessage('Listening... Speak your product requirement.');
        };

        recognition.onresult = (event) => {
            const spokenText = event.results[0][0].transcript;

            setQuestion(spokenText);
            setVoiceMessage(`You asked: ${spokenText}`);

            askAI(spokenText);
        };

        recognition.onerror = (event) => {
            setVoiceMessage(
                event.error === 'not-allowed'
                    ? 'Please allow microphone access in your browser.'
                    : 'Could not recognize your voice. Please try again.'
            );
        };

        recognition.onend = () => {
            setListening(false);
        };

        recognitionRef.current = recognition;
        recognition.start();
    };

    const stopListening = () => {
        if (recognitionRef.current) {
            recognitionRef.current.stop();
        }

        setListening(false);
    };

    const speakAnswer = () => {
        if (!answer || !('speechSynthesis' in window)) {
            setVoiceMessage('Voice playback is not available.');
            return;
        }

        window.speechSynthesis.cancel();

        const speech = new SpeechSynthesisUtterance(answer);
        speech.lang = 'en-IN';
        speech.rate = 0.95;

        window.speechSynthesis.speak(speech);
        setVoiceMessage('ShopOn AI is speaking...');
    };

    const getProductName = (item) =>
        item.title?.longTitle ||
        item.title?.shortTitle ||
        item.title ||
        'ShopOn Product';

    const getProductImage = (item) =>
        item.url || item.image || item.imageUrl || '';

    const getProductPrice = (item) => {
        if (typeof item.price === 'object' && item.price !== null) {
            return item.price.cost || item.price.current || '';
        }

        return item.price || '';
    };

    const getOriginalPrice = (item) => {
        if (typeof item.price === 'object' && item.price !== null) {
            return item.price.mrp || '';
        }

        return '';
    };

    const getDescription = (item) =>
        typeof item.description === 'string'
            ? item.description
            : 'Explore this product on ShopOn.';

    return (
        <Box style={{
            padding: 25,
            background: '#172554',
            color: 'white',
            minHeight: '100vh'
        }}>
            <Typography variant="h4">
                🤖 ShopOn AI Assistant
            </Typography>

            <Typography style={{ marginTop: 8 }}>
                Your smart shopping assistant. Ask by typing or speaking!
            </Typography>

            <Box style={{
                background: 'white',
                color: '#172554',
                padding: 20,
                marginTop: 25,
                borderRadius: 8
            }}>
                <Typography variant="h6">
                    How can I help you shop today?
                </Typography>

                <TextField
                    fullWidth
                    variant="outlined"
                    placeholder="Example: I need a smartwatch"
                    value={question}
                    onChange={(e) => setQuestion(e.target.value)}
                    onKeyPress={(e) => {
                        if (e.key === 'Enter') {
                            askAI();
                        }
                    }}
                    style={{ marginTop: 20 }}
                />

                <Box style={{
                    display: 'flex',
                    gap: 10,
                    flexWrap: 'wrap',
                    marginTop: 15
                }}>
                    <Button
                        variant="contained"
                        color="primary"
                        onClick={() => askAI()}
                        disabled={loading}
                    >
                        {loading ? 'Thinking...' : 'Ask AI'}
                    </Button>

                    <Button
                        variant="contained"
                        color={listening ? 'secondary' : 'default'}
                        onClick={listening ? stopListening : startListening}
                    >
                        {listening ? 'Stop Listening' : '🎤 Ask by Voice'}
                    </Button>
                </Box>

                {voiceMessage && (
                    <Typography style={{
                        marginTop: 12,
                        color: '#2563eb'
                    }}>
                        {voiceMessage}
                    </Typography>
                )}

                {answer && (
                    <Box style={{
                        marginTop: 20,
                        padding: 15,
                        background: '#f1f5f9',
                        borderRadius: 8,
                        whiteSpace: 'pre-line'
                    }}>
                        <Typography variant="h6">
                            🤖 ShopOn AI Response
                        </Typography>

                        <Typography style={{ marginTop: 10 }}>
                            {answer}
                        </Typography>

                        <Button
                            variant="outlined"
                            color="primary"
                            onClick={speakAnswer}
                            style={{ marginTop: 12 }}
                        >
                            🔊 Listen to Answer
                        </Button>
                    </Box>
                )}

                {products.length > 0 && (
                    <Box style={{ marginTop: 25 }}>
                        <Typography variant="h6">
                            🛍️ Recommended Products
                        </Typography>

                        {products.map((item, index) => (
                            <Card
                                key={item.id || item.product_id || index}
                                style={{ marginTop: 15 }}
                            >
                                <CardContent>
                                    {getProductImage(item) && (
                                        <img
                                            src={getProductImage(item)}
                                            alt={getProductName(item)}
                                            style={{
                                                width: '100%',
                                                maxWidth: 180,
                                                height: 160,
                                                objectFit: 'contain'
                                            }}
                                        />
                                    )}

                                    <Typography variant="h6">
                                        {getProductName(item)}
                                    </Typography>

                                    <Typography style={{
                                        color: '#15803d',
                                        fontWeight: 'bold',
                                        marginTop: 8
                                    }}>
                                        Price: ₹{getProductPrice(item)}
                                    </Typography>

                                    {getOriginalPrice(item) && (
                                        <Typography color="textSecondary">
                                            Original Price: ₹{getOriginalPrice(item)}
                                        </Typography>
                                    )}

                                    {item.price?.discount && (
                                        <Typography style={{ color: '#dc2626' }}>
                                            Discount: {item.price.discount}
                                        </Typography>
                                    )}

                                    <Typography style={{
                                        marginTop: 10,
                                        lineHeight: 1.6
                                    }}>
                                        {getDescription(item)}
                                    </Typography>
                                </CardContent>
                            </Card>
                        ))}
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
                onClick={() => {
                    window.speechSynthesis?.cancel();
                    onBack();
                }}
            >
                Back to Shopping
            </Button>
        </Box>
    );
};

export default AIAssistant;


