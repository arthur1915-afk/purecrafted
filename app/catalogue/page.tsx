"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Product = {category:string;name:string;origin:string;spec:string;description:string;why:string;trade:number;sell:number|null;margin:string;tag?:string};
const products: Product[] = [
  {
    "category": "Belgian Beer",
    "name": "Duvel",
    "origin": "Belgium",
    "spec": "Strong golden ale · 8.5% · 330 ml",
    "description": "Crisp, dry and bright with a big white head. Pair with seafood or satay.",
    "why": "The Belgian name every beer drinker already knows.",
    "trade": 26,
    "sell": 39,
    "margin": "33%"
  },
  {
    "category": "Belgian Beer",
    "name": "La Chouffe",
    "origin": "Belgium",
    "spec": "Blonde ale · 8.0% · 330 ml",
    "description": "Golden, lightly hopped, a hint of coriander. Pair with mussels and fries.",
    "why": "The friendly first step into Belgian beer.",
    "trade": 26,
    "sell": 39,
    "margin": "33%",
    "tag": "Also available in 20 L keg"
  },
  {
    "category": "Belgian Beer",
    "name": "Delirium Tremens",
    "origin": "Belgium",
    "spec": "Strong blonde ale · 8.5% · 330 ml",
    "description": "Fruity, spicy, dangerously smooth. Pair with fried chicken or spicy pizza.",
    "why": "The pink elephant gets pointed at and ordered.",
    "trade": 27,
    "sell": 39,
    "margin": "31%"
  },
  {
    "category": "Belgian Beer",
    "name": "Delirium Nocturnum",
    "origin": "Belgium",
    "spec": "Strong dark ale · 8.5% · 330 ml",
    "description": "Dark fruit, caramel and gentle roast. Pair with burgers or BBQ ribs.",
    "why": "Tremens fans trade across, an easy second sale.",
    "trade": 27,
    "sell": 39,
    "margin": "31%"
  },
  {
    "category": "Belgian Beer",
    "name": "Averbode",
    "origin": "Belgium",
    "spec": "Abbey blonde ale · 7.5% · 330 ml",
    "description": "Hoppy, dry and refreshing for an abbey beer. Pair with grilled fish or cheese.",
    "why": "An abbey ale at an easy entry price.",
    "trade": 23,
    "sell": 35,
    "margin": "34%",
    "tag": "Top margin"
  },
  {
    "category": "Belgian Beer",
    "name": "Chimay Bleu",
    "origin": "Belgium",
    "spec": "Trappist dark ale · 9.0% · 330 ml",
    "description": "Dark fruit, caramel and warm spice. Pair with steak or aged cheese.",
    "why": "A premium after-dinner pour that lifts the bill.",
    "trade": 27,
    "sell": 39,
    "margin": "31%",
    "tag": "Trappist"
  },
  {
    "category": "Belgian Beer",
    "name": "Rochefort 8",
    "origin": "Belgium",
    "spec": "Trappist dark ale · 9.2% · 330 ml",
    "description": "Fig, dark bread and spice with a dry finish. Pair with stews or blue cheese.",
    "why": "A Trappist that beer lovers hunt for.",
    "trade": 31,
    "sell": 42,
    "margin": "26%",
    "tag": "Trappist"
  },
  {
    "category": "Belgian Beer",
    "name": "St Bernardus Abt 12",
    "origin": "Belgium",
    "spec": "Abbey quadrupel · 10.0% · 330 ml",
    "description": "Rich raisin, toffee and warming spice. Pair with braised beef or dessert.",
    "why": "A cult quadrupel enthusiasts ask for by name.",
    "trade": 27,
    "sell": 39,
    "margin": "31%"
  },
  {
    "category": "Belgian Beer",
    "name": "Floris Kriek",
    "origin": "Belgium",
    "spec": "Cherry fruit beer · 3.6% · 330 ml",
    "description": "Sweet-tart cherry, light and refreshing. Serve as an aperitif or with dessert.",
    "why": "Wins over guests who say they don't drink beer.",
    "trade": 22,
    "sell": 35,
    "margin": "37%",
    "tag": "Top margin"
  },
  {
    "category": "Belgian Beer",
    "name": "Floris Mango",
    "origin": "Belgium",
    "spec": "Mango fruit beer · 3.6% · 330 ml",
    "description": "Juicy mango on a soft wheat-beer base. Pair with spicy food.",
    "why": "Low-alcohol, fruity and easy on a hot day.",
    "trade": 22,
    "sell": 35,
    "margin": "37%"
  },
  {
    "category": "French Red Wine",
    "name": "Château Maynard 2024",
    "origin": "Bordeaux, France",
    "spec": "Cabernet Sauvignon, Merlot · 750 ml",
    "description": "Ripe blackcurrant, soft tannins, an easy finish. Pair with burgers, grilled lamb or pizza.",
    "why": "A house-pour Bordeaux at a by-the-glass price.",
    "trade": 58,
    "sell": 119,
    "margin": "51%"
  },
  {
    "category": "French Red Wine",
    "name": "Château Lartigue",
    "origin": "Castillon Côtes de Bordeaux, France",
    "spec": "Merlot, Cabernet Franc · 750 ml",
    "description": "Ripe blackberry and red plum, smooth tannins, a touch of oak. Pair with roast duck or aged cheese.",
    "why": "Saint-Émilion's neighbour: right-bank style without the price.",
    "trade": 67,
    "sell": 129,
    "margin": "48%"
  },
  {
    "category": "French Red Wine",
    "name": "Château Amandine 2021",
    "origin": "Bordeaux, France",
    "spec": "Merlot, Cabernet Sauvignon · 750 ml",
    "description": "Plush dark fruit with a savoury edge. Pair with roast beef or mushroom dishes.",
    "why": "Our highest-margin Bordeaux red.",
    "trade": 67,
    "sell": 169,
    "margin": "60%",
    "tag": "Top margin"
  },
  {
    "category": "French Red Wine",
    "name": "Château Lestage Chevillon 2016",
    "origin": "Médoc, France",
    "spec": "Merlot, Cabernet Sauvignon · 750 ml",
    "description": "Mature and savoury with cedar and blackcurrant. Pair with steak or lamb.",
    "why": "A 2016 with bottle age, ready to pour now.",
    "trade": 81,
    "sell": 189,
    "margin": "57%",
    "tag": "Cru Bourgeois"
  },
  {
    "category": "French Red Wine",
    "name": "Sensation du Château Grand Bourdieu Rouge 2024",
    "origin": "Graves, France",
    "spec": "750 ml",
    "description": "Supple red fruit with a gentle smoky note. Pair with roast chicken or charcuterie.",
    "why": "A step-up Bordeaux for the middle of the list.",
    "trade": 96,
    "sell": 199,
    "margin": "52%"
  },
  {
    "category": "French Red Wine",
    "name": "Château La Croix de Pez 2022",
    "origin": "Saint-Estèphe, France",
    "spec": "750 ml",
    "description": "Structured dark fruit and a long, savoury finish. Pair with steak or braised beef.",
    "why": "A named Médoc village gives your list instant credibility.",
    "trade": 117,
    "sell": 249,
    "margin": "53%",
    "tag": "Top margin"
  },
  {
    "category": "French Red Wine",
    "name": "Esprit de Chevalier Rouge",
    "origin": "Pessac-Léognan, France",
    "spec": "750 ml",
    "description": "Polished, smoky and built to impress. Pair with ribeye or duck.",
    "why": "The bottle for the table that is celebrating.",
    "trade": 173,
    "sell": 299,
    "margin": "42%",
    "tag": "Premium"
  },
  {
    "category": "French Rosé",
    "name": "Roches Roses 2024",
    "origin": "Côtes de Provence, France",
    "spec": "Rosé · Grenache, Cinsault, Syrah · 750 ml",
    "description": "Pale, dry and crisp with red berries. Pair with salads, seafood or grilled prawns.",
    "why": "Provence rosé sells itself on a terrace.",
    "trade": 72,
    "sell": 149,
    "margin": "52%",
    "tag": "Rosé"
  },
  {
    "category": "French White Wine",
    "name": "L'Esquirre 2024",
    "origin": "Entre-Deux-Mers, France",
    "spec": "Sauvignon, Sémillon · 750 ml",
    "description": "Zesty citrus and fresh-cut herbs. Pair with oysters or grilled fish.",
    "why": "A crisp by-the-glass white at an entry price.",
    "trade": 62,
    "sell": 129,
    "margin": "52%"
  },
  {
    "category": "French White Wine",
    "name": "Blanc d'Arguin 2024",
    "origin": "Bordeaux Blanc, France",
    "spec": "100% Sauvignon · 750 ml",
    "description": "Bright grapefruit and a clean, dry finish. Pair with seafood or goat's cheese.",
    "why": "Sauvignon is the white guests order without thinking.",
    "trade": 62,
    "sell": 149,
    "margin": "58%",
    "tag": "Top margin"
  },
  {
    "category": "French White Wine",
    "name": "Sensation du Château Grand Bourdieu Blanc 2022",
    "origin": "Graves, France",
    "spec": "Sauvignon, Sémillon · 750 ml",
    "description": "Rounder and richer, with stone fruit and a hint of oak. Pair with roast chicken or creamy pasta.",
    "why": "The food-friendly upgrade from the house white.",
    "trade": 89,
    "sell": 199,
    "margin": "55%"
  },
  {
    "category": "French White Wine",
    "name": "Esprit de Chevalier Blanc 2021",
    "origin": "Pessac-Léognan, France",
    "spec": "Sauvignon, Sémillon · 750 ml",
    "description": "Layered citrus, white flowers and fine oak. Pair with lobster or scallops.",
    "why": "A fine-dining white that anchors the top of the list.",
    "trade": 179,
    "sell": 299,
    "margin": "40%",
    "tag": "Premium"
  },
  {
    "category": "Australian & New Zealand Red",
    "name": "River Retreat Merlot 2023",
    "origin": "Murray Darling, Australia",
    "spec": "13.5% · 750 ml",
    "description": "Soft plum and mulberry with a touch of oak. Pair with tomato-based Mediterranean dishes.",
    "why": "A smooth, easy red that suits a house pour.",
    "trade": 63,
    "sell": 129,
    "margin": "51%",
    "tag": "Top margin"
  },
  {
    "category": "Australian & New Zealand Red",
    "name": "River Retreat Pinot Noir 2022",
    "origin": "Murray Darling, Australia",
    "spec": "13.5% · 750 ml",
    "description": "Strawberry and light spice, soft and savoury. Pair with pizza, pasta or game.",
    "why": "A light red for guests who find Shiraz too heavy.",
    "trade": 63,
    "sell": 129,
    "margin": "51%"
  },
  {
    "category": "Australian & New Zealand Red",
    "name": "River Retreat Cabernet Sauvignon 2024",
    "origin": "Murray Darling, Australia",
    "spec": "13.0% · 750 ml",
    "description": "Blackcurrant and dark berries, full and soft. Pair with grilled or roasted meats.",
    "why": "The steak-night default.",
    "trade": 65,
    "sell": 129,
    "margin": "50%"
  },
  {
    "category": "Australian & New Zealand Red",
    "name": "River Retreat Shiraz 2023",
    "origin": "Murray Darling, Australia",
    "spec": "14.0% · 750 ml",
    "description": "Dark plum and cocoa with soft tannins. Pair with pizza or grilled rib eye.",
    "why": "Australian Shiraz, the grape guests ask for by name.",
    "trade": 65,
    "sell": 129,
    "margin": "50%"
  },
  {
    "category": "Australian & New Zealand Red",
    "name": "Sparrow & Barrow Pinot Noir 2023",
    "origin": "Marlborough, New Zealand",
    "spec": "13.0% · 750 ml",
    "description": "Bright red cherry, silky and light. Pair with duck, salmon or mushrooms.",
    "why": "Marlborough Pinot at a price that works by the glass.",
    "trade": 74,
    "sell": 149,
    "margin": "50%"
  },
  {
    "category": "Australian & New Zealand White",
    "name": "River Retreat Sauvignon Blanc 2024",
    "origin": "Murray Darling, Australia",
    "spec": "12.5% · 750 ml",
    "description": "Lychee and passionfruit with a crisp finish. Pair with seafood or spicy Asian dishes.",
    "why": "Fresh, fruity and made for local food.",
    "trade": 61,
    "sell": 129,
    "margin": "53%",
    "tag": "Top margin"
  },
  {
    "category": "Australian & New Zealand White",
    "name": "River Retreat Pinot Grigio 2024",
    "origin": "Murray Darling, Australia",
    "spec": "12.5% · 750 ml",
    "description": "Pear, lime zest and fresh apple. Pair with seafood, Caesar salad or Asian dishes.",
    "why": "Every bottle funds wetland conservation, a story staff can tell.",
    "trade": 61,
    "sell": 129,
    "margin": "53%"
  },
  {
    "category": "Australian & New Zealand White",
    "name": "River Retreat Chardonnay 2024",
    "origin": "Murray Darling, Australia",
    "spec": "13.0% · 750 ml",
    "description": "Nectarine and peach, soft and fruit-driven. Pair with chicken, pork or creamy pasta.",
    "why": "A soft Chardonnay that pleases a crowd.",
    "trade": 62,
    "sell": 129,
    "margin": "52%"
  },
  {
    "category": "Australian & New Zealand White",
    "name": "Sparrow & Barrow Sauvignon Blanc 2024",
    "origin": "Marlborough, New Zealand",
    "spec": "750 ml",
    "description": "Punchy passionfruit and citrus. Pair with oysters or Thai salads.",
    "why": "Marlborough Sauvignon is the easiest white sale there is.",
    "trade": 74,
    "sell": 149,
    "margin": "50%"
  },
  {
    "category": "Australian & New Zealand White",
    "name": "Sparrow & Barrow Pinot Gris 2024",
    "origin": "Marlborough, New Zealand",
    "spec": "13.0% · 750 ml",
    "description": "Ripe pear with a gentle spice. Pair with pork or mildly spiced dishes.",
    "why": "An off-the-beaten-track white for curious guests.",
    "trade": 75,
    "sell": 149,
    "margin": "50%"
  },
  {
    "category": "Australian Wine",
    "name": "Ziegler Fieldstone Riesling 2023",
    "origin": "Eden Valley, Australia",
    "spec": "12.0% · 750 ml",
    "description": "Bright citrus and honeysuckle with natural acidity and a crisp, dry finish. Pair with seafood or spicy dishes.",
    "why": "A dry Riesling built for Asian food.",
    "trade": 99,
    "sell": 199,
    "margin": "50%"
  },
  {
    "category": "Australian Wine",
    "name": "Ziegler Hack Barrow GSM 2022",
    "origin": "Barossa, Australia",
    "spec": "Grenache, Shiraz, Mataro · 13.5% · 750 ml",
    "description": "Earthy black cherry, a lift of pepper spice and soft tannins. Pair with lamb or barbecue.",
    "why": "A blend with a story, made for hand-selling.",
    "trade": 99,
    "sell": 199,
    "margin": "50%"
  },
  {
    "category": "Australian Wine",
    "name": "Ziegler The Brickyard Shiraz 2022",
    "origin": "Barossa, Australia",
    "spec": "13.5% · 750 ml",
    "description": "Rich dark cherry and forest floor, medium-bodied, aged briefly in new French oak. Pair with steak or roast meats.",
    "why": "Barossa Shiraz is the label regulars trust.",
    "trade": 99,
    "sell": 199,
    "margin": "50%"
  },
  {
    "category": "Italian Wine",
    "name": "Levorato Pinot Grigio",
    "origin": "Delle Venezie DOC, Italy",
    "spec": "100% Pinot Grigio · 12% · 750 ml",
    "description": "Green apple, pear and white peach, crisp and refreshing. Pair with grilled fish, sushi or light salads.",
    "why": "The Italian white every guest already knows.",
    "trade": 66,
    "sell": 119,
    "margin": "45%"
  },
  {
    "category": "Italian Wine",
    "name": "Levorato Pinot Grigio Blush",
    "origin": "Puglia IGT, Italy",
    "spec": "100% Pinot Grigio · 12% · 750 ml",
    "description": "Wild strawberry and raspberry, delicate and fresh. Pair with seafood, sushi or serve as an aperitif.",
    "why": "A pale-pink pour that looks as good as it drinks.",
    "trade": 66,
    "sell": 129,
    "margin": "49%",
    "tag": "Rosé"
  },
  {
    "category": "Italian Wine",
    "name": "Levorato Merlot",
    "origin": "Veneto IGT, Italy",
    "spec": "100% Merlot · 12% · 750 ml",
    "description": "Ripe cherry and raspberry, soft tannins, a hint of dark chocolate. Pair with grilled meats or tomato-based pasta.",
    "why": "An easy Italian red for the house pour.",
    "trade": 63,
    "sell": 119,
    "margin": "47%"
  },
  {
    "category": "Italian Wine",
    "name": "Levorato Primitivo",
    "origin": "Puglia IGT, Italy",
    "spec": "100% Primitivo · 13% · 750 ml",
    "description": "Blackberry, black cherry and plum, full-bodied and velvety. Pair with steak, lamb or meat ragù.",
    "why": "A big, ripe southern red at a friendly price.",
    "trade": 72,
    "sell": 129,
    "margin": "44%"
  },
  {
    "category": "Italian Wine",
    "name": "Levorato Montepulciano d'Abruzzo",
    "origin": "DOC, Italy",
    "spec": "100% Montepulciano · 12% · 750 ml",
    "description": "Black cherry and blackberry with licorice and spice. Pair with grilled meats, stews or hard cheese.",
    "why": "The classic trattoria red.",
    "trade": 67,
    "sell": 139,
    "margin": "52%",
    "tag": "Top margin"
  },
  {
    "category": "Italian Wine",
    "name": "Levorato Valpolicella Ripasso Classico Superiore",
    "origin": "DOC, Italy",
    "spec": "Corvina, Corvinone, Rondinella · 14% · 750 ml",
    "description": "Black cherry, plum and fig with cocoa and sweet spice; velvety tannins and a long finish. Aged 12 to 18 months in oak. Pair with braised beef or lamb, rich pasta or aged cheese.",
    "why": "Amarone-style depth at a gentler price.",
    "trade": 107,
    "sell": null,
    "margin": "Ask us"
  },
  {
    "category": "Italian Wine",
    "name": "Levorato Amarone della Valpolicella Classico",
    "origin": "DOCG, Italy",
    "spec": "Corvina, Corvinone, Rondinella · 16% · 750 ml",
    "description": "Dried fruit, black cherry and plum with chocolate and espresso; a long, warm finish. Grapes are dried for three to four months, then the wine spends at least two years in oak. Pair with roasted red meats and aged cheese.",
    "why": "The showpiece Italian for the top of your list.",
    "trade": 175,
    "sell": null,
    "margin": "Ask us",
    "tag": "Premium"
  }
];
const starterPacks = [
  {
    "name": "Bar Starter Pack",
    "image": "https://drankenhandelbrabants.be/imgs/geschenken7.jpg",
    "audience": "For pubs and bars: four Belgian icons",
    "items": [
      "Delirium Tremens × 24",
      "La Chouffe × 24",
      "Duvel × 24",
      "Chimay Bleu × 24"
    ],
    "bottles": 96,
    "trade": 2544,
    "sell": 3744,
    "profit": 1200
  },
  {
    "name": "Pizza Night Pack",
    "image": "https://www.papaiolo.cz/en/assets/images/dscf0420-840x840.jpg",
    "audience": "For pizzerias and casual dining",
    "items": [
      "Duvel × 24",
      "Floris Kriek × 24",
      "Château Maynard 2024 × 6",
      "River Retreat Shiraz 2023 × 6",
      "River Retreat Pinot Grigio 2024 × 6"
    ],
    "bottles": 66,
    "trade": 2256,
    "sell": 4038,
    "profit": 1782
  },
  {
    "name": "Wine List Starter",
    "image": "https://www.vcollectionwines.com/cdn/shop/files/V-Collection_Case-2.jpg?v=1739288701&width=1920",
    "audience": "For restaurants and hotels: eight labels",
    "items": [
      "River Retreat Sauvignon Blanc 2024 × 6",
      "River Retreat Chardonnay 2024 × 6",
      "L'Esquirre 2024 × 6",
      "Roches Roses 2024 × 6",
      "Château Maynard 2024 × 6",
      "Château Lartigue × 6",
      "River Retreat Shiraz 2023 × 6",
      "Ziegler Hack Barrow GSM 2022 × 6"
    ],
    "bottles": 48,
    "trade": 3276,
    "sell": 6672,
    "profit": 3396
  },
  {
    "name": "Trappist & Abbey Shelf",
    "image": "https://cdn.roydespagne.be/img/beers/trappists.jpg",
    "audience": "For bottle shops and minimarts",
    "items": [
      "Chimay Bleu × 24",
      "Rochefort 8 × 24",
      "St Bernardus Abt 12 × 24",
      "Averbode × 24"
    ],
    "bottles": 96,
    "trade": 2592,
    "sell": 3720,
    "profit": 1128
  }
];
const categories = ["All","Belgian Beer","French Red Wine","French Rosé","French White Wine","Australian & New Zealand Red","Australian & New Zealand White","Australian Wine","Italian Wine"];

export default function CataloguePage() {
 const [category,setCategory]=useState("All");
 const [query,setQuery]=useState("");
 const [cart,setCart]=useState<Record<string,number>>({});
 const [cartOpen,setCartOpen]=useState(false);
 const [tastingOfferOpen,setTastingOfferOpen]=useState(false);
 const [featuredIndex,setFeaturedIndex]=useState(0);
 useEffect(()=>{
  const timer=window.setInterval(()=>setFeaturedIndex(current=>(current+1)%featuredSlides.length),4800);
  return ()=>window.clearInterval(timer);
 },[]);
 useEffect(()=>{
  if(sessionStorage.getItem("pc-tasting-offer-dismissed")==="1") return;
  const timer=window.setTimeout(()=>setTastingOfferOpen(true),5000);
  return ()=>window.clearTimeout(timer);
 },[]);
 const dismissTastingOffer=()=>{sessionStorage.setItem("pc-tasting-offer-dismissed","1");setTastingOfferOpen(false);};
 const addToCart=(name:string)=>setCart(current=>({...current,[name]:(current[name]||0)+1}));
 const changeQty=(name:string,delta:number)=>setCart(current=>{const next={...current};const qty=(next[name]||0)+delta;if(qty<=0)delete next[name];else next[name]=qty;return next;});
 const cartLines=products.filter(p=>cart[p.name]).map(p=>({...p,qty:cart[p.name]}));
 const cartCount=cartLines.reduce((sum,p)=>sum+p.qty,0);
 const cartTotal=cartLines.reduce((sum,p)=>sum+p.trade*p.qty,0);
 const whatsappNumber="601114353601";
 const enquiryMessage=cartLines.map(p=>p.name+" × "+p.qty+" — RM "+(p.trade*p.qty).toLocaleString("en-MY")).join("\n");
 const cartWhatsappUrl="https://wa.me/"+whatsappNumber+"?text="+encodeURIComponent("Hello Pure Crafted, I would like to enquire about the following selection:\n\n"+enquiryMessage+"\n\nEstimated trade subtotal: RM "+cartTotal.toLocaleString("en-MY")+"\nPlease confirm stock, final pricing and delivery.");
 const packWhatsappUrl=(packName:string,items:string[])=>"https://wa.me/"+whatsappNumber+"?text="+encodeURIComponent("Hello Pure Crafted, I would like to enquire about the "+packName+".\n\nPack details:\n"+items.join("\n")+"\n\nPlease confirm availability and delivery.");
 const storageBase="https://cdbbjoczekwocxezgmsw.supabase.co/storage/v1/object/public/pure-crafted/";
 const productImageFiles:Record<string,string>={
  "Averbode":"https://www.neodif.eu/616-large_default/AVERBODE.jpg",
  "Chimay Bleu":"https://www.oenodepot.com/1294-thickbox_default/chimay-biere-la-chimay-bleue.jpg",
  "Delirium Nocturnum":"https://mambodelivery.vtexassets.com/arquivos/ids/161584/cerveja-belga-delirium-nocturnum-330ml.jpg?v=637883158363170000",
  "Delirium Tremens":"https://stage-cdn.veluga.kr/files/supplier/10/package_variation/413.png",
  "Duvel":"https://empireliquor.com.au/cdn/shop/files/Duvel.png?v=1758766771",
  "Floris Kriek":"https://shop.raynvillesuperstore.co.uk/cdn/shop/products/floris_kriek_4_1024x1024%402x.png?v=1663253209",
  "Floris Mango":"https://www.neodif.eu/2060-large_default/FLORIS-MANGUE.jpg",
  "La Chouffe":"https://chouffe.com/uploads/Beers/La-Chouffe/La_Chouffe_Blond_Bottle_EU_33cl_DRY.png",
  "Rochefort 8":"https://images.tcdn.com.br/img/img_prod/1053976/cerveja_rochefort_8_330_ml_44863_1_dc95f195db295b2ad04fd821ebc6025f.jpg",
  "St Bernardus Abt 12":"https://images.weserv.nl/?url=bevmo.com%2Fcdn%2Fshop%2Ffiles%2Fa30593ba-f0e4-482f-aac8-a6872fa585ae-padded.png%3Fv%3D1714075656%26width%3D1946",
  "Château Maynard 2024":"https://www.wineconnection.com.sg/cdn/shop/files/bo78_-_ch_teau_maynard_-_bordeaux_-_france_1200x1200.png?v=1756792334",
  "Château Lartigue":"https://www.wineconnection.com.sg/cdn/shop/files/bo79_-_ch_teau_lartigues_-_castillon_c_tes_de_bordeaux_-_france_1_1200x1200.png?v=1756792428",
  "Château Amandine 2021":"https://www.invisible.ru/media/photos/2024/12/07/IMG_8576.webp",
  "Château Lestage Chevillon 2016":"https://static.wixstatic.com/media/58af12_f0205e05c2404a77bb7ee6dec83c871d~mv2.png",
  "Sensation du Château Grand Bourdieu Rouge 2024":"data:image/webp;base64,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",
  "Château La Croix de Pez 2022":"https://images.vivino.com/thumbs/HCSzLjCPT5KSjLgNR0v8LA_pb_600x600.png",
  "Esprit de Chevalier Rouge":"https://delicateapac.com/cdn/shop/files/L_EspritdeChevalier2020.webp?v=1715607163",
  "Roches Roses 2024":"https://img.rtacdn-os.com/20210623/bcb292c7-2084-4c2e-8355-9fa61e364fc6",
  "L'Esquirre 2024":"wine 2.jpeg",
  "Blanc d'Arguin 2024":"Blanc d'Arguin 2024 .jpeg",
  "Sensation du Château Grand Bourdieu Blanc 2022":"https://api.inwine.vn/media/catalog/product/cache/7ac471f764bfabbbdd8d415a925061af/c/h/ch_teau_grand_boudieu_white_copy_1_1.webp",
  "Esprit de Chevalier Blanc 2021":"https://www.honestgrapes.co.uk/cdn/shop/products/l-esprit-de-chevalier-blanc-750_bcd203b5-4a47-4e6d-8490-5ef44fa18aba.jpg?v=1696000268",
  "River Retreat Merlot 2023":"https://cellardwellers.co.nz/cdn/shop/files/TERRME_NEW.png?v=1752573553&width=533",
  "River Retreat Pinot Noir 2022":"River Retreat Pinot Noir 2022 .jpeg",
  "River Retreat Cabernet Sauvignon 2024":"https://www.sanzglobal.co.nz/s/TERRCS_NEW.png",
  "River Retreat Shiraz 2023":"River Retreat Shiraz 2023 .jpeg",
  "Sparrow & Barrow Pinot Noir 2023":"https://worldwine.com.au/cdn/shop/files/Sparrow-Barrow-Pinot-Noir-2023-1.jpg?crop=center&height=1200&v=1776881305&width=1200",
  "River Retreat Sauvignon Blanc 2024":"wine 1.webp",
  "River Retreat Pinot Grigio 2024":"River Retreat Pinot Grigio 2024 .jpeg",
  "River Retreat Chardonnay 2024":"River Retreat Chardonnay 2024 .jpeg",
  "Sparrow & Barrow Sauvignon Blanc 2024":"https://hi-spiritshk.com/cdn/shop/files/4E556A28-6E45-4DF7-86E9-BEDB5CB5F380_550x_1.webp?v=1757076496",
  "Sparrow & Barrow Pinot Gris 2024":"https://images.lasoo.com.au/assets/product/1926047/Sparrow_BarrowPinotGris.webp.6a843ceb50932bc2ac823b16ce71fa68.webp?quality=75&width=3840",
  "Ziegler Fieldstone Riesling 2023":"https://camperdowncellars.com.au/cdn/shop/files/Ziegler-Fieldstone-Riesling_2000x.png?v=1748211103",
  "Ziegler Hack Barrow GSM 2022":"https://worldwine.com.au/cdn/shop/files/Ziegler-Hack-Barrow-GSM-2022.jpg?v=1735903083&width=640",
  "Ziegler The Brickyard Shiraz 2022":"https://www.wineconnection.com.sg/cdn/shop/files/AU213_ZIEGLER_The_Brickyard_-_Shiraz_-_Barossa_Valley_Australia_dab0b472-79d2-4760-97b3-375be51cd380.png?v=1757403529&width=2000",
  "Levorato Pinot Grigio":"wine 4.avif",
  "Levorato Pinot Grigio Blush":"https://www.cantinalevorato.it/wp-content/uploads/2025/07/5-Pinot-Grigio-Blush-Puglia-717x1024.png",
  "Levorato Merlot":"Levorato Merlot .jpeg",
  "Levorato Primitivo":"Levorato Primitivo .jpeg",
  "Levorato Montepulciano d'Abruzzo":"Levorato Montepulciano d'Abruzzo.jpeg",
  "Levorato Valpolicella Ripasso Classico Superiore":"https://openbottle.com.hk/cdn/shop/products/LevoratoValpolicellaRipassoDOCClassico2016.jpg?v=1669688417",
  "Levorato Amarone della Valpolicella Classico":"https://www.cantinalevorato.it/wp-content/uploads/2025/06/Amarone-valpolicella-oro-717x1024.png"
 };
 const imageFor=(name:string)=>{const file=productImageFiles[name];return file?(file.startsWith("data:")?file:file.startsWith("https://")?file+(file.includes("?")?"&":"?")+"pcv=20261217":storageBase+encodeURIComponent(file)):null;};
 const featuredSlides=[
  {kicker:"FEATURED WINE · BORDEAUX",title:"Château Maynard 2024",description:"A characterful Bordeaux selection for a beautifully balanced wine list.",image:imageFor("Château Maynard 2024")||"",href:"/catalogue#products",cta:"DISCOVER WINE"},
  {kicker:"BELGIAN CLASSIC",title:"Duvel",description:"A golden Belgian icon with a crisp finish and unmistakable character.",image:imageFor("Duvel")||"",href:"/catalogue#products",cta:"EXPLORE BEERS"},
  {kicker:"CURATED COLLECTION",title:"The Bar Starter Pack",description:"Four Belgian favourites, thoughtfully assembled for bars and hospitality venues.",image:starterPacks[0].image,href:"/catalogue#products",cta:"VIEW COLLECTION"},
  {kicker:"THE ART OF GIFTING",title:"A gift worth keeping",description:"Discover elegant wine presentation cases and personalised keepsakes for life's special occasions.",image:"https://www.bvwines.com/cdn/shop/files/2400x2400_EntertainingGiftSet_086fd931-72ef-47fe-bb4f-85ffbb0bf756.png?v=1760971089",href:"/gifting",cta:"EXPLORE GIFTS"},
  {kicker:"BORDEAUX · FRANCE",title:"Château Lartigue",description:"A refined French red to add depth and character to a considered wine selection.",image:imageFor("Château Lartigue")||"",href:"/catalogue#products",cta:"VIEW WINE"},
  {kicker:"FRENCH WINE SELECTION",title:"Château Amandine 2021",description:"A distinctive bottle for guests who appreciate a thoughtful French wine list.",image:imageFor("Château Amandine 2021")||"",href:"/catalogue#products",cta:"DISCOVER THE BOTTLE"},
  {kicker:"A CELLAR FAVOURITE",title:"Château Lestage Chevillon 2016",description:"A mature Bordeaux selection for a memorable pour and a more elevated wine offering.",image:imageFor("Château Lestage Chevillon 2016")||"",href:"/catalogue#products",cta:"EXPLORE THE WINE"},
  {kicker:"PERSONALISED GIFTING",title:"The Double-Bottle Keepsake",description:"A warm wooden presentation case for two bottles, ideal for anniversaries and meaningful celebrations.",image:"https://r.rp-static.com/r/catalog/public/d0c75515af86eb82e5492842264d620792bea145/1116/cajas-de-madera-dobles-personalizadas-botellas-de-vino.jpg?lang=es",href:"/gifting",cta:"EXPLORE GIFT PACKAGES"},
  {kicker:"GIFTS FOR EVERY OCCASION",title:"A Classic Wine Gift Box",description:"A timeless wooden presentation for a thoughtful thank-you, celebration or special occasion.",image:"https://images.commerce7.com/grgich-hills-estate/images/large/3btlcspb21tmb-1755291362995.png",href:"/gifting",cta:"VIEW GIFTING"},
  {kicker:"CELEBRATE IN STYLE",title:"Personalised Wedding Keepsake",description:"Make a milestone memorable with a personalised wine keepsake, presented with care.",image:"https://cdn.notonthehighstreet.com/fs/21/82/dfec-6e6c-42d6-ac86-e0d2703c0659/original_personalised-wedding-bottle-gift-box.jpg",href:"/gifting",cta:"DISCOVER WEDDING GIFTS"},
  {kicker:"A GIFT TO REMEMBER",title:"Premium Wine Presentation",description:"An elegant single-bottle case with coordinated accessories for a polished gifting experience.",image:"https://images.commerce7.com/quoin-rock-wines-pty-ltd/images/medium/knorhoek-cab-magnum-2-1763379172771.png",href:"/gifting",cta:"EXPLORE GIFT IDEAS"},
  {kicker:"SPARKLING CELEBRATIONS",title:"Champagne & Celebration Gifts",description:"Thoughtful sparkling-wine presentation for weddings, anniversaries and festive moments.",image:"https://porterslux.com.au/cdn/shop/files/mod-reserve-box_1080x_463259f5-7ed3-4256-bc17-f93d88386a04_1080x864.webp?v=1730481767",href:"/gifting",cta:"BROWSE GIFT PACKAGES"}
 ];
 const filtered=useMemo(()=>products.filter(p=>(category==="All"||p.category===category)&&(`${p.name} ${p.origin} ${p.spec}`.toLowerCase().includes(query.toLowerCase()))),[category,query]);
 return <main className="catalogue-page">
  <div className="catalogue-topline catalogue-topline-full"><Link href="/catalogue">CATALOGUE</Link><Link href="/home#collections">COLLECTIONS</Link><Link href="/food-pairing">FOOD PAIRING</Link><Link href="/wine-tasting">WINE TASTING</Link><Link href="/grapes">GRAPE GUIDE</Link><Link href="/gifting">GIFTING</Link><Link href="/home#story">OUR STORY</Link><Link href="/home#trade">TRADE PARTNERS</Link><Link href="/home#contact">CONTACT</Link><span>TRADE CATALOGUE · 2026 / 27</span><button className="catalogue-cart-trigger" onClick={()=>setCartOpen(true)}>YOUR ENQUIRY BAG ({cartCount})</button></div>
  <section className="catalogue-hero">
   <div className="catalogue-hero-copy"><p className="eyebrow">FINE WINE & BELGIAN BEER · KUALA LUMPUR</p><h1>The art of a<br/><em>well-curated list.</em></h1><p>Exceptional bottles. Exceptional margins. Explore our trade selection of Belgian beers and wines from France, Australia, New Zealand and Italy.</p><div className="catalogue-stats"><span><b>42</b> SELECTED LABELS</span><span><b>RM 22–179</b> TRADE PRICES / BOTTLE</span><span><b>2026 / 27</b> TRADE EDITION</span></div></div>
   <aside className="hero-featured" aria-label="Featured Pure Crafted collections">
    <div className="hero-featured-top"><span>THE PURE CRAFTED EDIT</span><span>{String(featuredIndex+1).padStart(2,"0")} / {String(featuredSlides.length).padStart(2,"0")}</span></div>
    <div className="hero-featured-image">{featuredSlides.map((slide,index)=><img key={slide.title} src={slide.image} alt={slide.title} className={index===featuredIndex?"active":""} loading={index===0?"eager":"lazy"}/>)}</div>
    <div className="hero-featured-info"><span className="eyebrow">{featuredSlides[featuredIndex].kicker}</span><h2>{featuredSlides[featuredIndex].title}</h2><p>{featuredSlides[featuredIndex].description}</p><div className="hero-featured-bottom"><Link href={featuredSlides[featuredIndex].href}>{featuredSlides[featuredIndex].cta} ↗</Link><div className="hero-featured-controls"><button type="button" aria-label="Previous featured item" onClick={()=>setFeaturedIndex(index=>(index+featuredSlides.length-1)%featuredSlides.length)}>←</button><button type="button" aria-label="Next featured item" onClick={()=>setFeaturedIndex(index=>(index+1)%featuredSlides.length)}>→</button></div><div className="hero-featured-dots" aria-label="Choose a featured item">{featuredSlides.map((slide,index)=><button key={slide.title} type="button" aria-label={"Show "+slide.title} aria-current={index===featuredIndex?"true":undefined} className={index===featuredIndex?"active":""} onClick={()=>setFeaturedIndex(index)}/>)}</div></div></div>
   </aside>
  </section>
  <section className="catalogue-intro"><div><span className="eyebrow">THE PURE CRAFTED STANDARD</span><h2>A considered range.<br/><em>Built for good business.</em></h2></div><p>Wines earn 40–60% at the catalogue's suggested bar prices. Belgian beers earn 26–37%. The range brings together recognisable names, house pours and premium bottles, plus La Chouffe in a 20 L keg.</p></section>
  <section className="catalogue-products" id="products"><div className="catalogue-section-head"><div><span className="eyebrow">EXPLORE THE SELECTION</span><h2>Our <em>collection.</em></h2><p>{filtered.length} labels shown · Trade prices in RM per bottle</p></div><input aria-label="Search catalogue" placeholder="Search wines, beers or regions..." value={query} onChange={e=>setQuery(e.target.value)}/></div>
   <div className="catalogue-filters">{categories.map(c=><button key={c} className={category===c?"active":""} onClick={()=>setCategory(c)}>{c}</button>)}</div>
   <div className="catalogue-grid">{filtered.map((p,i)=><article className="catalogue-product" key={p.name}><div className="catalogue-product-top"><span>{String(i+1).padStart(2,"0")} / {p.category.toUpperCase()}</span>{p.tag&&<b>{p.tag}</b>}</div><div className="catalogue-product-image">{imageFor(p.name)?<img src={imageFor(p.name)!} alt={p.name}/>:<div className="catalogue-image-placeholder"><span>PURE CRAFTED</span><small>{p.origin}</small></div>}</div><h3>{p.name}</h3><p className="catalogue-origin">{p.origin} · {p.spec}</p><p className="catalogue-description">{p.description}</p><p className="catalogue-why"><strong>WHY IT SELLS</strong>{p.why}</p><div className="catalogue-prices"><div><small>TRADE</small><b>RM {p.trade}</b></div><div><small>SELL AT</small><b>{p.sell===null?"Ask us":`RM ${p.sell}`}</b></div><div><small>MARGIN</small><b>{p.margin}</b></div></div><button className="catalogue-add-cart" onClick={()=>addToCart(p.name)}>ADD TO ENQUIRY BAG <span>+</span></button></article>)}</div>
   {filtered.length===0&&<p className="catalogue-empty">No products match that search. Try another name or region.</p>}
  </section>
  {cartOpen&&<div className="catalogue-cart-backdrop" onClick={()=>setCartOpen(false)}><aside className="catalogue-cart-drawer" onClick={e=>e.stopPropagation()}><div className="cart-drawer-head"><div><span className="eyebrow">PURE CRAFTED</span><h2>Your enquiry bag</h2></div><button onClick={()=>setCartOpen(false)} aria-label="Close bag">×</button></div>{cartLines.length===0?<p className="cart-empty">Your bag is empty. Add products from the catalogue to start an enquiry.</p>:<><div className="cart-lines">{cartLines.map(p=><div className="cart-line" key={p.name}><div><b>{p.name}</b><small>RM {p.trade} / bottle</small></div><div className="cart-qty"><button onClick={()=>changeQty(p.name,-1)}>−</button><span>{p.qty}</span><button onClick={()=>changeQty(p.name,1)}>+</button></div><strong>RM {(p.trade*p.qty).toLocaleString("en-MY")}</strong></div>)}</div><div className="cart-total"><span>TRADE SUBTOTAL</span><b>RM {cartTotal.toLocaleString("en-MY")}</b></div><a className="cart-enquire" href={cartWhatsappUrl} target="_blank" rel="noopener noreferrer">SEND PRODUCT ENQUIRY ON WHATSAPP ↗</a><p className="cart-note">This is an enquiry bag, not a payment checkout. Stock, final pricing and delivery are confirmed by our team.</p></>}</aside></div>}
  <section className="catalogue-keg"><div className="catalogue-keg-image"><img src="https://www.horecagoedkoop.nl/media/catalog/product/cache/922db6b4267e99c43cb378abc26fefba/l/a/la-chouffe-fust.jpeg" alt="La Chouffe 20 litre keg with branded beer glass" loading="lazy"/></div><div className="catalogue-keg-copy"><span className="eyebrow">ON TAP</span><h2>La Chouffe <em>20 L keg.</em></h2><p>Bring the character of Belgian blonde ale to your bar or event. Available on request; contact our team for keg pricing and availability.</p></div><a href={"https://wa.me/"+whatsappNumber+"?text="+encodeURIComponent("Hello Pure Crafted, I would like to enquire about the La Chouffe 20 L keg. Please share pricing and availability.")} target="_blank" rel="noopener noreferrer">ASK ABOUT KEGS ↗</a></section>
  <section className="starter-section"><div className="catalogue-section-head"><div><span className="eyebrow">READY-MADE FIRST ORDERS</span><h2>Start with <em>a pack.</em></h2><p>Swap any label on request. Pack prices are the sum of trade prices; suggested sell-at values are a guide.</p></div></div><div className="starter-grid">{starterPacks.map((pack:any)=><article className="starter-card" key={pack.name}><div className="starter-card-image"><img src={pack.image} alt={pack.name + " selection"} loading="lazy"/></div><div className="starter-card-body"><span className="eyebrow">STARTER PACK · {pack.bottles} BOTTLES</span><h3>{pack.name}</h3><p>{pack.audience}</p><ul>{pack.items.map((item:string)=><li key={item}>{item}</li>)}</ul><div className="starter-prices"><div><small>PACK PRICE</small><b>RM {pack.trade.toLocaleString("en-MY")}</b></div><div><small>SELLS FOR</small><b>RM {pack.sell.toLocaleString("en-MY")}</b></div></div><p className="starter-profit">Gross profit at suggested prices: <strong>RM {pack.profit.toLocaleString("en-MY")}</strong></p><a href={packWhatsappUrl(pack.name,pack.items)} target="_blank" rel="noopener noreferrer">ENQUIRE ABOUT THIS PACK ↗</a></div></article>)}</div></section>
  <section className="catalogue-order"><span className="eyebrow">TRADE ENQUIRIES</span><h2>Your first order is<br/><em>one conversation away.</em></h2><p>Choose labels from the catalogue or start with a ready-made pack. Send us your product list and quantities; we'll confirm stock and delivery details.</p><a href={"https://wa.me/"+whatsappNumber+"?text="+encodeURIComponent("Hello Pure Crafted, I would like to discuss a trade order. Please contact me.")} target="_blank" rel="noopener noreferrer">TALK TO PURE CRAFTED ↗</a><small>Prices are trade prices in Ringgit Malaysia per bottle and may change with stock and vintage. Suggested sell-at prices are a guide only. For trade use only. For customers aged 21 and above. Please drink responsibly.</small></section>
  {tastingOfferOpen&&<div className="tasting-offer-backdrop" role="presentation" onClick={dismissTastingOffer}><section className="tasting-offer-modal" role="dialog" aria-modal="true" aria-labelledby="tasting-offer-title" onClick={e=>e.stopPropagation()}><button className="tasting-offer-close" onClick={dismissTastingOffer} aria-label="Close offer">×</button><div className="tasting-offer-image" aria-hidden="true"/><div className="tasting-offer-copy"><span className="eyebrow">A LITTLE SOMETHING FROM PURE CRAFTED</span><h2 id="tasting-offer-title">Discover your<br/><em>next favourite.</em></h2><p>Claim a complimentary wine tasting session and explore a selection chosen around your palate.</p><a className="tasting-offer-claim" href="/wine-tasting">CLAIM YOUR FREE TASTING <span>↗</span></a><small>Choose your preferred venue and request a date and time. Session confirmation is subject to availability.</small></div></section></div>}
  <footer className="catalogue-footer"><Link href="/">PURE CRAFTED</Link><span>CURATED EXCELLENCE. CRAFTED FOR YOU.</span><Link href="/">BACK TO HOME ↑</Link></footer>
 </main>;
}
