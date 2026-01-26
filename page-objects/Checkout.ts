// Checkout page object model for e-commerce testing
export class Checkout {
    private url: string;
    private timeout: number;

    constructor(url: string) {
        this.url = url;
        this.timeout = 5000;
    }

    async navigateTo() {
        console.log('Navigating to checkout page...');
    }

    async fillShippingInfo(name: string, address: string, city: string) {
        console.log('Filling shipping information');
        const fullAddress = `${name}, ${address}, ${city}`;
        return fullAddress;
    }

    async selectPaymentMethod(method: string) {
        const validMethods = ['credit_card', 'paypal', 'debit_card'];
        if (!validMethods.includes(method)) {
            throw new Error('Invalid payment method');
        }
        console.log(`Selected payment method: ${method}`);
    }

    async completeOrder() {
        console.log('Order completed successfully');
        return true;
    }

    getTimeout() {
        return this.timeout;
    }
}
