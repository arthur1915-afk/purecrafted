import Link from "next/link";
import { notFound } from "next/navigation";

const varieties = [
["Cabernet Franc","Red","France · Loire Valley and Bordeaux","Fresh, aromatic and elegantly structured, often showing red fruit, herbs and gentle spice.","Raspberry · red cherry · leafy herbs · pepper","Roast chicken, duck, grilled vegetables and soft cheeses.","Château Lartigue and selected Bordeaux blends."],
["Cabernet Sauvignon","Red","France · Bordeaux; also widely grown worldwide","A full-bodied red grape known for dark fruit, firm tannins and the ability to develop complexity with age.","Blackcurrant · blackberry · cedar · tobacco","Steak, lamb, hard cheeses and rich grilled dishes.","Château Maynard, Château Amandine and River Retreat Cabernet Sauvignon."],
["Chardonnay","White","France · Burgundy","A versatile white grape that can be crisp and mineral or rounded and creamy depending on climate and winemaking.","Apple · citrus · peach · butter · vanilla","Roast chicken, seafood, creamy pasta and grilled fish.","River Retreat Chardonnay."],
["Cinsault","Red","Southern France","A light-to-medium-bodied grape valued for soft tannins, fresh fruit and fragrant character. Often used in rosé blends.","Strawberry · raspberry · red flowers","Charcuterie, grilled prawns, salads and Mediterranean dishes.","Roches Roses Provence Rosé."],
["Corvina","Red","Italy · Veneto","A key grape of Valpolicella, known for bright acidity, cherry character and a gently bitter almond finish.","Sour cherry · red berries · herbs · almond","Pasta with tomato sauce, roast pork and aged cheese.","Levorato Valpolicella Ripasso and Amarone."],
["Corvinone","Red","Italy · Veneto","A traditional Valpolicella grape that contributes structure, colour and generous dark-fruit character.","Black cherry · plum · spice","Braised beef, lamb and rich mushroom dishes.","Levorato Valpolicella Ripasso and Amarone."],
["Gamay","Red","France · Beaujolais","A bright, juicy red grape usually made in a fresh, fruit-forward style with gentle tannins.","Red cherry · raspberry · violet","Roast chicken, charcuterie, salmon and light dishes.","Explore with our team."],
["Grenache","Red","Spain and Southern France","A generous, warm-climate grape with ripe red fruit, soft tannins and subtle spice.","Strawberry · raspberry · white pepper · herbs","Lamb, barbecue, grilled vegetables and Mediterranean cuisine.","Ziegler Hack Barrow GSM and Roches Roses Rosé."],
["Malbec","Red","France · Cahors; Argentina","A deeply coloured red grape with plush fruit, moderate acidity and a smooth, substantial palate.","Black plum · blackberry · cocoa · violet","Grilled steak, barbecue, burgers and mature cheeses.","Explore with our team."],
["Merlot","Red","France · Bordeaux","Approachable and rounded, Merlot often brings soft tannins, generous fruit and a supple texture.","Plum · black cherry · chocolate · herbs","Roast duck, beef, tomato-based pasta and semi-hard cheeses.","Château Maynard, Château Amandine, River Retreat Merlot and Levorato Merlot."],
["Montepulciano","Red","Italy · Abruzzo","A richly coloured Italian red grape with ripe dark fruit, gentle spice and a satisfying, food-friendly structure.","Black cherry · blackberry · liquorice","Grilled meats, hearty pasta, stews and hard cheese.","Levorato Montepulciano d'Abruzzo."],
["Pinot Gris","White","France · Alsace; Italy as Pinot Grigio","A versatile grape ranging from light and crisp to richer, gently spiced styles.","Pear · apple · citrus · soft spice","Pork, seafood, salads and mildly spiced dishes.","River Retreat Pinot Grigio, Sparrow & Barrow Pinot Gris and Levorato Pinot Grigio."],
["Pinot Noir","Red","France · Burgundy","A delicate, expressive red grape prized for its perfume, fine acidity and silky tannins.","Red cherry · strawberry · forest floor · spice","Duck, salmon, mushrooms, roast chicken and soft cheeses.","River Retreat Pinot Noir and Sparrow & Barrow Pinot Noir."],
["Primitivo","Red","Italy · Puglia","A sun-loving southern Italian grape that produces generous, ripe wines with a warming, rounded character.","Blackberry · black cherry · plum · sweet spice","Barbecue, lamb, grilled sausages and rich tomato pasta.","Levorato Primitivo."],
["Riesling","White","Germany; also grown in Australia","Highly aromatic and naturally high in acidity, Riesling can be bone-dry or beautifully sweet while retaining freshness.","Lime · green apple · peach · floral notes","Spicy Asian dishes, seafood, pork and aromatic cuisine.","Ziegler Fieldstone Riesling."],
["Rondinella","Red","Italy · Veneto","A traditional Valpolicella blending grape, valued for reliable colour, fresh fruit and structure.","Red cherry · herbs · gentle spice","Roast meats, pasta and aged cheeses.","Levorato Valpolicella Ripasso and Amarone."],
["Sauvignon Blanc","White","France · Loire Valley and Bordeaux; New Zealand","A lively, aromatic white grape known for crisp acidity and fresh citrus or tropical-fruit flavours.","Grapefruit · lime · passionfruit · fresh herbs","Oysters, goat's cheese, seafood, salads and Thai dishes.","Blanc d'Arguin, L'Esquirre, River Retreat and Sparrow & Barrow Sauvignon Blanc."],
["Sémillon","White","France · Bordeaux","A supple white grape often blended with Sauvignon Blanc, bringing texture and a waxy, honeyed depth with age.","Lemon · yellow apple · lanolin · honey","Seafood, roast chicken, creamy dishes and richer fish.","L'Esquirre and selected Bordeaux Blanc wines."],
["Shiraz / Syrah","Red","France · Rhône Valley; Australia as Shiraz","The same grape known by two names, producing styles from peppery and savoury to rich and full-bodied.","Blackberry · plum · black pepper · smoked spice","Steak, barbecue, lamb and bold, spiced dishes.","River Retreat Shiraz and Ziegler The Brickyard Shiraz."],
["Tempranillo","Red","Spain · Rioja and Ribera del Duero","A versatile Spanish red grape with balanced acidity and flavours that range from fresh cherry to savoury oak-aged complexity.","Cherry · plum · leather · tobacco","Roast lamb, tapas, grilled meats and Manchego.","Explore with our team."]
] as const;

const slugify = (name:string) => name.toLowerCase().replace(/\//g,"-").replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"");
const photo = (name:string) => {
 const n=name.toLowerCase();
 if(n.includes("chardonnay")||n.includes("gris")||n.includes("riesling")||n.includes("sauvignon")||n.includes("sémillon")) return "https://images.unsplash.com/photo-1537640538966-79f369143f8f?auto=format&fit=crop&w=1500&q=85";
 if(n.includes("pinot")) return "https://res.cloudinary.com/htt8g4cd/image/upload/w_1440%2Ch_960%2Cc_lfill%2Cg_center%2Cf_auto%2Cq_auto/wp/03_25_Pinot_Noir_INSET_GettyImages-541209730_1920x1280";
 return "https://lagrappe.ch/cdn/shop/articles/Cabernet-sauvignon-copyright-Giorgio-Skory-carre-min_74738363-ef60-4648-9864-473a3a32c72f.jpg?v=1754924192";
};

export function generateStaticParams(){ return varieties.map(v=>({slug:slugify(v[0])})); }

export default async function GrapeDetailPage({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params;
 const index=varieties.findIndex(v=>slugify(v[0])===slug);
 if(index<0) notFound();
 const g=varieties[index];
 const prev=varieties[(index-1+varieties.length)%varieties.length];
 const next=varieties[(index+1)%varieties.length];
 const title=g[0];
 return <main className="grapes-page grape-detail-page">
  <header className="grapes-nav"><Link href="/" className="grapes-wordmark">PURE CRAFTED <small>CURATED EXCELLENCE</small></Link><nav><Link href="/">HOME</Link><Link href="/catalogue">CATALOGUE</Link><Link href="/grapes" className="current">GRAPE GUIDE</Link><Link href="/#contact">CONTACT</Link></nav></header>
  <div className="grape-detail-wrap">
   <div className="grape-breadcrumb"><Link href="/">Home</Link><span>/</span><Link href="/grapes">Grapes</Link><span>/</span><span>{title}</span></div>
   <div className="grape-prev-next"><Link href={"/grapes/"+slugify(prev[0])}>‹ {prev[0]}</Link><Link href={"/grapes/"+slugify(next[0])}>{next[0]} ›</Link></div>
   <section className="grape-detail-hero">
    <div className="grape-detail-copy"><span className="eyebrow">{g[1].toUpperCase()} GRAPE · {g[2].toUpperCase()}</span><h1>{title}</h1><p>{g[3]}</p><Link href="/grapes">← BACK TO GRAPE GUIDE</Link></div>
    <figure><img src={photo(title)} alt={title+" wine grapes growing on the vine"}/><figcaption>{title} grape variety · Pure Crafted wine guide</figcaption></figure>
   </section>
   <nav className="grape-detail-tabs"><a href="#overview">Overview</a><a href="#flavour">Flavour profile</a><a href="#pairing">Food pairing</a><a href="#range">Pure Crafted range</a></nav>
   <section className="grape-detail-content" id="overview"><span className="eyebrow">GET TO KNOW THE GRAPE</span><h2>Overview</h2><p>{g[3]}</p><div className="grape-facts"><div><small>GRAPE COLOUR</small><strong>{g[1]}</strong></div><div><small>KEY ORIGINS</small><strong>{g[2]}</strong></div><div><small>ALSO EXPLORE</small><strong>{title}</strong></div></div></section>
   <section className="grape-detail-content grape-detail-pale" id="flavour"><span className="eyebrow">WHAT TO EXPECT IN THE GLASS</span><h2>Flavour profile</h2><p>{g[4]}</p></section>
   <section className="grape-detail-content" id="pairing"><span className="eyebrow">AT THE TABLE</span><h2>Food pairing</h2><p>{g[5]}</p></section>
   <section className="grape-detail-content grape-detail-pale" id="range"><span className="eyebrow">DISCOVER OUR SELECTION</span><h2>In the Pure Crafted range</h2><p>{g[6]}</p><Link href="/catalogue">EXPLORE THE CATALOGUE ↗</Link></section>
   <div className="grape-bottom-nav"><Link href={"/grapes/"+slugify(prev[0])}>← {prev[0]}</Link><Link href="/grapes">ALL GRAPE VARIETIES</Link><Link href={"/grapes/"+slugify(next[0])}>{next[0]} →</Link></div>
  </div>
  <footer className="grapes-footer"><Link href="/">PURE CRAFTED</Link><span>CURATED EXCELLENCE. CRAFTED FOR YOU.</span><Link href="/#contact">GET IN TOUCH ↗</Link></footer>
 </main>;
}
