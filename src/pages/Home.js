import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useProducts } from '../contexts/ProductContext';
import ProductCard from '../components/UI/ProductCard';

const Home = () => {
  const { products } = useProducts();
  const [slideIndex, setSlideIndex] = useState(0);

  const heroSlides = useMemo(() => {
    const uniqueFlavors = new Map();

    products.forEach((product) => {
      if (!uniqueFlavors.has(product.flavor) && product.size === 'Medium') {
        uniqueFlavors.set(product.flavor, product);
      }
    });

    return Array.from(uniqueFlavors.values());
  }, [products]);

  const bestSellers = useMemo(
    () => products.filter((product) => product.featured).slice(0, 4),
    [products]
  );

  const bundleProducts = useMemo(
    () =>
      ['Small', 'Medium', 'Large']
        .map((size) =>
          products.find(
            (product) => product.size === size && product.flavor === 'Cheese'
          )
        )
        .filter(Boolean),
    [products]
  );

  useEffect(() => {
    if (heroSlides.length <= 1) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setSlideIndex((current) => (current + 1) % heroSlides.length);
    }, 3500);

    return () => window.clearInterval(timer);
  }, [heroSlides]);

  const activeSlide = heroSlides[slideIndex] || products[0];

  return (
    <>
      <div className="page-label cheese">Landing Page</div>

      {activeSlide ? (
        <section className="landing-hero">
          <div className="hero-text">
            <p className="eyebrow">Freshly baked snack boxes</p>
            <h1>
              {activeSlide.flavor}
              <br />
              <span>{activeSlide.name}</span>
            </h1>
            <p>{activeSlide.description}</p>
            <div className="hero-actions">
              <Link to={`/product/${activeSlide.id}`} className="btn-primary">
                Shop Now
              </Link>
              <Link to="/products" className="btn-outline">
                Browse Menu
              </Link>
            </div>

            <div className="slide-dots">
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.id}
                  type="button"
                  className={index === slideIndex ? 'active' : ''}
                  onClick={() => setSlideIndex(index)}
                  aria-label={`Show ${slide.flavor} slide`}
                />
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className={`hero-main-plate theme-${activeSlide.theme}`}>
              <img src={activeSlide.imageUrl} alt={activeSlide.name} />
            </div>

            <div className="hero-small-imgs">
              {heroSlides.map((slide) => (
                <button
                  type="button"
                  key={slide.id}
                  className={`small-ball ${slide.theme} ${
                    slide.id === activeSlide.id ? 'active' : ''
                  }`}
                  onClick={() =>
                    setSlideIndex(heroSlides.findIndex((item) => item.id === slide.id))
                  }
                >
                  <img src={slide.imageUrl} alt={slide.flavor} />
                </button>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      <section className="flavor-banner">
        {heroSlides.map((slide) => (
          <article key={slide.id} className={`flavor-card ${slide.theme}-bg`}>
            <div className="flavor-ball">
              <img src={slide.imageUrl} alt={slide.flavor} />
            </div>
            <h3>{slide.flavor}</h3>
            <p>{slide.tagline}</p>
          </article>
        ))}
      </section>

      <section className="bundle-section">
        <h2 className="section-title">Pick Your Bundle</h2>
        <p className="section-sub">Mix and match your favorite flavors in every box.</p>

        <div className="bundle-grid">
          {bundleProducts.map((bundle) => (
            <article
              key={bundle.id}
              className={`bundle-card ${bundle.size === 'Medium' ? 'popular' : ''}`}
            >
              {bundle.size === 'Medium' ? (
                <div className="popular-badge">Most Popular</div>
              ) : null}
              <div className="size">{bundle.size} Box</div>
              <div className="count">{bundle.pieces} pieces</div>
              <div className="price">PHP {bundle.price}</div>
              <div className="flavors">{bundle.tagline}</div>
              <Link to={`/product/${bundle.id}`} className="btn-primary w100">
                Order Now
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="featured-section">
        <h2 className="section-title">Best Sellers</h2>
        <p className="section-sub">Customer favorites picked from the daily menu.</p>
        <div className="product-grid">
          {bestSellers.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className="cta-section">
        <h2>Want the full flavor lineup?</h2>
        <p>Choose a large box and serve the whole table with Banana ChezzBall favorites.</p>
        <Link to="/products" className="btn-primary">
          Explore All Products
        </Link>
      </section>
    </>
  );
};

export default Home;
