"use client";

import { useMemo, useState } from "react";

type Pairing = {
  id: string;
  title: string;
  short: string;
  image: string;
  intro: string;
  rule: string;
  grapes: string[];
  picks: { name: string; style: string; reason: string }[];
};

const pairings: Pairing[] = [
  {
    id: "beef",
    title: "Beef & Venison",
    short: "Rich reds for deep, savoury flavours.",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1500&q=90",
    intro: "Beef and venison bring savoury depth, char and richness. Look for reds with enough structure to meet the dish without overwhelming it.",
    rule: "The richer the cut and sauce, the more structure your wine can carry. Grilled steak welcomes firm tannins; slow-cooked beef loves softer, layered reds.",
    grapes: ["Cabernet Sauvignon", "Merlot", "Syrah / Shiraz", "Tempranillo"],
    picks: [
      { name: "Château Amandine 2021", style: "Bordeaux · Merlot, Cabernet Sauvignon", reason: "Plush dark fruit and a savoury edge work beautifully with roast beef and grilled cuts." },
      { name: "Château La Croix de Pez 2022", style: "Saint-Estèphe · Bordeaux red", reason: "Structured dark fruit and a long finish suit steak and braised beef." },
      { name: "River Retreat Shiraz 2023", style: "Australia · Shiraz", reason: "Ripe fruit and spice are a natural match for chargrilled beef." }
    ]
  },
  {
    id: "chicken",
    title: "Chicken & Turkey",
    short: "Versatile whites and lighter reds.",
    image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=1500&q=90",
    intro: "Chicken and turkey are wonderfully adaptable. The preparation matters most: herbs and citrus favour fresh whites, while roast skin and richer sauces can take a light or medium-bodied red.",
    rule: "Match the sauce, not just the bird. Lemon, herbs and lighter dishes call for crisp whites; roast poultry and mushroom sauces can handle Pinot Noir or Merlot.",
    grapes: ["Sauvignon Blanc", "Chardonnay", "Pinot Noir", "Merlot"],
    picks: [
      { name: "Blanc d'Arguin 2024", style: "Bordeaux Blanc · Sauvignon", reason: "Bright grapefruit and a clean finish complement herb-roasted chicken and citrus." },
      { name: "River Retreat Chardonnay 2024", style: "Australia · Chardonnay", reason: "A rounder white for roast poultry, creamy sauces and golden skin." },
      { name: "River Retreat Pinot Noir 2022", style: "Australia · Pinot Noir", reason: "A lighter red that won't overpower turkey or simply roasted chicken." }
    ]
  },
  {
    id: "lamb",
    title: "Lamb",
    short: "Elegant, savoury reds with depth.",
    image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?auto=format&fit=crop&w=1500&q=90",
    intro: "Lamb has a distinctive savoury character that welcomes wines with freshness, aromatic complexity and confident structure.",
    rule: "Herb-crusted or grilled lamb pairs naturally with Cabernet-led Bordeaux and Syrah. Slow-roasted lamb also works with generous, rounded reds.",
    grapes: ["Cabernet Sauvignon", "Syrah / Shiraz", "Grenache", "Merlot"],
    picks: [
      { name: "Château Lestage Chevillon 2016", style: "Médoc · Bordeaux red", reason: "Mature cedar and blackcurrant notes complement roast lamb and rosemary." },
      { name: "Ziegler The Brickyard Shiraz 2022", style: "Australia · Shiraz", reason: "Concentrated fruit and spice stand up to grilled and slow-roasted lamb." },
      { name: "Esprit de Chevalier Rouge", style: "Pessac-Léognan · Bordeaux red", reason: "Polished, smoky character makes a refined match for a special lamb dish." }
    ]
  },
  {
    id: "pork",
    title: "Pork",
    short: "Fresh whites, rosé and fruit-led reds.",
    image: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?auto=format&fit=crop&w=1500&q=90",
    intro: "Pork ranges from delicate and lean to rich and slow-cooked. Its natural sweetness works well with lively acidity, gentle fruit and balanced spice.",
    rule: "For grilled pork or sausages, try a fruit-forward red. Roast pork and apple or herb-led dishes are excellent with aromatic whites or dry rosé.",
    grapes: ["Pinot Noir", "Chardonnay", "Pinot Gris", "Grenache"],
    picks: [
      { name: "Roches Roses 2024", style: "Provence · Dry rosé", reason: "Fresh red berries and crisp acidity suit grilled pork, charcuterie and lighter sauces." },
      { name: "River Retreat Pinot Noir 2022", style: "Australia · Pinot Noir", reason: "Soft red fruit complements roast pork without overpowering it." },
      { name: "River Retreat Pinot Gris 2024", style: "New Zealand · Pinot Gris", reason: "A fresh, gently aromatic white for pork with apple, herbs or lighter seasoning." }
    ]
  },
  {
    id: "seafood",
    title: "Fish & Seafood",
    short: "Crisp whites for delicate, fresh flavours.",
    image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=1500&q=90",
    intro: "Fresh seafood often calls for wines with lift, clean acidity and restrained oak. The richer the fish or sauce, the more texture your wine can offer.",
    rule: "Oysters, shellfish and simply grilled fish love crisp Sauvignon Blanc. Richer fish, buttery sauces and salmon can take fuller whites such as Chardonnay.",
    grapes: ["Sauvignon Blanc", "Pinot Grigio", "Chardonnay", "Riesling"],
    picks: [
      { name: "Blanc d'Arguin 2024", style: "Bordeaux Blanc · Sauvignon", reason: "Citrus and freshness make it a natural partner for seafood and goat's cheese." },
      { name: "Levorato Pinot Grigio", style: "Italy · Pinot Grigio", reason: "Light, clean and easy alongside shellfish, grilled fish and delicate dishes." },
      { name: "Esprit de Chevalier Blanc 2021", style: "Pessac-Léognan · Bordeaux white", reason: "Layered citrus, white flowers and fine oak suit lobster and scallops." }
    ]
  },
  {
    id: "cheese",
    title: "Cheese & Vegetarian",
    short: "Pair by texture, intensity and seasoning.",
    image: "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?auto=format&fit=crop&w=1500&q=90",
    intro: "Cheese and vegetable-led dishes offer a wide range of textures and flavours. Freshness balances creamy textures, while richer dishes can welcome wines with more body.",
    rule: "Fresh goat's cheese loves lively Sauvignon Blanc. Aged hard cheese can stand beside structured reds, while earthy mushrooms work well with Pinot Noir.",
    grapes: ["Sauvignon Blanc", "Pinot Noir", "Chardonnay", "Merlot"],
    picks: [
      { name: "Blanc d'Arguin 2024", style: "Bordeaux Blanc · Sauvignon", reason: "Its bright acidity is a classic match for goat's cheese and fresh vegetables." },
      { name: "River Retreat Pinot Noir 2022", style: "Australia · Pinot Noir", reason: "Gentle red fruit complements mushrooms, lentils and earthy vegetarian dishes." },
      { name: "Château Amandine 2021", style: "Bordeaux · Merlot, Cabernet Sauvignon", reason: "A considered red for aged hard cheeses and richer roasted vegetables." }
    ]
  }
];

export default function FoodPairingPage() {
  const [activeId, setActiveId] = useState("beef");
  const active = useMemo(() => pairings.find(item => item.id === activeId) ?? pairings[0], [activeId]);
  return (
    <main className="pairing-page">
      <header className="pairing-header">
        <a className="wordmark" href="/"><span className="wordmark-main">PURE CRAFTED</span><span className="wordmark-sub">CURATED EXCELLENCE</span></a>
        <nav aria-label="Main navigation">
          <a href="/#collections">Collections</a><a href="/catalogue">Catalogue</a><a href="/grapes">Grape Guide</a><a className="current" href="/food-pairing">Food Pairing</a>
        </nav>
        <a className="pairing-header-link" href="/catalogue">VIEW CATALOGUE ↗</a>
      </header>

      <section className="pairing-hero">
        <div><p className="eyebrow">THE ART OF THE TABLE</p><h1>Food & wine,<br/><em>in good company.</em></h1><p>Thoughtful pairings for memorable meals. Explore the flavours, discover the right wine style and find a bottle from the Pure Crafted collection.</p></div>
        <div className="pairing-hero-visual"><img className="pairing-hero-steak" src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1400&q=90" alt="Grilled steak served for a wine pairing"/><div className="pairing-hero-wine"><img src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=700&q=85" alt="Red wine being poured into a glass"/><span>THE PERFECT POUR <b>01 / 06</b></span></div><div className="pairing-hero-stamp"><span>PURE CRAFTED</span><b>FOOD<br/>& WINE</b><i>BETTER TOGETHER</i></div></div>
      </section>

      <section className="pairing-layout">
        <aside className="pairing-sidebar">
          <div className="pairing-side-title">EXPLORE BY DISH</div>
          {pairings.map((item, index) => <button key={item.id} className={activeId === item.id ? "pairing-category active" : "pairing-category"} onClick={() => setActiveId(item.id)} aria-pressed={activeId === item.id}><span>0{index + 1}</span>{item.title}<b>↗</b></button>)}
          <div className="pairing-tip"><span>THE SIMPLE RULE</span><p>Match the weight and intensity of the wine to the dish, then consider the sauce and seasoning.</p></div>
        </aside>

        <article className="pairing-article" key={active.id}>
          <div className="pairing-article-heading"><div><p className="eyebrow">FOOD PAIRING GUIDE</p><h2>What wines pair well with <em>{active.title.toLowerCase()}</em>?</h2></div><span className="pairing-index">{String(pairings.findIndex(x => x.id === active.id)+1).padStart(2,"0")} / 06</span></div>
          <p className="pairing-lede">{active.intro}</p>
          <div className="pairing-food-visual"><img className="pairing-food-image" src={active.image} alt={active.title + " food pairing"} /><div className="pairing-food-overlay"><span>THE TABLE EDIT</span><b>{active.title}</b><i>FOOD & WINE, CONSIDERED.</i></div><div className="pairing-wine-glass"><img src="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=500&q=80" alt="Red wine in a tasting glass"/></div></div>
          <div className="pairing-image-caption">PURE CRAFTED · FOOD & WINE PAIRING</div>
          <div className="pairing-rule"><span>THE GENERAL RULE</span><p>{active.rule}</p></div>
          <section className="pairing-grapes"><div><p className="eyebrow">GRAPES & STYLES TO EXPLORE</p><h3>Start with the <em>style.</em></h3></div><div className="pairing-grape-list">{active.grapes.map(grape => <a key={grape} href="/grapes">{grape}<span>↗</span></a>)}</div></section>
          <section className="pairing-wines"><div className="pairing-wines-heading"><div><p className="eyebrow">FROM OUR COLLECTION</p><h3>Our pairing <em>suggestions.</em></h3></div><a href="/catalogue">FULL CATALOGUE ↗</a></div>
            <div className="pairing-wine-list">{active.picks.map((wine, index) => <div className="pairing-wine" key={wine.name}><span className="pairing-wine-number">0{index+1}</span><div><h4>{wine.name}</h4><span>{wine.style}</span><p>{wine.reason}</p></div><a href={"https://wa.me/601114353601?text="+encodeURIComponent("Hello Pure Crafted, I would like to enquire about "+wine.name+" for a "+active.title+" pairing.")} target="_blank" rel="noopener noreferrer">ENQUIRE ↗</a></div>)}</div>
          </section>
          <div className="pairing-footnote">Pairings are a starting point. Personal taste, preparation and sauce can all change the best match.</div>
        </article>
      </section>
      <footer className="pairing-footer"><a className="wordmark" href="/"><span className="wordmark-main">PURE CRAFTED</span><span className="wordmark-sub">CURATED EXCELLENCE</span></a><p>Curated Excellence. Crafted for You.</p><a href="/catalogue">EXPLORE THE CATALOGUE ↗</a></footer>
    </main>
  );
}
