
import db from '../database/db.js';

// Safely parse JSON values returned by MySQL.
const parseJSON = value => {
    if (typeof value !== 'string') return value || {};

    try {
        return JSON.parse(value);
    } catch {
        return value;
    }
};

// AI Shopping Assistant
export const askAI = async (request, response) => {
    try {
        const { question } = request.body;

        if (!question || !question.trim()) {
            return response.status(400).json({
                answer: 'Please enter a product question.',
                products: []
            });
        }

        // Get all products from MySQL.
        const [databaseProducts] = await db.execute(
            `SELECT
                product_id,
                url,
                detail_url,
                title,
                price,
                quantity,
                description,
                discount,
                tagline
             FROM products`
        );

        const productList = databaseProducts.map(product => ({
            id: product.product_id,
            product_id: product.product_id,
            url: product.url,
            detailUrl: product.detail_url,
            title: parseJSON(product.title),
            price: parseJSON(product.price),
            quantity: product.quantity,
            description: product.description || '',
            discount: product.discount || '',
            tagline: product.tagline || ''
        }));

        // Normalize common product-name variations.
        const normalizeText = text =>
            String(text || '')
                .toLowerCase()
                .replace(/smartwatch/g, 'smart watch')
                .replace(/headphones/g, 'headphone')
                .replace(/headset/g, 'headphone')
                .replace(/toaster/g, 'sandwich maker')
                .replace(/[^a-z0-9\s]/g, ' ')
                .replace(/\s+/g, ' ')
                .trim();

        const normalizedQuestion = normalizeText(question);

        // Detect requests to display the complete catalogue.
        const showAllProducts =
            /\b(all|every|7|seven)\b/.test(normalizedQuestion) ||
            (
                /\b(products|catalogue|catalog)\b/.test(normalizedQuestion) &&
                /\b(show|list|display|available|have)\b/.test(normalizedQuestion)
            );

        // Return all seven products when requested.
        if (showAllProducts) {
            const answer = productList.map((product, index) => {
                const name =
                    product.title?.longTitle ||
                    product.title?.shortTitle ||
                    'ShopOn Product';

                const price = product.price?.cost || 'Price unavailable';

                return (
                    `${index + 1}. ${name}\n` +
                    `Price: ₹${price}`
                );
            }).join('\n\n');

            return response.json({
                answer: `Here are all ${productList.length} products available in the ShopOn catalogue:\n\n${answer}`,
                products: productList
            });
        }

        const stopWords = [
            'the', 'and', 'for', 'from', 'with',
            'suggest', 'recommend', 'show', 'find',
            'product', 'shopon', 'please', 'good',
            'want', 'need', 'give', 'me', 'a', 'an',
            'i', 'am', 'looking', 'search', 'get',
            'buy', 'purchase', 'can', 'you', 'some',
            'of', 'is', 'it', 'my', 'to'
        ];

        const keywords = normalizedQuestion
            .split(' ')
            .filter(word =>
                word.length > 1 && !stopWords.includes(word)
            );

        if (keywords.length === 0) {
            return response.json({
                answer: 'Please tell me which product you are looking for, or ask me to show all products.',
                products: []
            });
        }

        // Match products using names, descriptions and taglines.
        const matchedProducts = productList
            .map(product => {
                const searchableText = normalizeText([
                    product.title?.longTitle,
                    product.title?.shortTitle,
                    product.description,
                    product.tagline
                ].join(' '));

                const score = keywords.reduce(
                    (total, keyword) =>
                        total + (searchableText.includes(keyword) ? 1 : 0),
                    0
                );

                return {
                    ...product,
                    score
                };
            })
            .filter(product => product.score > 0)
            .sort((a, b) => b.score - a.score);

        if (matchedProducts.length === 0) {
            return response.json({
                answer: 'Sorry, I could not find a matching product in the ShopOn catalogue. Try another product name or ask me to show all products.',
                products: []
            });
        }

        // Show up to 7 matching products.
        const recommendations = matchedProducts.slice(0, 7);

        const answer = recommendations.map((product, index) => {
            const name =
                product.title?.longTitle ||
                product.title?.shortTitle ||
                'ShopOn Product';

            const price = product.price?.cost || 'Price unavailable';
            const category = product.title?.shortTitle || 'General';

            return (
                `${index + 1}. ${name}\n` +
                `Price: ₹${price}\n` +
                `Category: ${category}`
            );
        }).join('\n\n');

        return response.json({
            answer: `Here are the matching products from ShopOn:\n\n${answer}`,
            products: recommendations.map(({ score, ...product }) => product)
        });

    } catch (error) {
        console.error('Shopping AI error:', error);

        return response.status(500).json({
            answer: 'Unable to get shopping recommendations.',
            products: []
        });
    }
};


// AI Seller Assistant
export const generateSellerContent = async (request, response) => {
    try {
        const { productName, category, features } = request.body;

        if (!productName || !productName.trim()) {
            return response.status(400).json({
                answer: 'Please enter a product name.'
            });
        }

        // Use only the seller's supplied information.
        const featureList = (features || '')
            .split(/[,;\n]+/)
            .map(feature => feature.trim().replace(/[.,;:!?]+$/, ''))
            .filter(Boolean);

        const safeFeatures = featureList.length > 0
            ? featureList
            : ['No additional features provided'];

        const title = productName.trim();

        const description =
            `Explore the ${title}` +
            (category ? ` in the ${category} category` : '') +
            `. ${featureList.length > 0
                ? `Product details: ${featureList.join(', ')}.`
                : 'Please add product features to provide more details.'}`;

        const highlights = safeFeatures
            .map((feature, index) => `${index + 1}. ${feature}`)
            .join('\n');

        const caption =
            `Discover ${title}${category ? ` in ${category}` : ''} on ShopOn! ` +
            (featureList.length > 0
                ? `Featuring ${featureList.join(' and ')}.`
                : 'Explore this product today.');

        const answer = `
AI Generated Product Content

1. Product Title:
${title}

2. Product Description:
${description}

3. Product Highlights:
${highlights}

4. Marketing Caption:
${caption}
`;

        return response.json({ answer });

    } catch (error) {
        console.error('Seller AI error:', error.message);

        return response.status(500).json({
            answer: 'Unable to generate product content. Please try again.'
        });
    }
};




