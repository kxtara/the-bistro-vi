import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import { ArrowUpRight, ArrowRight, Coffee, Clock3, MapPin, Phone, Mail, Menu, X, Sun, Utensils, ShoppingBag, Star, Leaf, ChevronDown, Facebook, Instagram } from "lucide-react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const ORDER_URL = "https://the-bistro-st-croix.cloveronline.com/menu/all";
const MAP_URL = "https://maps.google.com/?q=5030+Anchor+Way+Ste+1+Christiansted+St+Croix+00820";
const FACEBOOK_URL = "https://www.facebook.com/thebistrousvi/";
const INSTAGRAM_URL = "https://www.instagram.com/the_bistro_vi/";
const photos = {
  coffee: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=1400&q=85",
  iced: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=900&q=85",
  pastry: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=900&q=85",
  sandwich: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=900&q=85",
  cafe: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1100&q=85",
};
const navigation = [{ label: "Menu", id: "menu" }, { label: "About", id: "about" }, { label: "Gallery", id: "gallery" }, { label: "Reviews", id: "reviews" }, { label: "Visit Us", id: "location" }, { label: "Contact", id: "contact" }];
const categories = [
  { title: "Specialty Coffee & Drinks", subtitle: "A little cup of happiness", image: photos.iced, icon: Coffee, items: [
    { name: "Extreme Toffee Coffee", description: "Our signature espresso blend with decadent toffee notes. Hot or iced.", badge: "Local favorite" },
    { name: "Almond Caramel Latte", description: "Bold espresso, velvety milk, roasted almond syrup & caramel drizzle.", badge: "" },
    { name: "Fresh Island Fruit Smoothies", description: "Real tropical fruits, blended fresh for an island pick-me-up.", badge: "Refreshing" },
    { name: "Artisan Teas & Espresso Classics", description: "Cappuccinos, Americanos, cold brew, and curated hot & iced teas.", badge: "" },
  ] },
  { title: "Breakfast & Fresh Pastries", subtitle: "Start your day the delicious way", image: photos.pastry, icon: Sun, items: [
    { name: "Guava Cheese Quesito", description: "Warm, flaky pastry with sweet tropical guava and creamy cheese.", badge: "Must try" },
    { name: "Signature Breakfast Wraps", description: "Fluffy eggs, melted cheese & your choice of savory breakfast proteins.", badge: "" },
    { name: "Freshly Baked Bagels & Muffins", description: "Toasted bagels, cream cheese & favorites like Orange Cranberry Muffins.", badge: "" },
  ] },
  { title: "Lunch, Sandwiches & Catering", subtitle: "Fresh flavors for your afternoon", image: photos.sandwich, icon: Utensils, items: [
    { name: "Specialty Sandwiches & Wraps", description: "Deli classics and island-inspired wraps on fresh artisan bread.", badge: "" },
    { name: "Chicken Caesar & Fresh Salads", description: "Crisp romaine, parmesan, croutons & grilled chicken with Caesar dressing.", badge: "" },
    { name: "House Soups & Daily Lunch Specials", description: "Chef-crafted soups and hearty midday specials.", badge: "Daily special" },
  ] },
];
const gallery = [
  { image: photos.iced, caption: "A sip of something special", description: "Hand-crafted iced lattes & specialty coffees" },
  { image: photos.pastry, caption: "Fresh from the oven", description: "Warm pastries & morning breakfast favorites" },
  { image: photos.sandwich, caption: "Made fresh, just for you", description: "Fresh lunch wraps, sandwiches & salads" },
  { image: photos.cafe, caption: "Stay a little longer", description: "A welcoming cafe atmosphere" },
];
const reviews = [
  { name: "Daniel S.", initial: "D", quote: "Best specialty coffee on island!! The Extreme Toffee Coffee is the best. Always a perfect choice for breakfast in the mornings—great wraps, sandwiches, fruit smoothies. Service is always warm and friendly." },
  { name: "Nowel G.", initial: "N", quote: "My son had a Caesar salad and a smoothie, and I had an almond caramel latte. Everything was amazing and the smoothies were great. We will definitely be back!" },
  // { name: "Local Regular", initial: "L", quote: "The guava cheese quesito was still warm when I got it—so good. Breakfast wraps are solid too, and ordering is quick and easy when they get busy. Definitely worth stopping by." },
];
export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: "The Bistro VI | Specialty Coffee & Island Eats in St. Croix" },
    { name: "description", content: "Your morning coffee and island cafe ritual. Enjoy specialty coffee, fresh breakfast and lunch in Gallows Bay, Christiansted. Order pickup online." },
    { property: "og:title", content: "The Bistro VI — Your Island Cafe Ritual" },
    { property: "og:description", content: "Specialty coffee, fresh breakfast & island eats in Christiansted, St. Croix. Order ahead or stop by Gallows Bay." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: Bistro,
});
function Logo({ footer = false }: { footer?: boolean }) {
  return <img className={`bistro-logo ${footer ? "footer-logo" : ""}`} src="/bistro-logo.png" aria-label="The Bistro VI"/>
}
function OrderLink({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <a className={`button button-primary ${className}`} href={ORDER_URL} target="_blank" rel="noopener noreferrer">{children}<ArrowUpRight size={17} /></a>;
}
function Bistro() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [selectedPhoto, setSelectedPhoto] = useState<(typeof gallery)[number] | null>(null);
  useEffect(() => { setHydrated(true); }, []);
  function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const body = [
      `Name: ${formData.get("name") ?? ""}`,
      `Email: ${formData.get("email") ?? ""}`,
      `Phone: ${formData.get("phone") || "Not provided"}`,
      "",
      "Gathering details:",
      `${formData.get("message") ?? ""}`,
    ].join("\n");
    const query = new URLSearchParams({
      subject: "Gathering inquiry — The Bistro VI",
      body,
    });

    // window.location.href = `mailto:eat@thebistrovi.com?${query.toString()}`;
    window.location.href = `mailto:hello@kiarahoheb.com?${query.toString()}`;
    
  }
  return <>
    <a href="#main" className="skip-link">Skip to content</a>
    <div className="announcement"><span>Your Gallows Bay cafe stop.</span><span className="announcement-location"><MapPin size={12} /> GALLOWS BAY, ST. CROIX</span></div>
    <header className="site-header">
      <div className="container navbar">
        <a href="#" className="brand" aria-label="The Bistro VI home"><Logo /><span className="brand-wording">The Bistro VI<small>COFFEE & EATERY · ST. CROIX</small></span></a>
        <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(link => <a key={link.id} href={`#${link.id}`}>{link.label}</a>)}</nav>
        <div className="header-actions"><OrderLink>Order Online</OrderLink>{hydrated && <button className="mobile-toggle" aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>}</div>
      </div>
      {menuOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{navigation.map(link => <a href={`#${link.id}`} key={link.id} onClick={() => setMenuOpen(false)}>{link.label}<ArrowUpRight size={16} /></a>)}</nav>}
    </header>
    <main id="main">
      <section className="hero">
        <div className="hero-copy"><div className="hero-copy-inner">
          <p className="eyebrow"><span /> GALLOWS BAY · CHRISTIANSTED, USVI</p>
          <h1>Your morning coffee & <em>island cafe ritual.</em></h1>
          <p className="hero-description">Hand-crafted espresso, warm guava quesitos, and island-inspired favorites for your day in St. Croix.</p>
          <div className="hero-buttons"><OrderLink>Order Pickup</OrderLink><a className="button button-outline" href="#menu">Explore Featured Menu<ArrowRight size={16} /></a></div>
          <div className="hero-social-proof"><span className="stars" aria-label="4.5 out of 5 stars">★★★★★</span><span><strong>4.5</strong> on Google <span className="proof-divider">|</span> A Gallows Bay favorite</span></div>
        </div></div>
        <div className="hero-photo"><img src={photos.coffee} alt="A freshly prepared latte on a warm wooden cafe table" fetchPriority="high" /><div className="photo-note"><Coffee size={22} strokeWidth={1.5} /><span>A cup worth slowing down for.<small>POURED FRESH IN GALLOWS BAY.</small></span></div><span className="hero-photo-label">YOUR DAILY DOSE OF ISLAND GOODNESS</span></div>
        <a className="scroll-cue" href="#menu" aria-label="Discover cafe favorites"><ChevronDown size={18} /></a>
      </section>
      <div className="highlights"><div className="container highlights-inner"><span><Clock3 />Mon–Fri 7am–3pm · Sat 8am–3pm</span><span><ShoppingBag />Fast online ordering</span><span><Sun />Indoor A/C & breezy patio seating</span></div></div>
      <section id="menu" className="section menu-section"><div className="container">
        <div className="section-heading"><p className="eyebrow">FRESHLY MADE, EVERY DAY</p><h2>Cafe Favorites</h2><p>A little sweet. A little savory. Always made with care.<br />Explore a taste of our menu, then make it yours.</p></div>
        <div className="menu-grid">{categories.map(category => <article className="menu-card" key={category.title}><div className="menu-image"><img src={category.image} alt={category.title} loading="lazy" /><span className="menu-icon"><category.icon size={20} strokeWidth={1.5} /></span></div><div className="menu-card-content"><h3>{category.title}</h3><p className="category-subtitle">{category.subtitle}</p><div className="menu-items">{category.items.map(item => <div className="menu-item" key={item.name}><h4>{item.name}{item.badge && <span className="item-badge">{item.badge}</span>}</h4><p>{item.description}</p></div>)}</div></div></article>)}</div>
        <div className="menu-bottom"><span>Browse the complete selection and current prices.</span><OrderLink>See Full Menu & Prices</OrderLink></div>
      </div></section>
      <section id="about" className="section about-section"><div className="container about-grid"><div className="about-photo"><img src="/bistro-in2.webp" alt="Warm cafe seating with wooden tables and greenery — an illustrative cafe photo" loading="lazy" /><div className="about-stamp"><Coffee size={28} strokeWidth={1.2} /><span className="text-sm">Good food.<br /><em className=" text-base">Great company.</em></span></div></div><div className="about-copy"><p className="eyebrow">A LITTLE ABOUT THE BISTRO VI</p><h2>Great coffee.<br />Warm hospitality.<br /><em>That island feeling.</em></h2><p>Just outside downtown Christiansted, The Bistro is a convenient stop for island residents, commuters, and visitors alike.</p><p>Drop in for a quick coffee break or settle in and enjoy the relaxed pace of Gallows Bay.</p><div className="about-features"><div><Sun /><span><strong>Dine-In or Patio</strong><small>Cool indoor comfort or a breezy outdoor seat.</small></span></div><div><ShoppingBag /><span><strong>Order Ahead Online</strong><small>Less waiting. More enjoying. Easy pickup.</small></span></div><div><Utensils /><span><strong>Catering & Private Events</strong><small>Fresh platters & breakfast spreads for your gathering.</small></span></div></div><a href="#contact" className="text-link">Let’s talk about your next gathering<ArrowUpRight size={17} /></a></div></div></section>
      <section id="gallery" className="section gallery-section"><div className="container"><div className="section-heading"><p className="eyebrow">COFFEE, COMFORT & GOOD COMPANY</p><h2>Inside The Bistro</h2><p>A little inspiration for your next coffee break.</p></div><div className="gallery-grid">{gallery.map(photo => <button className="gallery-photo" key={photo.caption} onClick={() => setSelectedPhoto(photo)} aria-label={`View photo: ${photo.description}`}><img src={photo.image} alt={photo.description} loading="lazy" /><span>{photo.caption}<ArrowUpRight size={19} /></span></button>)}</div><p className="photo-disclaimer">Cafe & food inspiration · Sample photography, not actual photos of The Bistro VI</p></div></section>
      <section id="reviews" className="section reviews-section"><div className="container"><div className="section-heading"><p className="eyebrow">A NEIGHBORHOOD FAVORITE</p><h2>Loved by Locals & Visitors</h2><div className="rating-summary"><span className="google-letter">G</span><strong>4.5</strong><span className="stars" aria-hidden="true">★★★★★</span><span>420+ Google reviews</span></div></div><div className="reviews-grid">{reviews.map(review => <article className="review-card" key={review.name}><div className="review-top"><span className="stars" aria-label="5 out of 5 stars">★★★★★</span><span className="quote-mark">“</span></div><blockquote>{review.quote}</blockquote><div className="review-person"><span className="review-avatar">{review.initial}</span><span><strong>{review.name}</strong><small>Google review</small></span><span className="google-letter">G</span></div></article>)}</div></div></section>
      <section id="location" className="section location-section"><div className="container location-grid"><div className="location-copy"><p className="eyebrow">YOUR TABLE IS WAITING</p><h2>Stop by &<br /><em>say hello.</em></h2><p>Find us in Gallows Bay, across from the Post Office.<br />Easy parking. Great coffee. A warm welcome.</p><div className="contact-line"><MapPin /><span><strong>The Bistro VI</strong><small>5030 Anchor Way, Suite 1, Gallows Bay<br />Christiansted, St. Croix, USVI 00820</small></span></div><a className="contact-line" href="tel:+13407722435"><Phone /><span>(340) 772-2435</span></a><a className="contact-line" href="mailto:eat@thebistrovi.com"><Mail /><span>eat@thebistrovi.com</span></a><div className="hours"><h3><Clock3 size={17} /> A good time to stop in</h3><div><span>Monday – Friday</span><strong>7:00 AM – 3:00 PM</strong></div><div><span>Saturday</span><strong>8:00 AM – 3:00 PM</strong></div><div><span>Sunday</span><strong>Closed</strong></div></div><div className="location-buttons"><OrderLink>Start Your Online Order</OrderLink><a className="text-link" href={MAP_URL} target="_blank" rel="noopener noreferrer">Get Directions<ArrowUpRight size={16} /></a></div></div><div className="map-card"><iframe title="The Bistro VI location in Gallows Bay" src="https://maps.google.com/maps?q=5030%20Anchor%20Way%20Christiansted%20St%20Croix&t=&z=16&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /><a href={MAP_URL} target="_blank" rel="noopener noreferrer" className="map-caption"><span><MapPin size={20} /><strong>A little off the beaten path.<small>Right where you want to be.</small></strong></span><ArrowUpRight size={22} /></a></div></div></section>
      <section className="closing-banner"><div className="container"><div><p className="eyebrow">FRESH FOOD. GOOD COFFEE. ISLAND TIME.</p><h2>Your next favorite is waiting.</h2></div><OrderLink>Order Online<ArrowRight size={17} /></OrderLink></div></section>
      <section id="contact" className="section contact-section"><div className="container contact-layout"><div className="contact-intro"><p className="eyebrow">PLANNING AN EVENT?</p><h2>Let’s make it <em>special.</em></h2><p>Share the date, group size, and what you have in mind.</p></div><form className="contact-form" onSubmit={handleContactSubmit}><div className="contact-fields"><label className="contact-field">Name<input name="name" type="text" autoComplete="name" required /></label><label className="contact-field">Email<input name="email" type="email" autoComplete="email" required /></label><label className="contact-field">Phone (optional)<input name="phone" type="tel" autoComplete="tel" /></label></div><label className="contact-field">Event details<textarea name="message" rows={5} required /></label><div className="contact-form-footer"><p>Submitting opens your email app with your inquiry ready to send.</p><button className="button button-primary" type="submit">Send inquiry<ArrowUpRight size={17} /></button></div></form></div></section>
    </main>
    <footer><div className="container footer-main"><a href="#" aria-label="The Bistro VI home"><Logo footer /></a><div className="footer-brand"><h3>The Bistro VI</h3><p>Coffee and Eatery · St. Croix, U.S. Virgin Islands</p><span>A little coffee. A little island time.</span></div><div className="footer-links"><a href={ORDER_URL} target="_blank" rel="noopener noreferrer">Order Online<ArrowUpRight size={15} /></a><a href="tel:+13407722435">Call (340) 772-2435</a><a href={MAP_URL} target="_blank" rel="noopener noreferrer">Get Directions<ArrowUpRight size={15} /></a><div className="footer-social"><a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" aria-label="The Bistro VI on Facebook"><Facebook size={16} /><span>Facebook</span></a><a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="The Bistro VI on Instagram"><Instagram size={16} /><span>Instagram</span></a></div></div></div><div className="container footer-bottom"><span>© 2026 The Bistro, Coffee and Eatery St. Croix. All rights reserved.</span><span>MADE FRESH. SERVED WITH LOVE.<Leaf size={12} /></span></div></footer>
    <a className="one-tap-call" href="tel:+17576399586" aria-label="Call The Bistro VI at (340) 772-2435"><Phone size={20} /><span>Call</span></a>
    <Dialog open={selectedPhoto !== null} onOpenChange={open => { if (!open) setSelectedPhoto(null); }}><DialogContent className="gallery-dialog">{selectedPhoto && <><DialogTitle>{selectedPhoto.caption}</DialogTitle><DialogDescription>{selectedPhoto.description} · Sample photography</DialogDescription><img src={selectedPhoto.image} alt={selectedPhoto.description} /></>}</DialogContent></Dialog>
  </>;
}
