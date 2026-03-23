import ProductCard from "../components/ProductCard"
import { getProducts } from "../data/products"
import { Link } from "react-router-dom"

export default function Home () {
    const products = getProducts()
    return (
        <div className="page">
        <div className="home-hero">
            <h1 className="home-title">Welcome to ShopHub</h1>
            <p className="home-subtitle">Discover Amazing Products at Great Pricing</p>
        </div>
        <div className="container">
            <h2 className="page-title">Our Products</h2>
            <div className="products-grid">
                {products.map((product)=> {
                    return (
                        <ProductCard product={product} key={product.id}/>
                    )
                })}

            </div>
        </div>
        </div>
    )
}