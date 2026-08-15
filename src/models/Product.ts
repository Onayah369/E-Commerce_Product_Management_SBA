import { calculateDiscount } from "../utils/discountCalculator";
import { calculateTax } from "../utils/taxCalculator";

export class Product {
    id: number;
    title: string;
    category: string;
    price: number;
    discountPercentage: number;

    constructor(
        id: number,
        title: string,
        category: string,
        price: number,
        discountPercentage: number
    )
    
    {
        this.id = id;
        this.title = title;
        this.category = category;
        this.price = price;
        this.discountPercentage = discountPercentage;
    }

    displayDetails(): void {
        console.log(`Product: ${this.title}`);
        console.log(`Category: ${this.category}`);
        console.log(`Price: ${this.price}`);
        console.log(`Discount: ${this.discountPercentage}%`);
    }

    getPriceWithDiscount(): number {
        const discountAmount = calculateDiscount(
            this.price,
            this.discountPercentage
        );
            

        return this.price - discountAmount;
    }

    getTaxAmount(): number {
        return calculateTax(
            this.getPriceWithDiscount(),
            this.category
        );
    }
}
