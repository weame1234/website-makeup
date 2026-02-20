"use client"

import { useState } from "react"

export default function ProductCard({ name, price, image }) {
  const [added, setAdded] = useState(false)

  const handleAdd = () => {
    setAdded(true)
    setTimeout(() => setAdded(false), 1500)
  }

  return (
    <div className="product-card">
      <div className="product-card-image-wrapper">
        <img
          src={image || "/placeholder.svg"}
          alt={name}
          className="product-card-image"
        />
      </div>
      <div className="product-card-info">
        <h3 className="product-card-name">{name}</h3>
        <p className="product-card-price">{price}</p>
        <button
          className="product-card-btn"
          onClick={handleAdd}
        >
          {added ? "Ajoute !" : "Ajouter au Panier"}
        </button>
      </div>
    </div>
  )
}
