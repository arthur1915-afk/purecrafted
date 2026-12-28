"use client";

import { useMemo, useState } from "react";

const storageBase = "https://cdbbjoczekwocxezgmsw.supabase.co/storage/v1/object/public/pure-crafted/";
const products = [
  { id: 1, name: "Wines of Distinction", detail: "A considered selection from France, Italy, Australia and New Zealand.", category: "WINE COLLECTION", price: "EXPLORE THE WINES", image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1400&q=90" },
  { id: 2, name: "Belgian Beer Collection", detail: "Characterful Belgian classics, from refreshing blondes to rich Trappist ales.", category: "BEER COLLECTION", price: "EXPLORE THE BEERS", image: "https://alojadacerveja.com/cdn/shop/files/conjunto-duvel-garrafa-e-copo.png?v=1771239285" },
  { id: 3, name: "The Trade Selection", detail: "Thoughtful bottle selections for restaurants, hotels, bars and retailers.", category: "FOR TRADE PARTNERS", price: "DISCOVER TRADE", image: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=1200&q=85" }
];

const featured = [
  { id: 101, name: "French & Old World Wines", type: "WINE SELECTION", note: "Characterful bottles from established wine regions.", image: "https://clickzou.fr/blog/refonte-site-site-cave-a-vin.webp" },
  { id: 102, name: "Belgian Beer Classics", type: "BELGIAN BEER SELECTION", note: "Distinctive ales with heritage, character and craft.", image: "https://www.oenodepot.com/1294-thickbox_default/chimay-biere-la-chimay-bleue.jpg" }
];


export default function Home() {
  const [cart, setCart] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [statementAudience, setStatementAudience] = useState<"personal" | "trade">("personal");
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactType, setContactType] = useState("Product enquiry");
  const [contactMessage, setContactMessage] = useState("");
  const cartCount = cart.length;
  const whatsappNumber = "601114353601";
  function sendContactEnquiry(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const message = [
      "Hello Pure Crafted, I would like to make an enquiry.",
      "",
      "Name: " + contactName,
      "Email: " + (contactEmail || "Not provided"),
      "Phone: " + (contactPhone || "Not provided"),
      "Enquiry type: " + contactType,
      "Message: " + (contactMessage || "Please contact me.")
    ].join("\n");
    window.open("https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  }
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
        <a className="wordmark" href="/" aria-label="Pure Crafted home">
          <span className="wordmark-main">PURE CRAFTED</span>
          <span className="wordmark-sub">CURATED EXCELLENCE</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="/catalogue">Catalogue</a><a href="#story">Our Story</a><a href="#collections">Collections</a><a href="/food-pairing">Food Pairing</a><a href="/wine-tasting">Wine Tasting</a><a href="/grapes">Grape Guide</a><a href="/gifting">Gifting</a><a href="#trade">Trade Partners</a><a href="#contact">Contact</a>
        </nav>
        <div className="header-actions">
          <a className="trade-link" href="/catalogue">VIEW CATALOGUE</a>
          <button className="bag-button" onClick={() => setCartOpen(!cartOpen)} aria-label="Open enquiry bag">ENQUIRY BAG <span>{cartCount}</span></button>
        </div>
      </header>
      <nav className="mobile-nav" aria-label="Mobile navigation"><a href="/catalogue">Catalogue</a><a href="#story">Our Story</a><a href="#collections">Collections</a><a href="/grapes">Grapes</a><a href="/gifting">Gifting</a><a href="/food-pairing">Food Pairing</a><a href="/wine-tasting">Wine Tasting</a><a href="#trade">Trade</a><a href="#contact">Contact</a></nav>

      {cartOpen && <aside className="cart-panel">
        <div className="cart-heading"><div><span className="eyebrow">YOUR SELECTION</span><h3>Enquiry bag</h3></div><button className="close-button" onClick={() => setCartOpen(false)} aria-label="Close bag">×</button></div>
        {cartCount === 0 ? <p className="empty-cart">Your selection is empty. Explore our collections to begin.</p> : <><ul>{Object.entries(cartItems).map(([name, count]) => <li key={name}><span>{name}</span><b>× {count}</b></li>)}</ul><a className="button button-gold full-button" href={"https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent("Hello Pure Crafted, I would like to enquire about: " + Object.entries(cartItems).map(([name,count]) => name + " x " + count).join(", "))} target="_blank" rel="noopener noreferrer">Send an enquiry on WhatsApp</a></>}
        <p className="cart-note">This is an enquiry shortlist. Pricing and availability will be confirmed by our team.</p>
      </aside>}

      <section className="hero">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <p className="eyebrow gold-text">THE ART OF GOOD TASTE</p>
          <h1>Curated Excellence.<br/><em>Crafted for You.</em></h1>
          <p className="hero-copy">A considered collection of wines and Belgian beers, selected for character, provenance and the pleasure of sharing well.</p>
          <div className="hero-buttons"><a className="button button-gold" href="/catalogue">EXPLORE THE CATALOGUE <span>↗</span></a><a className="text-link light-link" href="#story">THE PURE CRAFTED STORY <span>→</span></a></div>
        </div>
        <div className="hero-caption"><span>01 / 03</span><span>DISCOVER THE DIFFERENCE</span><span>EST. WITH INTENTION</span></div>
      </section>

      <section className="home-proof"><div><strong>42+</strong><span>CURATED LABELS</span></div><i>✦</i><div><strong>4</strong><span>WINE COUNTRIES OF ORIGIN</span></div><i>✦</i><div><strong>RETAIL + TRADE</strong><span>ONE CONSIDERED SELECTION</span></div></section>

      <section className="intro section-pad" id="story">
        <div className="intro-mark">P<span>✦</span>C</div>
        <div className="intro-copy"><p className="eyebrow">A POINT OF VIEW, NOT JUST A PRODUCT</p><h2>Good things are<br/><em>never ordinary.</em></h2></div>
        <div className="intro-description"><p>Based in Malaysia, Pure Crafted brings together distinctive wines and Belgian beers for people and businesses who value provenance, character and thoughtful service.</p><a className="text-link dark-link" href="#contact">GET TO KNOW US <span>→</span></a></div>
      </section>

      <section className="collections section-pad" id="collections">
        <div className="section-heading"><div><p className="eyebrow">DISCOVER PURE CRAFTED</p><h2>Explore our <em>collections.</em></h2></div><p>Distinctive wines, Belgian brewing heritage and considered selections for the trade. Find the right place to begin.</p></div>
        <div className="collection-grid collection-grid-editorial">{products.map((product, index) => <a className="collection-card collection-card-editorial" href="/catalogue" key={product.id}>
          <div className="collection-image"><img src={product.image} alt={product.name}/><span className="collection-number">0{index + 1} / 03</span><span className="collection-cta">EXPLORE COLLECTION <b>↗</b></span></div>
          <div className="collection-editorial-copy"><span className="collection-meta-label">{product.category}</span><h3>{product.name}</h3><p>{product.detail}</p></div>
        </a>)}</div>
      </section>

      <section className="statement">
        <div className="statement-image"><span className="statement-image-caption">PURE CRAFTED <i>✦</i> A MORE CONSIDERED SELECTION</span></div>
        <div className="statement-content">
          <p className="eyebrow gold-text">THE PURE CRAFTED STANDARD</p>
          <h2>Selected with care.<br/><em>Shared with purpose.</em></h2>
          <p className="statement-intro">A thoughtful selection makes every occasion more memorable.</p>
          <div className="statement-switch" role="group" aria-label="Explore Pure Crafted">
            <button type="button" className={statementAudience === "personal" ? "active" : ""} aria-pressed={statementAudience === "personal"} onClick={() => setStatementAudience("personal")}>FOR YOUR TABLE</button>
            <button type="button" className={statementAudience === "trade" ? "active" : ""} aria-pressed={statementAudience === "trade"} onClick={() => setStatementAudience("trade")}>FOR YOUR BUSINESS</button>
          </div>
          <p className="statement-detail">{statementAudience === "personal" ? "Discover distinctive wines and Belgian beers chosen to bring people together, from relaxed evenings to special celebrations." : "Build a more distinctive drinks list with considered selections, responsive service and a partner who understands hospitality."}</p>
          <a className="text-link light-link" href={statementAudience === "personal" ? "/catalogue" : "#trade"}>{statementAudience === "personal" ? "EXPLORE THE COLLECTION" : "DISCUSS A TRADE PARTNERSHIP"} <span>→</span></a>
        </div>
      </section>

      <section className="featured section-pad">
        <div className="section-heading"><div><p className="eyebrow">A CLOSER LOOK</p><h2>Made for the <em>moment.</em></h2></div><p>Explore a few of the worlds we're bringing together.</p></div>
        <div className="featured-grid">{featured.map(item => <article className="featured-card" key={item.id}><img src={item.image} alt={item.name}/><div className="featured-overlay"><span className="eyebrow gold-text">{item.type}</span><h3>{item.name}</h3><p>{item.note}</p><button className="outline-button" onClick={() => addToEnquiry(item.name)}>ADD TO ENQUIRY <span>＋</span></button></div></article>)}</div>
      </section>


      <section className="regions-section section-pad" id="regions">
        <div className="section-heading"><div><p className="eyebrow">A WORLD OF WINE</p><h2>Discover the <em>origin.</em></h2></div><p>Every region brings its own character. Explore a selection shaped by place, tradition and the people behind each bottle.</p></div>
        <div className="region-grid">
          <a className="region-card region-france" href="/catalogue"><span>01 / FRANCE</span><h3>Classic French<br/><em>character.</em></h3><b>EXPLORE WINES ↗</b></a>
          <a className="region-card region-italy" href="/catalogue"><span>02 / ITALY</span><h3>Made for the<br/><em>table.</em></h3><b>EXPLORE WINES ↗</b></a>
          <a className="region-card region-australia" href="/catalogue"><span>03 / AUSTRALIA & NEW ZEALAND</span><h3>Distinctive<br/><em>new world.</em></h3><b>EXPLORE WINES ↗</b></a>
        </div>
        <p className="region-footnote">Explore our <a href="/grapes">grape guide</a> to learn more about the varieties, styles and flavours behind the wines.</p>
      </section>
      <section className="beer-story beer-story-editorial beer-story-refined">
        <div className="beer-story-photo">
          <img src="https://www.brussels-trip.com/images/guides/belgian-beer-types-explained/hero.jpg" alt="A tasting flight of Belgian beers, from golden blonde to deep amber"/>
          <div className="beer-photo-shade"/>
          <span className="beer-photo-caption">A TASTE OF BELGIUM <i>·</i> DISTINCTIVE BY NATURE</span>
          <span className="beer-photo-index">01 <b>/</b> 03</span>
        </div>
        <div className="beer-story-copy beer-story-editorial-copy beer-story-refined-copy">
          <p className="eyebrow gold-text">THE BELGIAN BEER COLLECTION</p>
          <h2>Tradition in<br/><em>every pour.</em></h2>
          <p>Belgian beer is a world of its own. Explore expressive blondes, layered abbey ales and deep, characterful classics — each with a story worth discovering.</p>
          <div className="beer-style-notes beer-style-refined">
            <div><span>01</span><b>BLONDE & TRIPEL</b><i>Bright, generous and aromatic</i></div>
            <div><span>02</span><b>ABBEY & TRAPPIST</b><i>Layered, rich and contemplative</i></div>
            <div><span>03</span><b>AMBER & DARK ALES</b><i>Malty depth with lasting warmth</i></div>
          </div>
          <a className="button button-gold" href="/catalogue">EXPLORE BELGIAN BEERS <span>↗</span></a>
        </div>
      </section>
      <section className="bottle-edit section-pad">
        <div className="section-heading"><div><p className="eyebrow">THE EDIT</p><h2>Worth a closer <em>look.</em></h2></div><p>A few bottles from our wider portfolio. Discover the details and enquire about availability.</p></div>
        <div className="bottle-edit-grid">
          <a className="bottle-edit-card" href="/catalogue"><div><img src={storageBase + encodeURIComponent("Chateau Amandine 2021 .jpeg")} alt="Château Amandine wine bottle"/></div><span>FRENCH WINE</span><h3>Château Amandine 2021</h3><b>VIEW IN CATALOGUE ↗</b></a>
          <a className="bottle-edit-card" href="/catalogue"><div><img src={storageBase + encodeURIComponent("Chimay Bleu .jpeg")} alt="Chimay Blue Belgian beer bottle"/></div><span>BELGIAN BEER</span><h3>Chimay Blue</h3><b>VIEW IN CATALOGUE ↗</b></a>
          <a className="bottle-edit-card" href="/catalogue"><div><img src={storageBase + encodeURIComponent("Blanc d'Arguin 2024 .jpeg")} alt="Blanc d'Arguin wine bottle"/></div><span>WINE SELECTION</span><h3>Blanc d'Arguin 2024</h3><b>VIEW IN CATALOGUE ↗</b></a>
        </div>
        <div className="edit-all"><a className="text-link dark-link" href="/catalogue">VIEW THE FULL COLLECTION <span>→</span></a></div>
      </section>
\n      <section className="trade-section section-pad" id="trade">
        <div className="trade-left"><p className="eyebrow gold-text">FOR OUR TRADE PARTNERS</p><h2>Good business<br/>starts with <em>good taste.</em></h2><p>We partner with restaurants, hotels, bars, retailers and distributors seeking a distinctive wine and beer portfolio, responsive service and a dependable supply relationship.</p><a className="button button-gold" href="#contact">BECOME A TRADE PARTNER <span>↗</span></a></div>
        <div className="trade-right"><div className="trade-point"><span>01</span><div><h3>Considered selection</h3><p>A curated range with quality at its centre.</p></div></div><div className="trade-point"><span>02</span><div><h3>A personal approach</h3><p>Responsive conversations and solutions shaped around your needs.</p></div></div><div className="trade-point"><span>03</span><div><h3>Built on relationships</h3><p>Partnerships designed to grow over time.</p></div></div></div>
      </section>

      <section className="contact-section section-pad" id="contact">
        <div><p className="eyebrow">START A CONVERSATION</p><h2>Let's make something<br/><em>exceptional.</em></h2><p className="contact-copy">Tell us what you're looking for. Your enquiry will open directly in WhatsApp so our team can follow up with you.</p><div className="contact-direct"><span className="eyebrow">WHATSAPP</span><a href="https://wa.me/601114353601" target="_blank" rel="noopener noreferrer">+60 11-1435 3601 ↗</a></div></div>
        <form className="contact-form" onSubmit={sendContactEnquiry}>
          <div className="contact-fields">
            <label>YOUR NAME<input required value={contactName} onChange={e=>setContactName(e.target.value)} placeholder="Full name"/></label>
            <label>EMAIL ADDRESS<input type="email" value={contactEmail} onChange={e=>setContactEmail(e.target.value)} placeholder="name@company.com"/></label>
            <label>PHONE NUMBER<input type="tel" value={contactPhone} onChange={e=>setContactPhone(e.target.value)} placeholder="+60"/></label>
            <label>ENQUIRY TYPE<select value={contactType} onChange={e=>setContactType(e.target.value)}><option>Product enquiry</option><option>Trade / wholesale partnership</option><option>Restaurant or hotel supply</option><option>Retail purchase</option><option>Other</option></select></label>
            <label className="contact-message">HOW CAN WE HELP?<textarea rows={4} value={contactMessage} onChange={e=>setContactMessage(e.target.value)} placeholder="Tell us which products, quantities or services you're interested in..."/></label>
          </div>
          <button className="button button-gold contact-submit" type="submit">SEND ENQUIRY VIA WHATSAPP <span>↗</span></button>
          <p className="form-note">Your details and message will be passed to WhatsApp for you to send. Nothing is submitted or stored on this website.</p>
        </form>
      </section>

      <footer className="footer"><div className="footer-top"><a className="wordmark footer-wordmark" href="/"><span className="wordmark-main">PURE CRAFTED</span><span className="wordmark-sub">CURATED EXCELLENCE</span></a><p>Curated Excellence.<br/><em>Crafted for You.</em></p><a className="back-top" href="#">BACK TO TOP ↑</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} PURE CRAFTED SDN BHD</span><span>QUALITY · CHARACTER · CONSIDERATION</span><span>RETAIL & TRADE ENQUIRIES</span></div></footer>
    </main>
  );
}