"use client";
import React from "react";
import Link from "next/link";
import {useParams} from "next/navigation";

const collections:Record<string,{name:string;intro:string;eyebrow:string;options:{title:string;desc:string;image:string;tag:string}[]}> = {
 "chinese-new-year":{name:"Chinese New Year",eyebrow:"AUSPICIOUS GIFTING",intro:"Welcome the season with considered wine gifts, festive hampers and presentation in celebratory red and gold. Choose a direction and we can tailor the contents, message and finish.",options:[
 {title:"Prosperity Wine Hamper",desc:"A festive wine and gourmet hamper with auspicious red-and-gold presentation.",tag:"FESTIVE HAMPER",image:"https://n.sinaimg.cn/spider20240202/560/w1080h1080/20240202/54d1-0465dd5d1fd443584924660fcb9481de.jpg"},
 {title:"Classic Red Wine Gift Box",desc:"A refined single- or double-bottle presentation with a personalised greeting card.",tag:"WINE GIFT BOX",image:"https://giftr.my/cdn/shop/files/Jan_emKN93K9C.jpg?v=1767751127"},
 {title:"Corporate New Year Gifts",desc:"Coordinated gifts for clients, teams and business partners, with optional branded details.",tag:"CORPORATE COLLECTION",image:"https://dsdcp.smartmidea.net/mcsp/prod/20221117/eec6d87699c04fa5a3716844f7122773.jpg"}]},
 "deepavali":{name:"Deepavali",eyebrow:"LIGHT · GRATITUDE · GIVING",intro:"Mark the Festival of Lights with elegant hampers, thoughtful wine pairings and warm presentation for hosts, family and business associates.",options:[
 {title:"Festive Gourmet Hamper",desc:"A celebratory hamper with gourmet treats and a considered presentation.",tag:"FESTIVE HAMPER",image:"https://giftr.my/cdn/shop/files/DSCF6998_1024x1024.jpg?v=1729842624"},
 {title:"Wooden Wine Gift Case",desc:"A lasting wooden presentation for a special bottle or a two-bottle pairing.",tag:"WOODEN PRESENTATION",image:"https://www.mybaskets.ca/cdn/shop/files/2-wine-gift-box_2000x.jpg?v=1704721652"},
 {title:"Personalised Celebration Set",desc:"Add a personal message, ribbon and selected wine to create a gift with meaning.",tag:"PERSONALISED GIFT",image:"https://roarcraft.com/cdn/shop/files/sarap-cantasi-1_86ebe618-e148-4c02-b3a6-85178a51e31d.jpg?v=1731848117&width=1080"}]},
 "weddings":{name:"Weddings",eyebrow:"A TOAST TO THE MOMENT",intro:"Create thoughtful gifts for the couple, wedding party and guests. Explore keepsake cases and personalised presentation for a day worth remembering.",options:[
 {title:"Personalised Wedding Wine Box",desc:"A wooden double-bottle case with a personalised wedding message.",tag:"COUPLE KEEPSAKE",image:"https://cdn.notonthehighstreet.com/fs/7f/a6/fe38-e89e-4d4b-9dc3-52def917b705/original_blush-flowers-wedding-gift-double-wooden-bottle-box.jpg"},
 {title:"Guest & Bridal Party Gifts",desc:"Elegant single-bottle cases for bridesmaids, groomsmen and special guests.",tag:"WEDDING PARTY",image:"https://static.yoursurprise.com/galleryimage/be/be08dd2ea179e0a421aab6319a160144.png?crop=1%3A1&width=900"},
 {title:"Premium Double-Bottle Case",desc:"A refined natural-wood presentation for a memorable wedding gift.",tag:"DOUBLE-BOTTLE CASE",image:"https://www.mybaskets.ca/cdn/shop/files/2-wine-gift-box_2000x.jpg?v=1704721652"}]},
 "birthdays":{name:"Birthdays",eyebrow:"CELEBRATE THEIR MOMENT",intro:"From intimate gestures to milestone celebrations, choose a wine gift with a personal touch. Add a message, select the presentation and make the occasion feel special.",options:[
 {title:"Birthday Wine & Gourmet Hamper",desc:"A bottle of wine paired with sweet and savoury treats in a celebratory gift set.",tag:"WINE & GOURMET",image:"https://amazingbrands.com.au/cdn/shop/files/Penfolds-Red-Wine-Birthday-Hamper.png?v=1773866487&width=1080"},
 {title:"Milestone Keepsake Box",desc:"A premium presentation box for a milestone birthday and a lasting keepsake.",tag:"MILESTONE GIFT",image:"https://i.etsystatic.com/56932052/c/1666/1666/117/148/il/bea408/7226282274/il_800x800.7226282274_9skt.jpg"},
 {title:"Classic Wooden Wine Case",desc:"A timeless wooden case for a favourite bottle, with an optional birthday message.",tag:"WOODEN WINE CASE",image:"https://www.iberjagus.com/photo/articulos/90/2/estuche-vino-tinto-do-ribera-del-duero-bodegas-alion-75cl.jpg?h=600&w=600"}]},
 "easter":{name:"Easter",eyebrow:"A THOUGHTFUL SEASONAL GIFT",intro:"Bring something special to Easter lunches and seasonal gatherings with spring-inspired hampers, wine and gourmet treats.",options:[
 {title:"Easter Wine Hamper",desc:"A springtime basket with wine, chocolates and seasonal treats.",tag:"SPRING HAMPER",image:"https://purelygourmet.com.au/cdn/shop/articles/eastern_gift_box_2048x.jpg?v=1773625476"},
 {title:"Chocolate & Wine Basket",desc:"A playful seasonal pairing of wine, chocolate and Easter favourites.",tag:"WINE & CHOCOLATE",image:"https://i0.wp.com/www.tidyfoxden.com/wp-content/uploads/2025/01/adult-easter-basket.png?resize=512%2C512&ssl=1"},
 {title:"Host Gift Presentation",desc:"A simple, elegant wine gift for Easter hosts and family gatherings.",tag:"HOST GIFT",image:"https://www.selladellespine.com/cdn/shop/products/MMT8665.jpg?v=1675160186"}]},
 "christmas":{name:"Christmas",eyebrow:"GIVE WITH WARMTH",intro:"Explore festive wine gifts for family, friends, clients and teams. From gourmet hampers to polished presentation boxes, make year-end gifting feel considered.",options:[
 {title:"Christmas Wine & Gourmet Box",desc:"A festive gift box with wine, chocolates and seasonal treats.",tag:"FESTIVE GIFT BOX",image:"https://giftr.my/cdn/shop/products/Dec_xOolLiAPb_1024x1024.jpg?v=1670403746"},
 {title:"Premium Wooden Gift Case",desc:"A classic wooden case for a memorable bottle or a special pairing.",tag:"WOODEN PRESENTATION",image:"https://www.the-stella.com/store/html/upload/save_image/1013161742_6347bb9693e66.jpg"},
 {title:"Corporate Christmas Gifts",desc:"Coordinated wine gifts for clients and teams, with optional branded messages.",tag:"CORPORATE COLLECTION",image:"https://image.made-in-china.com/202f0j00ERBYFrunupga/Hollow-Red-Wine-Packaging-Wooden-Box-Double-Solid-Wood-Wine-Packaging-Box-Red-Wine-Box.jpg"}]}
};

export default function OccasionDetailPage(){
 const params=useParams<{slug:string}>();
 const slug=String(params.slug||"");
 const collection=collections[slug];
 if(!collection)return <main className="occasion-detail-page"><p>We couldn't find that occasion.</p><Link href="/gift-by-occasion">← Back to all occasions</Link></main>;
 const enquire=(title:string)=>"https://wa.me/601114353601?text="+encodeURIComponent("Hello Pure Crafted, I'm interested in "+collection.name+" gifting — "+title+". Please share options, customisation and pricing.");
 return <main className="occasion-detail-page">
  <header className="gifting-header"><Link href="/catalogue" className="gifting-wordmark">PURE CRAFTED <span>CURATED EXCELLENCE</span></Link><nav><Link href="/catalogue">Catalogue</Link><Link href="/gifting">Gift Cases</Link><Link href="/gift-by-occasion">Gift by Occasion</Link><Link href="/food-pairing">Food Pairing</Link><Link href="/wine-tasting">Wine Tasting</Link><Link href="/grapes">Grape Guide</Link><Link href="/home#story">Our Story</Link><Link href="/home#contact">Contact</Link></nav></header>
  <section className="occasion-detail-hero"><p className="eyebrow">PURE CRAFTED · {collection.eyebrow}</p><h1>{collection.name} <em>gifting.</em></h1><p>{collection.intro}</p><span>THOUGHTFUL PRESENTATION · PERSONAL DETAILS · CURATED WINE</span></section>
  <section className="occasion-detail-section"><div className="occasion-detail-heading"><div><p className="eyebrow">EXPLORE THE COLLECTION</p><h2>Find a gift worth <em>remembering.</em></h2></div><p>Choose a style below to enquire about availability, bottle selection and personalisation.</p></div>
   <div className="occasion-product-grid">{collection.options.map((item,i)=><article className="occasion-product-card" key={item.title}><div className="occasion-product-image"><img src={item.image} alt={item.title} loading={i===0?"eager":"lazy"}/><span>0{i+1} / 03</span></div><div className="occasion-product-body"><p className="eyebrow">{item.tag}</p><h3>{item.title}</h3><p>{item.desc}</p><a href={enquire(item.title)} target="_blank" rel="noreferrer">ENQUIRE ABOUT THIS GIFT ↗</a></div></article>)}</div>
  </section>
  <section className="occasion-detail-contact"><div><p className="eyebrow">MADE PERSONAL</p><h2>Have something else <em>in mind?</em></h2><p>Tell us your preferred wine, budget, quantity and any names or messages you would like included. We'll help shape the right gift.</p></div><a href={enquire("a bespoke gift")} target="_blank" rel="noreferrer">DISCUSS A BESPOKE GIFT ↗</a></section>
  <footer className="gifting-footer"><Link href="/catalogue">PURE CRAFTED</Link><span>CURATED EXCELLENCE. CRAFTED FOR YOU.</span><Link href="/gift-by-occasion">← ALL OCCASIONS</Link></footer>
 </main>;
}
