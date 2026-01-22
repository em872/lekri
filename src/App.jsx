import { useCallback, useEffect, useRef, useState } from "react";
import {
  Link,
  NavLink,
  Outlet,
  Route,
  Routes,
  useOutletContext,
} from "react-router-dom";

const BOOKING_IFRAME_SRC = [
  "http://localhost:8080/book/bd1f2c21?primary=004cff",
  "&headerBg=fff5f5&headerIcons=8c01fe&layout=default&lang=swedish",
  "&textSize=big&prices=1&config=%7B%22appearance%22%3A%7B%22primaryColor%22%3A%22%23004cff%22%2C%22headerBg%22%3A%22%23fff5f5%22%2C%22headerIcons%22%3A%22%238c01fe%22%2C%22logoUrl%22%3A%22%22%2C%22hideBranding%22%3Afalse%7D%2C%22content%22%3A%7B%22startHeading%22%3A%22boka+din+klipptid%22%2C%22startText%22%3A%22v%C3%A4lj+%C3%B6nskad+tj%C3%A4nst%22%2C%22categoryHeading%22%3A%22v%C3%A4lj+kategori%22%2C%22categoryText%22%3A%22%22%2C%22serviceHeading%22%3A%22%22%2C%22serviceText%22%3A%22%22%2C%22schedulingHeading%22%3A%22Datum+%26+tid%22%2C%22schedulingText%22%3A%22Valj+ett+datum+och+tid+som+passar+dig.%22%2C%22contactHeading%22%3A%22Snart+klart%22%2C%22contactText%22%3A%22Ange+kontaktuppgifter+for+att+slutfora+bokningen.%22%2C%22contactButton%22%3A%22Boka%22%2C%22confirmationHeading%22%3A%22Tack+for+din+bokning%21%22%2C%22confirmationText%22%3A%22Vi+har+mottagit+din+bokning+och+skickat+en+bekr%C3%A4ftelse+till+din+e-post.%22%7D%2C%22general%22%3A%7B%22serviceArea%22%3A%22address%22%2C%22showServiceAreaStep%22%3Afalse%2C%22layout%22%3A%22default%22%2C%22datePicker%22%3A%22available%22%2C%22language%22%3A%22Swedish%22%2C%22textSize%22%3A%22Big%22%2C%22showPrices%22%3Atrue%2C%22includeTax%22%3Atrue%2C%22autoAdvance%22%3Atrue%2C%22allowCoupons%22%3Afalse%2C%22showAllSteps%22%3Afalse%2C%22showDuration%22%3Afalse%2C%22limitAnimations%22%3Afalse%2C%22use24h%22%3Afalse%2C%22allowMulti%22%3Afalse%2C%22brandingLocked%22%3Atrue%7D%2C%22customQuestions%22%3A%5B%5D%2C%22services%22%3A%5B%7B%22id%22%3A%22svc-1765530333528%22%2C%22title%22%3A%22test%22%2C%22description%22%3A%22%22%2C%22duration%22%3A%221h%22%2C%22price%22%3A%220+kr%22%2C%22categoryId%22%3A%22cat-1765529622981%22%2C%22visible%22%3Atrue%7D%2C%7B%22id%22%3A%22svc-1769083330276%22%2C%22title%22%3A%22kort+h%C3%A5r%22%2C%22description%22%3A%22%22%2C%22duration%22%3A%221h%22%2C%22price%22%3A%220+kr%22%2C%22categoryId%22%3A%22cat-1769083322314%22%2C%22visible%22%3Atrue%7D%5D%2C%22categories%22%3A%5B%7B%22id%22%3A%22cat-1765529622981%22%2C%22name%22%3A%22bilv%C3%A5rd%22%2C%22description%22%3A%22%22%2C%22visible%22%3Atrue%7D%2C%7B%22id%22%3A%22cat-1769083322314%22%2C%22name%22%3A%22man%22%2C%22description%22%3A%22%22%2C%22visible%22%3Atrue%7D%5D%2C%22territories%22%3A%5B%7B%22id%22%3A1765303858282%2C%22name%22%3A%22Sandviken%22%2C%22city%22%3A%22City%22%2C%22country%22%3A%22Country%22%2C%22status%22%3A%22disabled%22%2C%22method%22%3A%22polygon%22%2C%22points%22%3A%5B%7B%22id%22%3A1765303840800%2C%22lat%22%3A60.64185094223452%2C%22lng%22%3A16.682895721054063%7D%2C%7B%22id%22%3A1765303841533%2C%22lat%22%3A60.69096289127516%2C%22lng%22%3A16.783145965194688%7D%2C%7B%22id%22%3A1765303843265%2C%22lat%22%3A60.69566832093011%2C%22lng%22%3A17.122348846054063%7D%2C%7B%22id%22%3A1765303843927%2C%22lat%22%3A60.670788965412136%2C%22lng%22%3A17.180027068710313%7D%2C%7B%22id%22%3A1765303845052%2C%22lat%22%3A60.616256160002536%2C%22lng%22%3A17.033084930038438%7D%2C%7B%22id%22%3A1765303846128%2C%22lat%22%3A60.593338340841896%2C%22lng%22%3A16.751560271835313%7D%5D%2C%22timezone%22%3A%22Europe%2FStockholm%22%2C%22providers%22%3A%5B%22A1%22%2C%22B2%22%5D%7D%2C%7B%22id%22%3A1765385236369%2C%22name%22%3A%22New+Territory%22%2C%22city%22%3A%22City%22%2C%22country%22%3A%22Country%22%2C%22status%22%3A%22active%22%2C%22method%22%3A%22polygon%22%2C%22points%22%3A%5B%7B%22id%22%3A1765385232788%2C%22lat%22%3A60.650938935491325%2C%22lng%22%3A16.817505062675462%7D%2C%7B%22id%22%3A1765385233358%2C%22lat%22%3A60.63309711863584%2C%22lng%22%3A16.680175961112962%7D%2C%7B%22id%22%3A1765385233844%2C%22lat%22%3A60.58119878908906%2C%22lng%22%3A16.707641781425462%7D%2C%7B%22id%22%3A1765385234280%2C%22lat%22%3A60.58794354775371%2C%22lng%22%3A16.802398861503587%7D%5D%2C%22timezone%22%3A%22Europe%2FStockholm%22%2C%22providers%22%3A%5B%22A1%22%2C%22B2%22%5D%7D%2C%7B%22id%22%3A1768214000921%2C%22name%22%3A%22New+Territory%22%2C%22city%22%3A%22City%22%2C%22country%22%3A%22Country%22%2C%22status%22%3A%22disabled%22%2C%22method%22%3A%22polygon%22%2C%22points%22%3A%5B%7B%22id%22%3A1768213997132%2C%22lat%22%3A59.403474031350214%2C%22lng%22%3A17.971069515800462%7D%2C%7B%22id%22%3A1768213997615%2C%22lat%22%3A59.38249783106469%2C%22lng%22%3A17.8907319913864%7D%2C%7B%22id%22%3A1768213998173%2C%22lat%22%3A59.352759319572534%2C%22lng%22%3A17.916824520683274%7D%2C%7B%22id%22%3A1768213998716%2C%22lat%22%3A59.364307954854986%2C%22lng%22%3A18.01982134685515%7D%5D%2C%22timezone%22%3A%22Europe%2FStockholm%22%2C%22providers%22%3A%5B%22A1%22%2C%22B2%22%5D%7D%5D%7D",
].join("");

const BOOKING_CONFIG = {
  appearance: {
    primaryColor: "#004cff",
    headerBg: "#fff5f5",
    headerIcons: "#8c01fe",
    logoUrl: "",
    hideBranding: false,
  },
  content: {
    startHeading: "boka din klipptid",
    startText: "välj önskad tjänst",
    categoryHeading: "välj kategori",
    categoryText: "",
    serviceHeading: "",
    serviceText: "",
    schedulingHeading: "Datum & tid",
    schedulingText: "Valj ett datum och tid som passar dig.",
    contactHeading: "Snart klart",
    contactText: "Ange kontaktuppgifter for att slutfora bokningen.",
    contactButton: "Boka",
    confirmationHeading: "Tack for din bokning!",
    confirmationText:
      "Vi har mottagit din bokning och skickat en bekräftelse till din e-post.",
  },
  general: {
    serviceArea: "address",
    showServiceAreaStep: false,
    layout: "default",
    datePicker: "available",
    language: "Swedish",
    textSize: "Big",
    showPrices: true,
    includeTax: true,
    autoAdvance: true,
    allowCoupons: false,
    showAllSteps: false,
    showDuration: false,
    limitAnimations: false,
    use24h: false,
    allowMulti: false,
    brandingLocked: true,
  },
  customQuestions: [],
  services: [
    {
      id: "svc-1765530333528",
      title: "test",
      description: "",
      duration: "1h",
      price: "0 kr",
      categoryId: "cat-1765529622981",
      visible: true,
    },
    {
      id: "svc-1769083330276",
      title: "kort hår",
      description: "",
      duration: "1h",
      price: "0 kr",
      categoryId: "cat-1769083322314",
      visible: true,
    },
  ],
  categories: [
    {
      id: "cat-1765529622981",
      name: "bilvård",
      description: "",
      visible: true,
    },
    {
      id: "cat-1769083322314",
      name: "man",
      description: "",
      visible: true,
    },
  ],
  territories: [
    {
      id: 1765303858282,
      name: "Sandviken",
      city: "City",
      country: "Country",
      status: "disabled",
      method: "polygon",
      points: [
        { id: 1765303840800, lat: 60.64185094223452, lng: 16.682895721054063 },
        { id: 1765303841533, lat: 60.69096289127516, lng: 16.783145965194688 },
        { id: 1765303843265, lat: 60.69566832093011, lng: 17.122348846054063 },
        { id: 1765303843927, lat: 60.670788965412136, lng: 17.180027068710313 },
        { id: 1765303845052, lat: 60.616256160002536, lng: 17.033084930038438 },
        { id: 1765303846128, lat: 60.593338340841896, lng: 16.751560271835313 },
      ],
      timezone: "Europe/Stockholm",
      providers: ["A1", "B2"],
    },
    {
      id: 1765385236369,
      name: "New Territory",
      city: "City",
      country: "Country",
      status: "active",
      method: "polygon",
      points: [
        { id: 1765385232788, lat: 60.650938935491325, lng: 16.817505062675462 },
        { id: 1765385233358, lat: 60.63309711863584, lng: 16.680175961112962 },
        { id: 1765385233844, lat: 60.58119878908906, lng: 16.707641781425462 },
        { id: 1765385234280, lat: 60.58794354775371, lng: 16.802398861503587 },
      ],
      timezone: "Europe/Stockholm",
      providers: ["A1", "B2"],
    },
    {
      id: 1768214000921,
      name: "New Territory",
      city: "City",
      country: "Country",
      status: "disabled",
      method: "polygon",
      points: [
        { id: 1768213997132, lat: 59.403474031350214, lng: 17.971069515800462 },
        { id: 1768213997615, lat: 59.38249783106469, lng: 17.8907319913864 },
        { id: 1768213998173, lat: 59.352759319572534, lng: 17.916824520683274 },
        { id: 1768213998716, lat: 59.364307954854986, lng: 18.01982134685515 },
      ],
      timezone: "Europe/Stockholm",
      providers: ["A1", "B2"],
    },
  ],
};

const services = [
  {
    title: "Signaturklippning",
    description: "Rådgivning, tvätt, klipp och styling efter din form.",
    duration: "60 min",
    price: "fr 590 kr",
  },
  {
    title: "Färg & gloss",
    description: "Skräddarsydd nyans med glans och vårdande finish.",
    duration: "120 min",
    price: "fr 1 290 kr",
  },
  {
    title: "Slingor & balayage",
    description: "Mjuka övergångar och ljusspel som håller länge.",
    duration: "150 min",
    price: "fr 1 590 kr",
  },
  {
    title: "Herrklipp & skin fade",
    description: "Skarpa linjer, tvätt och styling som sitter.",
    duration: "45 min",
    price: "fr 420 kr",
  },
  {
    title: "Skäggform",
    description: "Form, trim och varma handdukar.",
    duration: "20 min",
    price: "fr 220 kr",
  },
  {
    title: "Bröllopsstyling",
    description: "Provuppsättning och finish som håller hela dagen.",
    duration: "180 min",
    price: "fr 2 400 kr",
  },
];

const priceList = [
  { label: "Damklippning", value: "650 kr" },
  { label: "Herrklippning", value: "420 kr" },
  { label: "Barn upp till 12 år", value: "320 kr" },
  { label: "Färgning hel", value: "1 290 kr" },
  { label: "Balayage", value: "1 590 kr" },
  { label: "Kur & behandling", value: "350 kr" },
];

const gallery = [
  {
    src: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=900&q=80",
    alt: "Modell med vågigt hår efter styling.",
  },
  {
    src: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=80",
    alt: "Stylist som arbetar med kund i salongen.",
  },
  {
    src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=900&q=80",
    alt: "Hårtvätt med handdukar och lugn belysning.",
  },
  {
    src: "https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&w=900&q=80",
    alt: "Stylingbord med sax och produkter.",
  },
  {
    src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
    alt: "Herrklippning med fokus på detaljer.",
  },
  {
    src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80",
    alt: "Ljus slingeffekt i naturligt hår.",
  },
];

const team = [
  {
    name: "Lina Eriksson",
    role: "Creative director",
    focus: "Slingor, balayage, gloss",
    initials: "LE",
  },
  {
    name: "Rami Kahl",
    role: "Barber & stylist",
    focus: "Skin fade, skägg, kort hår",
    initials: "RK",
  },
  {
    name: "Maja Holst",
    role: "Stylist",
    focus: "Uppsättningar, bröllop, event",
    initials: "MH",
  },
];

const testimonials = [
  {
    quote:
      "Alltid lyhört bemötande och jag går därifrån med exakt den form jag ville ha.",
    name: "Emma L.",
    title: "Stammis sedan 2019",
  },
  {
    quote:
      "Slingorna blev perfekta och håret känns friskare än på länge. Proffsigt rakt igenom.",
    name: "Sara J.",
    title: "Balayage",
  },
  {
    quote: "Bästa barberaren i stan. Fade och skägg sitter varje gång.",
    name: "Dawit K.",
    title: "Herrklipp",
  },
];

const rituals = [
  "Personlig konsultation med form- och färgkarta.",
  "Veganska produkter utan parabener.",
  "Varm handduk och skalpmassage ingår.",
];

const hours = [
  { day: "Mån-Fre", time: "09:00-19:00" },
  { day: "Lördag", time: "10:00-16:00" },
  { day: "Söndag", time: "Stängt" },
];

const navLinks = [
  { to: "/om", label: "Om oss" },
  { to: "/tjanster", label: "Tjänster" },
  { to: "/galleri", label: "Galleri" },
  { to: "/team", label: "Team" },
  { to: "/omdomen", label: "Omdömen" },
  { to: "/kontakt", label: "Kontakt" },
];

function PageHeader({ eyebrow, title, description, actionLabel, onAction }) {
  return (
    <section className="section page-hero">
      <div className="container page-hero-grid">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p className="lead">{description}</p>
        </div>
        <div className="page-hero-card">
          <p className="page-hero-label">Lerki</p>
          <p>
            Vill du prata igenom din nästa stil? Vi guidar dig med form, färg
            och finish som håller.
          </p>
          {actionLabel && onAction && (
            <button className="btn primary" type="button" onClick={onAction}>
              {actionLabel}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

function HeroSection({ onOpenBooking }) {
  return (
    <section className="hero section" id="hem">
      <div className="container hero-grid">
        <div className="hero-content">
          <span className="eyebrow">Frisörsalong i Sandviken</span>
          <h1 className="reveal">
            Lerki skapar hår som känns lika bra som det ser ut.
          </h1>
          <p className="lead reveal delay-1">
            En varm salong med fokus på form, glans och lugn. Vi blandar
            tidlösa tekniker med moderna finishar så att du känner dig trygg,
            uppdaterad och helt rätt.
          </p>
          <div className="hero-actions reveal delay-2">
            <button className="btn primary" type="button" onClick={onOpenBooking}>
              Boka tid
            </button>
            <Link className="btn ghost" to="/tjanster">
              Se tjänster
            </Link>
          </div>
          <div className="hero-stats reveal delay-3">
            <div>
              <strong>4.9/5</strong>
              <span>Genomsnittsbetyg</span>
            </div>
            <div>
              <strong>15+</strong>
              <span>År av erfarenhet</span>
            </div>
            <div>
              <strong>100%</strong>
              <span>Personlig rådgivning</span>
            </div>
          </div>
        </div>
        <div className="hero-visual reveal delay-2">
          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1200&q=80"
              alt="Kund med vågigt hår och mjuk styling."
              loading="lazy"
            />
          </div>
          <div className="hero-card">
            <p className="hero-card-title">Öppet idag</p>
            <p className="hero-card-time">09:00-19:00</p>
            <p className="hero-card-address">Köpmansgatan 18, Sandviken</p>
            <Link className="text-link" to="/kontakt">
              Se vägbeskrivning
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function AboutSection() {
  return (
    <section className="section about" id="om">
      <div className="container split">
        <div className="panel">
          <h2>En salong som lyssnar, formar och lyfter.</h2>
          <p>
            Lerki är en kreativ frizon där du får helheten: konsultation,
            kvalitet och ett lugn som känns redan i dörren. Vi jobbar med
            mjuka övergångar, naturliga nyanser och styling som håller även
            efter salongsbesöket.
          </p>
          <div className="rituals">
            {rituals.map((item) => (
              <div className="ritual" key={item}>
                {item}
              </div>
            ))}
          </div>
        </div>
        <div className="panel highlight">
          <h3>Lerki-signaturen</h3>
          <p>
            Vi utgår från din vardag, din stil och ditt hårs naturliga fall.
            Resultatet blir en form som är enkel att sköta men ser
            genomarbetad ut.
          </p>
          <ul className="checklist">
            <li>Form anpassad för din ansiktsform.</li>
            <li>Rådgivning kring produkter och rutin.</li>
            <li>Stylingtips du faktiskt hinner göra.</li>
          </ul>
        </div>
      </div>
    </section>
  );
}

function ServicesSection({ onOpenBooking }) {
  return (
    <section className="section services" id="tjanster">
      <div className="container">
        <div className="section-header">
          <div>
            <h2>Tjänster som gör skillnad</h2>
            <p>
              Välj en klassisk klippning, en glansig färg eller en full
              makeover. Vi guidar dig till rätt nivå.
            </p>
          </div>
          <button className="btn ghost" type="button" onClick={onOpenBooking}>
            Boka direkt
          </button>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <article className="service-card" key={service.title}>
              <div className="service-head">
                <h3>{service.title}</h3>
                <span className="service-price">{service.price}</span>
              </div>
              <p>{service.description}</p>
              <span className="service-meta">{service.duration}</span>
            </article>
          ))}
        </div>
        <div className="price-panel">
          <div>
            <h3>Prislista</h3>
            <p>Transparenta priser och tydliga upplägg.</p>
          </div>
          <div className="price-list">
            {priceList.map((item) => (
              <div className="price-row" key={item.label}>
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  return (
    <section className="section gallery" id="galleri">
      <div className="container">
        <div className="section-header">
          <div>
            <h2>Galleri</h2>
            <p>Mjuka nyanser, skarpa linjer och naturlig glans.</p>
          </div>
          <span className="pill">#lerkilook</span>
        </div>
        <div className="gallery-grid">
          {gallery.map((image) => (
            <figure key={image.src}>
              <img src={image.src} alt={image.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function BookingSection({ onOpenBooking }) {
  return (
    <section className="section booking" id="boka">
      <div className="container booking-grid">
        <div>
          <h2>Boka din tid hos Lerki</h2>
          <p>
            Välj tjänst, tid och stylist. Du får en bekräftelse direkt till
            din e-post.
          </p>
          <div className="booking-notes">
            <div>
              <strong>Snabba tider</strong>
              <span>Se lediga tider i realtid.</span>
            </div>
            <div>
              <strong>Flexibel ombokning</strong>
              <span>Ändra smidigt vid behov.</span>
            </div>
          </div>
        </div>
        <div className="booking-widget booking-cta">
          <p className="booking-label">Pop-up bokning</p>
          <h3>Öppna bokningen direkt här</h3>
          <p>Klicka så öppnas bokningsfönstret utan att du lämnar sidan.</p>
          <button className="btn primary" type="button" onClick={onOpenBooking}>
            Öppna bokning
          </button>
          <p className="form-note">Widgeten öppnas i ett fönster ovanpå sidan.</p>
        </div>
      </div>
    </section>
  );
}

function TeamSection() {
  return (
    <section className="section team" id="team">
      <div className="container">
        <div className="section-header">
          <div>
            <h2>Vårt team</h2>
            <p>Tre specialister, en gemensam känsla för detaljer.</p>
          </div>
          <Link className="text-link" to="/kontakt">
            Vill du jobba hos oss?
          </Link>
        </div>
        <div className="team-grid">
          {team.map((member) => (
            <article className="team-card" key={member.name}>
              <div className="avatar">{member.initials}</div>
              <div>
                <h3>{member.name}</h3>
                <p className="role">{member.role}</p>
                <p className="focus">{member.focus}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="section testimonials" id="omdomen">
      <div className="container">
        <div className="section-header">
          <div>
            <h2>Omdömen</h2>
            <p>Så här beskriver våra kunder upplevelsen.</p>
          </div>
          <span className="pill light">4.9 i snitt</span>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <article className="testimonial-card" key={item.name}>
              <p className="quote">“{item.quote}”</p>
              <div>
                <strong>{item.name}</strong>
                <span>{item.title}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  const [formStatus, setFormStatus] = useState("idle");

  const handleSubmit = (event) => {
    event.preventDefault();
    setFormStatus("sent");
  };

  return (
    <section className="section contact" id="kontakt">
      <div className="container contact-grid">
        <div className="contact-info">
          <h2>Kontakt & öppettider</h2>
          <p>
            Hör av dig om du vill ha en konsultation eller om du har frågor
            kring våra behandlingar.
          </p>
          <div className="contact-cards">
            <div>
              <p className="label">Adress</p>
              <p>Köpmansgatan 18</p>
              <p>811 30 Sandviken</p>
            </div>
            <div>
              <p className="label">Telefon</p>
              <p>026-555 12 34</p>
            </div>
            <div>
              <p className="label">E-post</p>
              <p>hej@lerki.se</p>
            </div>
          </div>
          <div className="hours">
            {hours.map((slot) => (
              <div key={slot.day}>
                <span>{slot.day}</span>
                <strong>{slot.time}</strong>
              </div>
            ))}
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <h3>Boka en kostnadsfri konsultation</h3>
          <label>
            Namn
            <input type="text" name="name" placeholder="För- och efternamn" />
          </label>
          <label>
            E-post
            <input type="email" name="email" placeholder="din@mail.se" />
          </label>
          <label>
            Meddelande
            <textarea
              name="message"
              rows="4"
              placeholder="Berätta vad du önskar hjälp med."
            />
          </label>
          <button className="btn primary" type="submit">
            Skicka förfrågan
          </button>
          {formStatus === "sent" ? (
            <p className="form-success">
              Tack! Vi hör av oss inom 24 timmar på vardagar.
            </p>
          ) : (
            <p className="form-note">Vi återkommer inom 24 timmar på vardagar.</p>
          )}
        </form>
      </div>
    </section>
  );
}

function HomePage() {
  const { openBooking } = useOutletContext();

  return (
    <>
      <HeroSection onOpenBooking={openBooking} />
      <AboutSection />
      <ServicesSection onOpenBooking={openBooking} />
      <GallerySection />
      <BookingSection onOpenBooking={openBooking} />
      <TeamSection />
      <TestimonialsSection />
      <ContactSection />
    </>
  );
}

function AboutPage() {
  const { openBooking } = useOutletContext();

  return (
    <>
      <PageHeader
        eyebrow="Om Lerki"
        title="Ett lugnt rum för form, färg och fokus."
        description="Hos oss får du en helhetsupplevelse där tekniken möter omtanke. Vi jobbar nära dig för att skapa en stil som håller i vardagen."
        actionLabel="Boka tid"
        onAction={openBooking}
      />
      <AboutSection />
    </>
  );
}

function ServicesPage() {
  const { openBooking } = useOutletContext();

  return (
    <>
      <PageHeader
        eyebrow="Tjänster"
        title="Allt från skarp klippning till mjuk balayage."
        description="Välj den nivå du vill ha och låt oss skapa en look som känns modern men lätt att sköta."
        actionLabel="Boka tid"
        onAction={openBooking}
      />
      <ServicesSection onOpenBooking={openBooking} />
    </>
  );
}

function GalleryPage() {
  const { openBooking } = useOutletContext();

  return (
    <>
      <PageHeader
        eyebrow="Galleri"
        title="Inspiration från salongen."
        description="Här hittar du våra senaste slingor, fades och stylingar. Spara en look du gillar så gör vi den till din."
        actionLabel="Boka tid"
        onAction={openBooking}
      />
      <GallerySection />
    </>
  );
}

function TeamPage() {
  const { openBooking } = useOutletContext();

  return (
    <>
      <PageHeader
        eyebrow="Team"
        title="Människor som bryr sig om detaljerna."
        description="Vi är ett tight team som delar samma känsla för form och service. Lär känna oss innan ditt besök."
        actionLabel="Boka tid"
        onAction={openBooking}
      />
      <TeamSection />
    </>
  );
}

function ReviewsPage() {
  const { openBooking } = useOutletContext();

  return (
    <>
      <PageHeader
        eyebrow="Omdömen"
        title="Våra kunder berättar."
        description="Vi är stolta över att våra gäster känner sig lyssnade på, tryggt guidade och riktigt nöjda med resultatet."
        actionLabel="Boka tid"
        onAction={openBooking}
      />
      <TestimonialsSection />
    </>
  );
}

function ContactPage() {
  const { openBooking } = useOutletContext();

  return (
    <>
      <PageHeader
        eyebrow="Kontakt"
        title="Hitta till oss eller ställ en fråga."
        description="Vi svarar snabbt på frågor om tider, behandlingar och produkter."
        actionLabel="Boka tid"
        onAction={openBooking}
      />
      <ContactSection />
    </>
  );
}

function BookingPage() {
  const { openBooking } = useOutletContext();

  useEffect(() => {
    openBooking();
  }, [openBooking]);

  return (
    <>
      <PageHeader
        eyebrow="Bokning"
        title="Boka tid hos Lerki."
        description="Välj tjänst, tid och stylist. Du får bekräftelse direkt till din e-post."
        actionLabel="Öppna bokning"
        onAction={openBooking}
      />
      <BookingSection onOpenBooking={openBooking} />
    </>
  );
}

function NotFoundPage() {
  return (
    <section className="section page-hero">
      <div className="container page-hero-grid">
        <div>
          <span className="eyebrow">404</span>
          <h1>Sidan kunde inte hittas.</h1>
          <p className="lead">Gå tillbaka till startsidan och välj en ny väg.</p>
          <Link className="btn primary" to="/">
            Till startsidan
          </Link>
        </div>
        <div className="page-hero-card">
          <p className="page-hero-label">Lerki</p>
          <p>Vi hjälper dig gärna att hitta rätt tjänst eller svara på frågor.</p>
          <Link className="text-link" to="/kontakt">
            Kontakta oss
          </Link>
        </div>
      </div>
    </section>
  );
}

function SiteLayout() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookingOpen, setBookingOpen] = useState(false);
  const bookingRef = useRef(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);
  const openBooking = useCallback(() => {
    setMenuOpen(false);
    setBookingOpen(true);
  }, []);
  const closeBooking = useCallback(() => setBookingOpen(false), []);

  useEffect(() => {
    if (!bookingOpen) return undefined;

    const container = bookingRef.current;
    if (!container) return undefined;

    container.innerHTML = "";
    const iframe = document.createElement("iframe");
    iframe.src = BOOKING_IFRAME_SRC;
    iframe.title = "Bokningswidget Lerki";
    iframe.style.width = "100%";
    iframe.style.height = "100%";
    iframe.style.border = "1px solid #e5e7eb";
    iframe.style.borderRadius = "14px";
    iframe.style.overflow = "hidden";
    iframe.setAttribute("allow", "fullscreen");

    const handleLoad = () => {
      try {
        iframe.contentWindow?.postMessage(
          {
            type: "mobilebooking:config",
            slug: "bd1f2c21",
            config: BOOKING_CONFIG,
          },
          "*"
        );
      } catch (error) {
        // Ignore cross-origin issues.
      }
    };

    iframe.addEventListener("load", handleLoad);
    container.appendChild(iframe);

    return () => {
      iframe.removeEventListener("load", handleLoad);
      container.innerHTML = "";
    };
  }, [bookingOpen]);

  useEffect(() => {
    if (!bookingOpen) return undefined;

    const handleKeydown = (event) => {
      if (event.key === "Escape") {
        setBookingOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", handleKeydown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeydown);
    };
  }, [bookingOpen]);

  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) {
      closeBooking();
    }
  };

  return (
    <div className="page">
      <header className="header">
        <div className="container header-inner">
          <Link className="logo" to="/" onClick={closeMenu}>
            Lerki
          </Link>
          <nav
            id="primary-navigation"
            className={`nav ${menuOpen ? "open" : ""}`}
            aria-label="Huvudmeny"
          >
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) => (isActive ? "is-active" : undefined)}
                onClick={closeMenu}
              >
                {link.label}
              </NavLink>
            ))}
            <NavLink
              to="/boka"
              className={({ isActive }) =>
                `nav-cta${isActive ? " is-active" : ""}`
              }
              onClick={closeMenu}
            >
              Boka tid
            </NavLink>
          </nav>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
            <span className="sr-only">Meny</span>
          </button>
        </div>
      </header>

      <main>
        <Outlet context={{ openBooking }} />
      </main>

      <footer className="footer">
        <div className="container footer-grid">
          <div>
            <h3>Lerki Frisörsalong</h3>
            <p>Skönhet, hantverk och lugn i hjärtat av Sandviken.</p>
          </div>
          <div className="footer-links">
            <Link to="/tjanster">Tjänster</Link>
            <button className="footer-booking" type="button" onClick={openBooking}>
              Boka
            </button>
            <Link to="/kontakt">Kontakt</Link>
          </div>
          <div className="footer-note">
            <p>Följ oss på Instagram @lerki</p>
            <p>© 2026 Lerki. Alla rättigheter förbehållna.</p>
          </div>
        </div>
      </footer>

      {bookingOpen && (
        <div
          className="modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-title"
          onClick={handleOverlayClick}
        >
          <div className="modal" role="document" tabIndex="-1">
            <div className="modal-header">
              <div>
                <p className="modal-eyebrow">Bokning</p>
                <h3 id="booking-title">Boka tid hos Lerki</h3>
              </div>
              <button
                className="icon-button"
                type="button"
                onClick={closeBooking}
                aria-label="Stäng bokningsfönster"
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <div
                className="booking-widget modal-widget"
                id="mobilebooking-widget-bd1f2c21"
                ref={bookingRef}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="om" element={<AboutPage />} />
        <Route path="tjanster" element={<ServicesPage />} />
        <Route path="galleri" element={<GalleryPage />} />
        <Route path="team" element={<TeamPage />} />
        <Route path="omdomen" element={<ReviewsPage />} />
        <Route path="kontakt" element={<ContactPage />} />
        <Route path="boka" element={<BookingPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}
