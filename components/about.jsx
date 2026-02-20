export default function About() {
  return (
    <section className="about" id="a-propos">
      <div className="about-inner">
        <h2 className="about-title">Notre Histoire</h2>
        <p className="about-text">
          {"Chez Glow Beaute, nous croyons que chaque femme merite de se sentir belle et confiante. Fondee a Paris, notre marque allie le savoir-faire francais a des ingredients naturels soigneusement selectionnes. Chaque produit est concu pour sublimer votre beaute naturelle tout en prenant soin de votre peau."}
        </p>
        <div className="about-values">
          <div className="about-value">
            <span className="about-value-icon" role="img" aria-label="Feuille">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#c27a7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17 8C8 10 5.9 16.17 3.82 21.34l1.89.66L7 18" />
                <path d="M12.73 2.04A10 10 0 0 1 21 11a1.74 1.74 0 0 1-2 2H14a3 3 0 0 0-3 3v1a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-1a9 9 0 0 1 5.73-14.96z" />
              </svg>
            </span>
            <h3>Naturel</h3>
            <p>{"Des ingredients d'origine naturelle, respectueux de votre peau et de l'environnement."}</p>
          </div>
          <div className="about-value">
            <span className="about-value-icon" role="img" aria-label="Coeur">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#c27a7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </span>
            <h3>{"Fait avec Amour"}</h3>
            <p>{"Chaque produit est elabore avec passion et attention aux details par nos artisans."}</p>
          </div>
          <div className="about-value">
            <span className="about-value-icon" role="img" aria-label="Etoile">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#c27a7a" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            </span>
            <h3>{"Qualite Premium"}</h3>
            <p>{"Des formules testees dermatologiquement pour des resultats visibles et durables."}</p>
          </div>
        </div>
      </div>
    </section>
  )
}
