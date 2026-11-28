import './CheckoutHeader.css'
import { Link } from 'react-router'
import CheckOutLockIcon from '../../assets/images/icons/checkout-lock-icon.png'

export function CheckoutHeader({ cart, paymentSummary }) {

    return (<>
        <div className="checkout-header">
            <div className="header-content">
                <div className="checkout-header-left-section">
                    <Link to="/">
                        <img className="logo" src="images/logo.png" />
                        <img className="mobile-logo" src={CheckOutLockIcon} />
                    </Link>
                </div>

                <div className="checkout-header-middle-section">
                    Checkout (<a className="return-to-home-link"
                        href="/">{paymentSummary && paymentSummary.totalItems} items </a>)
                </div>

                <div className="checkout-header-right-section">
                    <img src="images/icons/checkout-lock-icon.png" />
                </div>
            </div>
        </div>
    </>);

}


