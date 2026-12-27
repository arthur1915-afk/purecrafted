"use client";

import { useMemo, useState } from "react";

const tastingOptions = ["Red wines", "White wines", "Rosé wines", "Sparkling wines", "Belgian beers", "Explore a mix"];
const timeSlots = ["11:00 AM", "12:30 PM", "2:00 PM", "3:30 PM", "5:00 PM", "6:30 PM"];

export default function WineTastingPage() {
  const [venue, setVenue] = useState("SOHL Restaurant");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("3:30 PM");
  const [guests, setGuests] = useState("2");
  const [selected, setSelected] = useState<string[]>(["Explore a mix"]);
  const [notes, setNotes] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const minDate = useMemo(() => new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Kuala_Lumpur" }), []);
  const toggle = (option: string) => setSelected(current => option === "Explore a mix" ? (current.includes(option) ? [] : [option]) : current.includes(option) ? current.filter(x => x !== option && x !== "Explore a mix") : [...current.filter(x => x !== "Explore a mix"), option]);
  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const message = [
      "Hello Pure Crafted, I would like to request a wine tasting session.",
      "Name: " + name,
      "Email: " + email,
      "Phone: " + phone,
      "Preferred venue: " + venue,
      "Preferred date: " + date,
      "Preferred time: " + time,
      "Guests: " + guests,
      "Tasting preferences: " + selected.join(", "),
      "Additional notes: " + (notes || "None"),
      "Please confirm availability and any session details."
    ].join("\n");
    window.open("https://wa.me/601114353601?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
  };

  return <main className="tasting-page">
    <header className="tasting-header">
      <a className="wordmark" href="/"><span className="wordmark-main">PURE CRAFTED</span><span className="wordmark-sub">CURATED EXCELLENCE</span></a>
      <nav aria-label="Main navigation"><a href="/#collections">Collections</a><a href="/catalogue">Catalogue</a><a href="/grapes">Grape Guide</a><a href="/food-pairing">Food Pairing</a><a className="current" href="/wine-tasting">Wine Tasting</a></nav>
      <a className="tasting-catalogue-link" href="/catalogue">VIEW CATALOGUE ↗</a>
    </header>

    <section className="tasting-hero">
      <div className="tasting-hero-copy"><p className="eyebrow">A TASTING, CURATED AROUND YOU</p><h1>Make time for<br/><em>a good pour.</em></h1><p>Discover wines and Belgian beers in good company. Choose your venue, find a date that suits you and tell us what you would love to taste.</p><a href="#booking" className="tasting-hero-cta">ARRANGE YOUR TASTING <span>↓</span></a></div>
      <div className="tasting-hero-photo"><span>PURE CRAFTED · PRIVATE TASTING EXPERIENCES</span></div>
    </section>

    <section className="tasting-intro"><p className="eyebrow">TWO WELCOMING SETTINGS</p><h2>Good wine deserves<br/><em>the right setting.</em></h2><p className="tasting-venue-instruction">Select a venue to continue to your booking.</p><div className="tasting-venues">
      <a className="tasting-venue-card" href="/wine-tasting/book?venue=SOHL%20Restaurant"><span className="tasting-venue-image sohl"><span>01 / DINING EXPERIENCE</span><b>BOOK AT SOHL ↗</b></span><span className="tasting-venue-card-copy"><strong>SOHL Restaurant</strong><span>A relaxed restaurant setting for discovering new favourites over good food and conversation.</span></span></a>
      <a className="tasting-venue-card" href="/wine-tasting/book?venue=WellCraft"><span className="tasting-venue-image wellcraft"><span>02 / HOSPITALITY SETTING</span><b>BOOK AT WELLCRAFT ↗</b></span><span className="tasting-venue-card-copy"><strong>WellCraft</strong><span>A welcoming setting to explore a curated selection and learn more about the wines and beers.</span></span></a>
    </div></section>

    <footer className="tasting-footer"><a className="wordmark" href="/"><span className="wordmark-main">PURE CRAFTED</span><span className="wordmark-sub">CURATED EXCELLENCE</span></a><p>Curated Excellence. Crafted for You.</p><a href="/catalogue">EXPLORE THE CATALOGUE ↗</a></footer>
  </main>;
}
