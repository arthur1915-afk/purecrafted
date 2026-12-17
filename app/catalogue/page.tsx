"use client";

import { useMemo, useState } from "react";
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
  "Levorato Valpolicella Ripasso Classico Superiore":"data:image/webp;base64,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",
  "Levorato Amarone della Valpolicella Classico":"https://www.cantinalevorato.it/wp-content/uploads/2025/06/Amarone-valpolicella-oro-717x1024.png"
 };
 const imageFor=(name:string)=>{const file=productImageFiles[name];return file?(file.startsWith("data:")?file:file.startsWith("https://")?file+(file.includes("?")?"&":"?")+"pcv=20261217":storageBase+encodeURIComponent(file)):null;};
 const filtered=useMemo(()=>products.filter(p=>(category==="All"||p.category===category)&&(`${p.name} ${p.origin} ${p.spec}`.toLowerCase().includes(query.toLowerCase()))),[category,query]);
 return <main className="catalogue-page">
  <div className="catalogue-topline"><Link href="/">PURE CRAFTED</Link><Link href="/grapes">GRAPE GUIDE</Link><span>TRADE CATALOGUE · 2026 / 27</span><button className="catalogue-cart-trigger" onClick={()=>setCartOpen(true)}>YOUR ENQUIRY BAG ({cartCount})</button><Link href="/#contact">CONTACT</Link></div>
  <section className="catalogue-hero"><p className="eyebrow">FINE WINE & BELGIAN BEER · KUALA LUMPUR</p><h1>The art of a<br/><em>well-curated list.</em></h1><p>Exceptional bottles. Exceptional margins. Explore our trade selection of Belgian beers and wines from France, Australia, New Zealand and Italy.</p><div className="catalogue-stats"><span><b>42</b> SELECTED LABELS</span><span><b>RM 22–179</b> TRADE PRICES / BOTTLE</span><span><b>2026 / 27</b> TRADE EDITION</span></div></section>
  <section className="catalogue-intro"><div><span className="eyebrow">THE PURE CRAFTED STANDARD</span><h2>A considered range.<br/><em>Built for good business.</em></h2></div><p>Wines earn 40–60% at the catalogue's suggested bar prices. Belgian beers earn 26–37%. The range brings together recognisable names, house pours and premium bottles, plus La Chouffe in a 20 L keg.</p></section>
  <section className="catalogue-products" id="products"><div className="catalogue-section-head"><div><span className="eyebrow">EXPLORE THE SELECTION</span><h2>Our <em>collection.</em></h2><p>{filtered.length} labels shown · Trade prices in RM per bottle</p></div><input aria-label="Search catalogue" placeholder="Search wines, beers or regions..." value={query} onChange={e=>setQuery(e.target.value)}/></div>
   <div className="catalogue-filters">{categories.map(c=><button key={c} className={category===c?"active":""} onClick={()=>setCategory(c)}>{c}</button>)}</div>
   <div className="catalogue-grid">{filtered.map((p,i)=><article className="catalogue-product" key={p.name}><div className="catalogue-product-top"><span>{String(i+1).padStart(2,"0")} / {p.category.toUpperCase()}</span>{p.tag&&<b>{p.tag}</b>}</div><div className="catalogue-product-image">{imageFor(p.name)?<img src={imageFor(p.name)!} alt={p.name}/>:<div className="catalogue-image-placeholder"><span>PURE CRAFTED</span><small>{p.origin}</small></div>}</div><h3>{p.name}</h3><p className="catalogue-origin">{p.origin} · {p.spec}</p><p className="catalogue-description">{p.description}</p><p className="catalogue-why"><strong>WHY IT SELLS</strong>{p.why}</p><div className="catalogue-prices"><div><small>TRADE</small><b>RM {p.trade}</b></div><div><small>SELL AT</small><b>{p.sell===null?"Ask us":`RM ${p.sell}`}</b></div><div><small>MARGIN</small><b>{p.margin}</b></div></div><button className="catalogue-add-cart" onClick={()=>addToCart(p.name)}>ADD TO ENQUIRY BAG <span>+</span></button></article>)}</div>
   {filtered.length===0&&<p className="catalogue-empty">No products match that search. Try another name or region.</p>}
  </section>
  {cartOpen&&<div className="catalogue-cart-backdrop" onClick={()=>setCartOpen(false)}><aside className="catalogue-cart-drawer" onClick={e=>e.stopPropagation()}><div className="cart-drawer-head"><div><span className="eyebrow">PURE CRAFTED</span><h2>Your enquiry bag</h2></div><button onClick={()=>setCartOpen(false)} aria-label="Close bag">×</button></div>{cartLines.length===0?<p className="cart-empty">Your bag is empty. Add products from the catalogue to start an enquiry.</p>:<><div className="cart-lines">{cartLines.map(p=><div className="cart-line" key={p.name}><div><b>{p.name}</b><small>RM {p.trade} / bottle</small></div><div className="cart-qty"><button onClick={()=>changeQty(p.name,-1)}>−</button><span>{p.qty}</span><button onClick={()=>changeQty(p.name,1)}>+</button></div><strong>RM {(p.trade*p.qty).toLocaleString("en-MY")}</strong></div>)}</div><div className="cart-total"><span>TRADE SUBTOTAL</span><b>RM {cartTotal.toLocaleString("en-MY")}</b></div><a className="cart-enquire" href={cartWhatsappUrl} target="_blank" rel="noopener noreferrer">SEND PRODUCT ENQUIRY ON WHATSAPP ↗</a><p className="cart-note">This is an enquiry bag, not a payment checkout. Stock, final pricing and delivery are confirmed by our team.</p></>}</aside></div>}
  <section className="catalogue-keg"><div><span className="eyebrow">ON TAP</span><h2>La Chouffe <em>20 L keg.</em></h2><p>Available on request. Contact our team for keg pricing and availability.</p></div><a href={"https://wa.me/"+whatsappNumber+"?text="+encodeURIComponent("Hello Pure Crafted, I would like to enquire about the La Chouffe 20 L keg. Please share pricing and availability.")} target="_blank" rel="noopener noreferrer">ASK ABOUT KEGS ↗</a></section>
  <section className="starter-section"><div className="catalogue-section-head"><div><span className="eyebrow">READY-MADE FIRST ORDERS</span><h2>Start with <em>a pack.</em></h2><p>Swap any label on request. Pack prices are the sum of trade prices; suggested sell-at values are a guide.</p></div></div><div className="starter-grid">{starterPacks.map((pack:any)=><article className="starter-card" key={pack.name}><span className="eyebrow">STARTER PACK · {pack.bottles} BOTTLES</span><h3>{pack.name}</h3><p>{pack.audience}</p><ul>{pack.items.map((item:string)=><li key={item}>{item}</li>)}</ul><div className="starter-prices"><div><small>PACK PRICE</small><b>RM {pack.trade.toLocaleString("en-MY")}</b></div><div><small>SELLS FOR</small><b>RM {pack.sell.toLocaleString("en-MY")}</b></div></div><p className="starter-profit">Gross profit at suggested prices: <strong>RM {pack.profit.toLocaleString("en-MY")}</strong></p><a href={packWhatsappUrl(pack.name,pack.items)} target="_blank" rel="noopener noreferrer">ENQUIRE ABOUT THIS PACK ↗</a></article>)}</div></section>
  <section className="catalogue-order"><span className="eyebrow">TRADE ENQUIRIES</span><h2>Your first order is<br/><em>one conversation away.</em></h2><p>Choose labels from the catalogue or start with a ready-made pack. Send us your product list and quantities; we'll confirm stock and delivery details.</p><a href={"https://wa.me/"+whatsappNumber+"?text="+encodeURIComponent("Hello Pure Crafted, I would like to discuss a trade order. Please contact me.")} target="_blank" rel="noopener noreferrer">TALK TO PURE CRAFTED ↗</a><small>Prices are trade prices in Ringgit Malaysia per bottle and may change with stock and vintage. Suggested sell-at prices are a guide only. For trade use only. For customers aged 21 and above. Please drink responsibly.</small></section>
  <footer className="catalogue-footer"><Link href="/">PURE CRAFTED</Link><span>CURATED EXCELLENCE. CRAFTED FOR YOU.</span><Link href="/">BACK TO HOME ↑</Link></footer>
 </main>;
}
