import './OrdersPage.css'
import { Header } from '../../components/Header';
import OrderIcon from '../../assets/images/orders-favicon.png'

import axios from 'axios';
import { useEffect, useState } from 'react';

import { OrdersGrid } from './OrdersGrid';

export function OrdersPage({ cart, loadCart }) {
    const [orders, setOrders] = useState([]);
    useEffect(() => {
        const fetchOrderData = async () => {
            const response = await axios.get('/api/orders?expand=products')
            setOrders(response.data)

        }
        fetchOrderData();
    }, [])
    useEffect(() => {
        console.log(orders)
    })
    return (<>
        <title>Orders</title>
        <link rel="icon" href={OrderIcon} />
        <Header cart={cart} />
        <div className="orders-page">
            <div className="page-title">Your Orders</div>
            <OrdersGrid orders={orders} loadCart={loadCart} />

        </div>
    </>

    );
}