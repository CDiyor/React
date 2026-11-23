import { HomePage } from './pages/HomePage'
import { CheckoutPage } from './pages/checkout/CheckoutPage'
import './App.css'
import { Routes, Route } from 'react-router'
import { OrdersPage } from './pages/OrdersPage'
import { TrackingPage } from './pages/TrackingPage'
import { NotFoundPage } from './pages/NotFoundPage'
function App() {


  return (
    <>
      <Routes>

        <Route index element={<HomePage />} />

        <Route path="tracking" element={<TrackingPage />} />
        <Route path="checkout" element={<CheckoutPage />} />
        <Route path="orders" element={<OrdersPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>

    </>
  )
}

export default App
