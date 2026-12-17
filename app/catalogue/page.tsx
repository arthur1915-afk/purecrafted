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
  "Sensation du Château Grand Bourdieu Rouge 2024":"https://winevn.com/wp-content/uploads/2021/02/R%C6%B0%E1%BB%A3u-Vang-Sensation-Grand-Bourdieu.jpg",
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
 const imageFor=(name:string)=>{const file=productImageFiles[name];return file?(file.startsWith("https://")?file+(file.includes("?")?"&":"?")+"pcv=20261217":storageBase+encodeURIComponent(file)):null;};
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
