
import axios from 'axios';
import { useState, useEffect } from 'react';
import './CheckoutPage.css';
import { CheckoutHeader } from './CheckoutHeader';

import { OrderSummary } from './OrderSummary';
import { PaymentSummary } from './PaymentSummary';

export function CheckoutPage({ cart, loadCart }) {
    const [deliveryOptions, setDeliveryOption] = useState([]);
    const [paymentSummary, setPaymentSummary] = useState(null);
    useEffect(() => {
        const fetchCheckoutData = async () => {
            let response = await axios.get('/api/delivery-options?expand=estimatedDeliveryTime')
            setDeliveryOption(response.data)



        };
        fetchCheckoutData();
    }, [])
    useEffect(() => {
        const fetchSummaryData = async () => {
            let response = await axios.get('/api/payment-summary')
            setPaymentSummary(response.data)
        }
        fetchSummaryData();
    }, [cart])
    return (
        <>
            <title>Checkout</title>
            <CheckoutHeader cart={cart} paymentSummary={paymentSummary} />
            <div className="checkout-page">
                <div className="page-title">Review your order</div>

                <div className="checkout-grid">
                    <OrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart={loadCart} />

                    <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
                </div>
            </div></>
    );
}