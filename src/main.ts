import { fetchProducts } from "./services/apiService";
import { ApiError } from "./utils/errorHandler";

async function main() {
    try {
      const products = await fetchProducts();
    
    for (const product of products) {
      product.displayDetails();

      const discountedPrice = product.getPriceWithDiscount();
      console.log(`Discounted Price: $${discountedPrice.toFixed(2)}`);

      const tax = product.getTaxAmount();
      console.log(`Tax: $${tax.toFixed(2)}`);

      const finalPrice = discountedPrice + tax;
      console.log(`Final Price: $${finalPrice.toFixed(2)}`);  
      }
    } catch (error) {
      if (error instanceof ApiError) {
        console.error(
          `Error ${error.statusCode}: ${error.message}`
        );
      } else {
        console.error("An unexpected error occured.");
      }
    }
}

main();