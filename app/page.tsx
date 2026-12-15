"use client";

import { useMemo, useState } from "react";

const storageBase = "https://cdbbjoczekwocxezgmsw.supabase.co/storage/v1/object/public/pure-crafted/";
const products = [
  { id: 1, name: "Wines of Distinction", detail: "A considered selection from France, Italy, Australia and New Zealand.", category: "WINE COLLECTION", price: "EXPLORE THE WINES", image: storageBase + encodeURIComponent("Blanc d\u0027Arguin 2024 .jpeg") },
  { id: 2, name: "Belgian Beer Collection", detail: "Characterful Belgian classics, from refreshing blondes to rich Trappist ales.", category: "BEER COLLECTION", price: "EXPLORE THE BEERS", image: storageBase + encodeURIComponent("Duvel Beer.jpeg") },
  { id: 3, name: "The Trade Selection", detail: "Thoughtful bottle selections for restaurants, hotels, bars and retailers.", category: "FOR TRADE PARTNERS", price: "DISCOVER TRADE", image: storageBase + encodeURIComponent("Levorato Pinot Grigio .jpeg") }
];

const featured = [
  { id: 101, name: "Old World Favourites", type: "WINE COLLECTION", note: "Character, heritage and a sense of place", image: "https://images.unsplash.com/photo-1474722883778-792e7990302f?auto=format&fit=crop&w=1000&q=85" },
  { id: 102, name: "Modern Classics", type: "SPIRITS COLLECTION", note: "Timeless bottles for considered occasions", image: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=1000&q=85" }
];



export default function Home() {
  const [cart, setCart] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const cartCount = cart.length;
  const cartItems = useMemo(() => cart.reduce<Record<string, number>>((acc, item) => {
    acc[item] = (acc[item] || 0) + 1;
    return acc;
  }, {}), [cart]);

  function addToEnquiry(name: string) {
    setCart(current => [...current, name]);
    setCartOpen(true);
  }

  return (
    <main>
      <div className="announcement">A MORE CONSIDERED WAY TO DISCOVER THE EXCEPTIONAL <span>✦</span> RETAIL & TRADE ENQUIRIES WELCOME</div>
      <header className="site-header">
        <a className="wordmark" href="#" aria-label="Pure Crafted home">
          <span className="wordmark-main">PURE CRAFTED</span>
          <span className="wordmark-sub">CURATED EXCELLENCE</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#collections">Collections</a><a href="/catalogue">Catalogue</a><a href="#story">Our Story</a><a href="#trade">Trade Partners</a><a href="#contact">Contact</a>
        </nav>
        <div className="header-actions">
          <a className="trade-link" href="/catalogue">VIEW CATALOGUE</a>
          <button className="bag-button" onClick={() => setCartOpen(!cartOpen)} aria-label="Open enquiry bag">ENQUIRY BAG <span>{cartCount}</span></button>
        </div>
      </header>

      {cartOpen && <aside className="cart-panel">
        <div className="cart-heading"><div><span className="eyebrow">YOUR SELECTION</span><h3>Enquiry bag</h3></div><button className="close-button" onClick={() => setCartOpen(false)} aria-label="Close bag">×</button></div>
        {cartCount === 0 ? <p className="empty-cart">Your selection is empty. Explore our collections to begin.</p> : <><ul>{Object.entries(cartItems).map(([name, count]) => <li key={name}><span>{name}</span><b>× {count}</b></li>)}</ul><a className="button button-gold full-button" href="#contact">Send an enquiry</a></>}
        <p className="cart-note">This is an enquiry shortlist. Pricing and availability will be confirmed by our team.</p>
      </aside>}

      <section className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow gold-text">THE ART OF GOOD TASTE</p>
          <h1>Curated Excellence.<br/><em>Crafted for You.</em></h1>
          <p className="hero-copy">Discover a carefully selected portfolio of wines and Belgian beers, chosen for character, quality and the pleasure of sharing well.</p>
          <div className="hero-buttons"><a className="button button-gold" href="#collections">EXPLORE THE CATALOGUE <span>↗</span></a><a className="text-link light-link" href="#story">THE PURE CRAFTED STORY <span>→</span></a></div>
        </div>
        <div className="hero-caption"><span>01 / 03</span><span>DISCOVER THE DIFFERENCE</span><span>EST. WITH INTENTION</span></div>
      </section>

      <section className="home-proof"><div><strong>42+</strong><span>CURATED LABELS</span></div><i>✦</i><div><strong>4</strong><span>WINE REGIONS & ORIGINS</span></div><i>✦</i><div><strong>RETAIL + TRADE</strong><span>ONE CONSIDERED SELECTION</span></div></section>

      <section className="intro section-pad" id="story">
        <div className="intro-mark">P<span>✦</span>C</div>
        <div className="intro-copy"><p className="eyebrow">A POINT OF VIEW, NOT JUST A PRODUCT</p><h2>Good things are<br/><em>never ordinary.</em></h2></div>
        <div className="intro-description"><p>Pure Crafted is a Malaysia-based wine and beverage company bringing together distinctive wines and Belgian beers for customers who value quality, character and thoughtful service.</p><a className="text-link dark-link" href="#contact">GET TO KNOW US <span>→</span></a></div>
      </section>

      <section className="collections section-pad" id="collections">
        <div className="section-heading"><div><p className="eyebrow">DISCOVER PURE CRAFTED</p><h2>Explore our <em>world.</em></h2></div><p>Explore the range, discover the stories and find your next favourite.</p></div>
        <div className="collection-grid">{products.map((product, index) => <article className="collection-card" key={product.id}>
          <div className="collection-image"><img src={product.image} alt={product.name}/><span className="image-index">0{index + 1}</span><a href="#contact" className="image-arrow" aria-label={'Enquire about ' + product.name}>↗</a></div>
          <div className="collection-meta"><span>{product.category}</span><span>{product.price}</span></div><h3>{product.name}</h3><p>{product.detail}</p>
        </article>)}</div>
      </section>

      <section className="statement">
        <div className="statement-image" />
        <div className="statement-content"><p className="eyebrow gold-text">THE PURE CRAFTED STANDARD</p><h2>Selected with care.<br/><em>Shared with purpose.</em></h2><p>From a bottle worth discovering to the finishing touch on a gathering, we believe the right choice makes all the difference.</p><a className="text-link light-link" href="#trade">WORK WITH OUR TEAM <span>→</span></a></div>
      </section>

      <section className="featured section-pad">
        <div className="section-heading"><div><p className="eyebrow">A CLOSER LOOK</p><h2>Made for the <em>moment.</em></h2></div><p>Explore a few of the worlds we're bringing together.</p></div>
        <div className="featured-grid">{featured.map(item => <article className="featured-card" key={item.id}><img src={item.image} alt={item.name}/><div className="featured-overlay"><span className="eyebrow gold-text">{item.type}</span><h3>{item.name}</h3><p>{item.note}</p><button className="outline-button" onClick={() => addToEnquiry(item.name)}>ADD TO ENQUIRY <span>＋</span></button></div></article>)}</div>
      </section>

      <section className="trade-section section-pad" id="trade">
        <div className="trade-left"><p className="eyebrow gold-text">FOR OUR TRADE PARTNERS</p><h2>Good business<br/>starts with <em>good taste.</em></h2><p>We partner with restaurants, hotels, bars, retailers and distributors seeking a distinctive wine and beer portfolio, responsive service and a dependable supply relationship.</p><a className="button button-gold" href="#contact">BECOME A TRADE PARTNER <span>↗</span></a></div>
        <div className="trade-right"><div className="trade-point"><span>01</span><div><h3>Considered selection</h3><p>A curated range with quality at its centre.</p></div></div><div className="trade-point"><span>02</span><div><h3>A personal approach</h3><p>Responsive conversations and solutions shaped around your needs.</p></div></div><div className="trade-point"><span>03</span><div><h3>Built on relationships</h3><p>Partnerships designed to grow over time.</p></div></div></div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div><p className="eyebrow">START A CONVERSATION</p><h2>Let's make something<br/><em>exceptional.</em></h2><p className="contact-copy">For product enquiries, trade partnerships or simply to find out more, we'd love to hear from you.</p></div>
        <form className="contact-form" onSubmit={(e) => { e.preventDefault(); setSent(true); }}>
          <label htmlFor="contact-email">YOUR EMAIL ADDRESS</label><div className="email-row"><input id="contact-email" type="email" required placeholder="name@company.com" value={email} onChange={e => { setEmail(e.target.value); setSent(false); }}/><button type="submit" aria-label="Submit email">→</button></div>
          <p className="form-note">{sent ? "Thank you. Your email is ready for our team to follow up once contact handling is connected." : "Leave your details and our team can get in touch. This form is a front-end preview; submission will be connected in the next phase."}</p>
        </form>
      </section>

      <footer className="footer"><div className="footer-top"><a className="wordmark footer-wordmark" href="#"><span className="wordmark-main">PURE CRAFTED</span><span className="wordmark-sub">CURATED EXCELLENCE</span></a><p>Curated Excellence.<br/><em>Crafted for You.</em></p><a className="back-top" href="#">BACK TO TOP ↑</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} PURE CRAFTED SDN BHD</span><span>QUALITY · CHARACTER · CONSIDERATION</span><span>RETAIL & TRADE ENQUIRIES</span></div></footer>
    </main>
  );
}