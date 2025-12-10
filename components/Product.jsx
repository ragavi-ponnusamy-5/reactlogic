import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { products } from "../utils/api"

export default function Product() {
  const { id } = useParams();
  const product = products.find(p => p.id === Number(id));

  if (!product) return <p>Product not found</p>;

  return (
    <div>
      <h2>{product.name}</h2>
      <p><b>₹{product.price}</b></p>
      <p>{product.category}</p>

      <img 
        src={product.img} 
        alt={product.name} 
        width="300px"
      />
      <Link to={`/buynow/${product.id}`}><br/>
      <button>Buy Now </button>
      </Link>

      <hr />
    </div>
  );
}
