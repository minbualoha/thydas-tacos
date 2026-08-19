import { menu, tacoTuesday, type MenuCategory } from "./menu";

function MenuCard({ category }: { category: MenuCategory }) {
  return (
    <article className="menuCard">
      <h3>{category.name}</h3>
      {category.description ? <p className="catDesc">{category.description}</p> : null}
      {category.extra ? <p className="catExtra">{category.extra}</p> : null}
      <ul>
        {category.items.map((item) => (
          <li key={`${category.name}-${item.name}`}>
            <span>
              {item.name}
              {item.note ? <i> {item.note}</i> : null}
            </span>
            <b>{item.price}</b>
          </li>
        ))}
      </ul>
    </article>
  );
}

const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Thyda%27s+Tacos+1034+Queen+St+Honolulu+HI+96814";
const phoneDisplay = "(808) 459-1664";
const phoneHref = "tel:+18084591664";

const socials = [
  { name: "Yelp", href: "https://www.yelp.com/biz/thydas-tacos-honolulu" },
  { name: "Instagram", href: "https://www.instagram.com/thydastacos/?hl=en" },
  { name: "Facebook", href: "https://www.facebook.com/Thydastacos/" },
];

function BrandMark({ size = "nav" }: { size?: "nav" | "footer" }) {
  return (
    <a className={`brand brand-${size}`} href="#top" aria-label="Thyda's Tacos home">
      <span className="brandEyebrow">Thyda’s</span>
      <strong>TACOS</strong>
    </a>
  );
}

function Greca({ tone = "warm" }: { tone?: "warm" | "night" }) {
  return <div className={`greca greca-${tone}`} aria-hidden="true" />;
}

function Sun() {
  return (
    <svg className="sun" viewBox="0 0 220 220" aria-hidden="true">
      <circle cx="110" cy="110" r="54" fill="#f4c542" />
      <circle cx="110" cy="110" r="38" fill="#f7d56a" />
      {Array.from({ length: 16 }, (_, i) => {
        const angle = (i * 22.5 * Math.PI) / 180;
        const x1 = 110 + Math.cos(angle) * 68;
        const y1 = 110 + Math.sin(angle) * 68;
        const x2 = 110 + Math.cos(angle) * 104;
        const y2 = 110 + Math.sin(angle) * 104;
        return (
          <line
            key={i}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="#f4c542"
            strokeWidth="7"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}

function Cactus({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 90 140" aria-hidden="true">
      <path
        d="M45 138 V52 c0-18 12-28 24-28 10 0 16 8 16 18 v22"
        fill="none"
        stroke="#2f7a4a"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="M45 96 V28 c0-16-10-24-20-24-10 0-16 8-16 18 v26"
        fill="none"
        stroke="#2f7a4a"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path d="M45 138 V18" fill="none" stroke="#3f8f58" strokeWidth="16" strokeLinecap="round" />
    </svg>
  );
}

function Agave({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 160 90" aria-hidden="true">
      <path d="M80 88 C72 40 40 18 12 22 C48 38 62 70 80 88Z" fill="#1f6b62" />
      <path d="M80 88 C88 34 126 8 152 18 C118 36 98 68 80 88Z" fill="#2a8578" />
      <path d="M80 88 C70 30 80 8 80 4 C90 8 92 36 80 88Z" fill="#165a54" />
      <path d="M80 88 C60 48 28 48 8 58 C40 62 62 78 80 88Z" fill="#3a9a86" />
      <path d="M80 88 C100 48 132 48 152 60 C120 64 98 78 80 88Z" fill="#1f6b62" />
    </svg>
  );
}

export default function Home() {
  return (
    <main>
      <nav className="nav">
        <BrandMark />
        <div className="navLinks">
          <a href="#specials">Taco Tuesday</a>
          <a href="#menu">Menu</a>
          <a href="#story">Our name</a>
          <a href="#visit">Find us</a>
        </div>
      </nav>

      <section className="hero" id="top">
        <div className="heroSky" aria-hidden="true" />
        <Sun />
        <Cactus className="cactus left" />
        <Cactus className="cactus right" />
        <Agave className="agave left" />
        <Agave className="agave right" />
        <div className="heroCopy">
          <p className="posterKicker">Visit · Honolulu</p>
          <h1>
            <span className="nameLine">THYDA’S</span>
            <span className="nameLine tacos">TACOS</span>
          </h1>
          <p className="ribbon">Queen Street · Kakaʻako</p>
          <p className="lede">
            L.A. street tacos, griddled burritos, and house salsa from a little
            trailer with a big name — Thyda’s.
          </p>
          <div className="actions">
            <a className="button primary" href="#menu">
              See the menu
            </a>
            <a className="button ghost" href="#specials">
              Taco Tuesday
            </a>
          </div>
        </div>
        <Greca />
      </section>

      <section className="specials" id="specials">
        <div className="awning" aria-hidden="true" />
        <div className="specialsInner">
          <p className="eyebrow">Weekly special</p>
          <h2>
            <span>TACO</span>
            <em>TUESDAY</em>
          </h2>
          <p className="specialNote">{tacoTuesday.note}</p>
          <div className="specialBoard">
            {tacoTuesday.columns.map((column) => (
              <article className="specialCol" key={column.price}>
                <strong>{column.price}</strong>
                <ul>
                  {column.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="menuSection" id="menu">
        <div className="sectionHead">
          <div>
            <p className="eyebrow">Come hungry</p>
            <h2>The menu</h2>
          </div>
          <p>Pick a plate, choose a filling, and don’t skip the salsa.</p>
        </div>
        <div className="menuGrid">
          {menu
            .filter((category) => category.name !== "Sides" && category.name !== "Drinks")
            .map((category) => (
              <MenuCard key={category.name} category={category} />
            ))}
          <div className="menuStack">
            {menu
              .filter((category) => category.name === "Sides" || category.name === "Drinks")
              .map((category) => (
                <MenuCard key={category.name} category={category} />
              ))}
          </div>
        </div>
      </section>

      <section className="story" id="story">
        <p className="eyebrow">The name on the trailer</p>
        <h2>Named for Thyda.</h2>
        <p>
          Thyda’s Tacos is named after Thyda, the owner’s wife and the heart of
          this little Honolulu trailer. She and her husband Majed brought the
          L.A. street-taco comfort they grew up loving to Queen Street — a
          family stand with her name on the sign, and her cooking in every
          order.
        </p>
      </section>

      <section className="quote">
        <span aria-hidden="true">“</span>
        <blockquote>
          This place serves more than just food. They serve soul, flavor,
          hospitality, and culture.
        </blockquote>
        <cite>— Matthew, local customer</cite>
      </section>

      <section className="visit" id="visit">
        <div>
          <p className="eyebrow">Find the little trailer</p>
          <h2>
            Meet us on
            <br />
            Queen Street.
          </h2>
        </div>
        <div className="visitCard">
          <p className="label">Location</p>
          <address>
            1034 Queen St #4116
            <br />
            Honolulu, HI 96814
          </address>
          <p className="hint">Across from the Whole Foods Queen parking area</p>
          <p className="label">Phone</p>
          <p className="phone">
            <a href={phoneHref}>{phoneDisplay}</a>
          </p>
          <a className="button light" href={mapsUrl} target="_blank" rel="noreferrer">
            Open in Maps ↗
          </a>
        </div>
      </section>

      <Greca tone="night" />
      <footer>
        <BrandMark size="footer" />
        <p>Small trailer. Big heart. Honolulu, Hawaiʻi.</p>
        <div className="footerMeta">
          <a href={phoneHref}>{phoneDisplay}</a>
          <nav className="socials" aria-label="Thyda's Tacos on the web">
            {socials.map((link) => (
              <a key={link.name} href={link.href} target="_blank" rel="noreferrer">
                {link.name}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </main>
  );
}
