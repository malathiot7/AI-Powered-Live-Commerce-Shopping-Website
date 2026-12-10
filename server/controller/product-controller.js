import Product from '../model/productschema.js';

export const getProducts = async (request, response) => {
    try {
        const products = await Product.findAll();
        return response.json(products);
    } catch (error) {
        console.error('Error fetching products:', error);
        return response.status(500).json({
            message: 'Unable to fetch products'
        });
    }
};

export const getProductById = async (request, response) => {
    try {
        const product = await Product.findById(request.params.id);

        if (!product) {
            return response.status(404).json({
                message: 'Product not found'
            });
        }

        return response.json(product);
    } catch (error) {
        console.error('Error fetching product:', error);
        return response.status(500).json({
            message: 'Unable to fetch product'
        });
    }
};
