import { useEffect, useState } from "react";
import { Header } from "../components/Header"
import './TrackingPage.css'
import { useParams } from 'react-router'
import axios from "axios";
import dayjs from 'dayjs'
export function TrackingPage({ cart }) {

    const { orderId, productId } = useParams();
    const [order, setOrder] = useState(null);
    const [products, setProducts] = useState(null);

    //if (!order) { return null; }
    useEffect(() => {
        const fetchTrackingOrder = async () => {
            const response = await axios.get(`/api/orders/${orderId}?expand=products`)
            setOrder(response.data)
            setProducts(response.data.products);
            console.log(response.data)
            console.log(response.data.products)

        }

        fetchTrackingOrder();
    }, [orderId])

    if (!order) {
        return null;
    }

    const orderProduct = order.products.find((orderProduct) => {
        return orderProduct.productId === productId
    })

    const totalDeliveryTimeMs = orderProduct.estimatedDeliveryTimeMs - order.orderTimeMs;
    const timePassedMs = dayjs().valueOf() - order.orderTimeMs;

    let deliveryPercent = (timePassedMs / totalDeliveryTimeMs) * 100;

    if (deliveryPercent > 100) {
        deliveryPercent = 100;
    }
    let isPreparing;
    let isShipped;
    let isDelivered;
    if (deliveryPercent < 33) {
        isPreparing = true;
    } else if (deliveryPercent <= 33) {
        isShipped = true;
    } else {
        isDelivered = true;
    }
    console.log({ isPreparing, isShipped, isDelivered })
    return (<>
        <Header cart={cart} />
        <div className="tracking-page">
            <div className="order-tracking">
                <a className="back-to-orders-link link-primary" href="/orders">
                    View all orders
                </a>

                <div className="delivery-date"></div>
                {products?.length > 0 && products.map((orderItem) => {
                    const selectedOrderItem = products.find((orderSearch) => {
                        return orderSearch.productId === orderItem.productId;
                    })
                    return (<> <div key={selectedOrderItem.product.id} className="product-info">
                        {selectedOrderItem.product.name}
                    </div>

                        <div className="product-info">Quantity: {selectedOrderItem.quantity}</div>

                        <img
                            className="product-image"
                            src={selectedOrderItem.product.image}
                        /></>)
                })}



                <div className="progress-labels-container">
                    <div className={`progress-label ${isPreparing && 'current-status'}`}>Preparing</div>
                    <div className={`progress-label ${isShipped && 'current-status'}`}>Shipped</div>
                    <div className={`progress-label ${isDelivered && 'current-status'}`}>Delivered</div>
                </div>

                <div className="progress-bar-container">
                    <div className="progress-bar" style={{ width: `${deliveryPercent}%` }}></div>
                </div>
            </div>
        </div></>)
}