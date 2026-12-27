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

    <section className="tasting-intro"><p className="eyebrow">TWO WELCOMING SETTINGS</p><h2>Good wine deserves<br/><em>the right setting.</em></h2><p className="tasting-venue-instruction">Choose a venue to start arranging your tasting.</p><div className="tasting-venues">
      <button type="button" className={venue === "SOHL Restaurant" ? "tasting-venue-card selected" : "tasting-venue-card"} onClick={() => { setVenue("SOHL Restaurant"); document.getElementById("booking")?.scrollIntoView({behavior:"smooth",block:"start"}); }} aria-pressed={venue === "SOHL Restaurant"}>
        <span className="tasting-venue-image sohl"><span>01 / DINING EXPERIENCE</span><b>{venue === "SOHL Restaurant" ? "SELECTED ✓" : "CHOOSE THIS VENUE ↗"}</b></span><span className="tasting-venue-card-copy"><strong>SOHL Restaurant</strong><span>A relaxed restaurant setting for discovering new favourites over good food and conversation.</span></span>
      </button>
      <button type="button" className={venue === "WellCraft" ? "tasting-venue-card selected" : "tasting-venue-card"} onClick={() => { setVenue("WellCraft"); document.getElementById("booking")?.scrollIntoView({behavior:"smooth",block:"start"}); }} aria-pressed={venue === "WellCraft"}>
        <span className="tasting-venue-image wellcraft"><span>02 / HOSPITALITY SETTING</span><b>{venue === "WellCraft" ? "SELECTED ✓" : "CHOOSE THIS VENUE ↗"}</b></span><span className="tasting-venue-card-copy"><strong>WellCraft</strong><span>A welcoming setting to explore a curated selection and learn more about the wines and beers.</span></span>
      </button>
    </div></section>

    <section className="tasting-booking" id="booking">
      <div className="tasting-booking-aside"><p className="eyebrow">YOUR TASTING, YOUR WAY</p><h2>Let's plan<br/><em>your session.</em></h2><p>Tell us what you have in mind. Choose a preferred date and time, select the styles you enjoy and our team will get back to confirm the arrangements.</p><div className="tasting-note"><span>PLEASE NOTE</span><p>This is a booking request, not an instant confirmed reservation. Our team will check availability with your chosen venue and contact you to confirm.</p></div></div>
      <form className="tasting-form" onSubmit={submit}>
        <div className="tasting-form-heading"><span>01</span><div><p className="eyebrow">THE DETAILS</p><h3>Where & when?</h3></div></div>
        <label className="tasting-label">Preferred venue</label>
        <div className="tasting-venue-options">
          {["SOHL Restaurant", "WellCraft"].map(item => <button type="button" key={item} className={venue === item ? "chosen" : ""} onClick={() => setVenue(item)} aria-pressed={venue === item}><span>{venue === item ? "✓" : "+"}</span>{item}</button>)}
        </div>
        <div className="tasting-fields two">
          <label className="tasting-label">Preferred date<input type="date" min={minDate} required value={date} onChange={e => setDate(e.target.value)}/></label>
          <label className="tasting-label">Preferred time<select value={time} onChange={e => setTime(e.target.value)}>{timeSlots.map(slot => <option key={slot}>{slot}</option>)}</select></label>
        </div>
        <label className="tasting-label">Number of guests<select value={guests} onChange={e => setGuests(e.target.value)}>{["1","2","3","4","5","6","7","8","9","10","11","12","More than 12"].map(n => <option key={n} value={n}>{n} {n === "1" ? "guest" : "guests"}</option>)}</select></label>

        <div className="tasting-form-heading tasting-step"><span>02</span><div><p className="eyebrow">WHAT WOULD YOU LIKE TO TASTE?</p><h3>Choose your favourites.</h3></div></div>
        <p className="tasting-helper">Select as many as you like. We will use this to tailor your tasting.</p>
        <div className="tasting-preferences">{tastingOptions.map(option => <button type="button" key={option} className={selected.includes(option) ? "chosen" : ""} onClick={() => toggle(option)} aria-pressed={selected.includes(option)}><span>{selected.includes(option) ? "✓" : "+"}</span>{option}</button>)}</div>
        <label className="tasting-label">Anything specific you would like to try?<textarea rows={3} value={notes} onChange={e => setNotes(e.target.value)} placeholder="Favourite grapes, regions, styles, food pairings or a special occasion..."/></label>

        <div className="tasting-form-heading tasting-step"><span>03</span><div><p className="eyebrow">HOW CAN WE REACH YOU?</p><h3>Your contact details.</h3></div></div>
        <div className="tasting-fields two"><label className="tasting-label">Your name<input required value={name} onChange={e => setName(e.target.value)} placeholder="Full name"/></label><label className="tasting-label">Phone number<input required type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+60"/></label></div>
        <label className="tasting-label">Email address<input required type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com"/></label>
        <button className="tasting-submit" type="submit">SEND TASTING REQUEST <span>↗</span></button>
        <p className="tasting-form-footnote">By submitting, WhatsApp will open with your request ready to send to Pure Crafted.</p>
      </form>
    </section>
    <footer className="tasting-footer"><a className="wordmark" href="/"><span className="wordmark-main">PURE CRAFTED</span><span className="wordmark-sub">CURATED EXCELLENCE</span></a><p>Curated Excellence. Crafted for You.</p><a href="/catalogue">EXPLORE THE CATALOGUE ↗</a></footer>
  </main>;
}
