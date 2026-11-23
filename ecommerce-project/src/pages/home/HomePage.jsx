
import './HomePage.css';
import { Header } from '../../components/Header'
import HomeIcon from '../../assets/images/home-favicon.png'
import CheckMarkIcon from '../../assets/images/icons/checkmark.png'
//import { products } from '../../starting-code/data/products'
import axios from 'axios'
import { useEffect, useState } from 'react'
import { ProductsGrid } from './ProductsGrid';
export function HomePage({ cart }) {
    const [products, setProducts] = useState([]);

    useEffect(() => {
        axios.get('/api/products').then((response) => {
            setProducts(response.data)
        });

    }, []);


    return (
        <>
            <title>ECommerce</title>
            <link rel="icon" href={HomeIcon} />
            <Header cart={cart} />
            <div className="home-page">
                <ProductsGrid products={products} />
            </div></>)
}