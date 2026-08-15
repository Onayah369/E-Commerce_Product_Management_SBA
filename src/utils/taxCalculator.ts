export function calculateTax(
    price: number,
    category: string
): number {
    
    let taxRate: number;

    if (category === "groceries") {
        taxRate = 0.03;
    } else {
        taxRate = 0.0475;
    }

    const taxAmount = price * taxRate;

    return taxAmount;
}