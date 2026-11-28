import { useState } from "react";
import { formatMoney } from "../../utils/money";
import axios from 'axios'
export function CartItemDetails({ cartItem, loadCart }) {
    const [isBeingUpdated, setIsBeingUpdated] = useState(false);
    const [quantity, setQuantity] = useState(cartItem.quantity);
    const deleteCartItem = async () => {
        await axios.delete(`/api/cart-items/${cartItem.productId}`);
        await loadCart();
    }
    const showUpdateInput = () => {
        isBeingUpdated ? setIsBeingUpdated(false) : setIsBeingUpdated(true)
        loadCart();
    }
    const updateItemQuantity = (event) => {
        const quantitySelected = Number(event.target.value);
        setQuantity(quantitySelected)
    }

    const udpateCart = async () => {
        if (isBeingUpdated) {
            await axios.put(`/api/cart-items/${cartItem.productId}`, {
                quantity
            });
            setIsBeingUpdated(false);

            loadCart();
        } else {
            setIsBeingUpdated(true)
        }
    }

    return (<><img className="product-image"
        src={cartItem.product.image} />

        <div className="cart-item-details">
            <div className="product-name">
                {cartItem.product.name}
            </div>
            <div className="product-price">
                {formatMoney(cartItem.product.priceCents)}
            </div>
            <div className="product-quantity">
                <span>
                    Quantity: <span className="quantity-label">{cartItem.quantity}</span>
                </span>
                {isBeingUpdated && (<input type="text" className="update-input" value={quantity} onChange={updateItemQuantity} onKeyDown={(event) => {
                    if (event.key === 'Escape') {
                        showUpdateInput();
                    } else if (event.key === 'Enter') {
                        udpateCart();
                    }
                }} />)}

                <span className="update-quantity-link link-primary" onClick={udpateCart}>
                    Update
                </span>
                <span className="delete-quantity-link link-primary" onClick={deleteCartItem}>
                    Delete
                </span>
            </div>
        </div></>)
}