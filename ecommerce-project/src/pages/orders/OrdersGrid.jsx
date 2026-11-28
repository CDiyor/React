

import { OrderHeader } from './OrderHeader'
import { OrderDetail } from './OrderDetail'
import './OrdersPage.css'

export function OrdersGrid({ orders }) {
    return (<div className="orders-grid">
        {orders.map((order) => {
            return (
                <><div key={order.id} className="order-container">
                    <OrderHeader order={order} />
                    <OrderDetail order={order} />

                </div></>
            )
        })}



    </div>)
}