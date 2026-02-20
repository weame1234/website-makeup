export default function Hero() {
  return (
    <section className="hero" id="accueil">
      <img
        src="/images/hero.png"
        alt="Collection de produits de beaute Glow Beaute"
        className="hero-image"
      />
      <div className="hero-overlay">
        <h1>{"Decouvrez Votre Eclat"}</h1>
        <p>
          {"Sublimez votre beaute naturelle avec notre collection exclusive de cosmetiques haut de gamme. Des formules raffinees pour un eclat incomparable."}
        </p>
        <a href="#produits" className="hero-btn">
          Decouvrir la Collection
        </a>
      </div>
    </section>
  )
}
