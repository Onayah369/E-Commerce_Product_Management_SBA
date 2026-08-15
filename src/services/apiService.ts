import { Product } from "../models/Product";
import { ApiError} from "../utils/errorHandler";


interface ApiProduct {
    id: number;
    title: string;
    category: string;
    price: number;
    discountPercentage: number;
}


interface ProductResponse {
    products: ApiProduct[];
    total: number;
    skip: number;
    limit: number;
}

export async function fetchProducts() {
    try {
        const response = await fetch("https://dummyjson.com/products");
            if (!response.ok) {
                throw new ApiError(
                    "Failed to fetch products",
                    response.status 
                );
            }

    const data: ProductResponse = await response.json();

    const products = data.products.map(
        (product) =>
            new Product(
                product.id,
                product.title,
                product.category,
                product.price,
                product.discountPercentage
            )
    );

    return products;
    } catch (error) {
        if (error instanceof ApiError) {
            throw error;
        }
        
        throw new ApiError("An unexpected error occurred", 500);
    }
}