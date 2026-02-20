import ProductCard from "./product-card"

const products = [
  {
    name: "Rouge a Levres Velours",
    price: "24,90 EUR",
image: "/images/products/RougeaLevresVelours.jfif"
  },
  {
    name: "Fond de Teint Lumineux",
    price: "34,90 EUR",
image: "/images/products/FonddeTeintLumineux.jpg"
  },
  {
    name: "Mascara Volume Intense",
    price: "19,90 EUR",
image: "/images/products/MascaraVolumeIntense.jfif"
  },
  {
    name: "Blush Rose Naturel",
    price: "22,50 EUR",
image: "/images/products/BlushRoseNaturel.webp"
  },
  {
    name: "Palette Ombres a Paupieres",
    price: "39,90 EUR",
image: "/images/products/PaletteOmbresaPaupieres.webp"
  },
  {
    name: "Serum Soin Eclat",
    price: "45,00 EUR",
image: "/images/products/SerumSoinEclat.jfif"
  },
]

export default function Products() {
  return (
    <section className="products" id="produits">
      <h2 className="products-title">Nos Produits</h2>
      <p className="products-subtitle">
        {"Une selection raffinee de cosmetiques pour sublimer votre beaute au quotidien."}
      </p>
      <div className="products-grid">
        {products.map((product, index) => (
          <ProductCard
            key={index}
            name={product.name}
            price={product.price}
            image={product.image}
          />
        ))}
      </div>
    </section>
  )
}
