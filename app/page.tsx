"use client";
import React from "react";
const products = [
  {
    id: 1,
    name: "Leather Backpack",
    price: 1499,
    image: "https://images.pexels.com/photos/3642708/pexels-photo-3642708.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 2,
    name: "Laptop Bag",
    price: 1999,
    image: "https://images.pexels.com/photos/1342609/pexels-photo-1342609.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 3,
    name: "Travel Duffel",
    price: 2499,
    image: "https://images.pexels.com/photos/1598505/pexels-photo-1598505.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 4,
    name: "Handbag",
    price: 999,
    image: "https://images.pexels.com/photos/298863/pexels-photo-298863.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 5,
    name: "Gym Bag",
    price: 1299,
    image: "https://images.pexels.com/photos/374574/pexels-photo-374574.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
  {
    id: 6,
    name: "Office Tote",
    price: 1599,
    image: "https://images.pexels.com/photos/167703/pexels-photo-167703.jpeg?auto=compress&cs=tinysrgb&w=400",
  },
];

export default function ProductList() {
  return (
    <main className="container">
      <h1 className="title">Our Products</h1>
      <div className="product-grid">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <img
              src={product.image}
              alt={product.name}
              className="product-img"
            />
            <h2 className="product-name">{product.name}</h2>
            <p className="product-price">₹{product.price}</p>
            <button className="add-btn">Add to Cart</button>
          </div>
        ))}
      </div>
    </main>
  );
}