"use client";

import { useState } from "react";

type CatalogItem = {
  title: string;
  subtitle: string;
  count: string;
  image?: string;
};

const catalogs: CatalogItem[] = [
  {
    title: "Sofas",
    subtitle: "Linen, bouclé, and solid hardwood frames",
    count: "12 items",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=1100&q=85",
  },
  {
    title: "Chairs",
    subtitle: "Sculpted ash, teak, and woven seating",
    count: "9 items",
    image: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?auto=format&fit=crop&w=1100&q=85",
  },
  {
    title: "Tables",
    subtitle: "Natural oak veneer and solid timber",
    count: "8 items",
    image: "/table.png",
  },
  {
    title: "Beds",
    subtitle: "Upholstered linen and calm timber silhouettes",
    count: "7 items",
    image: "/bead.png",
  },
  {
    title: "Wardrobes",
    subtitle: "Oak cabinetry with brass detailing",
    count: "6 items",
    image: "/Wardrobes.png",
  },
  {
    title: "Dining Furniture",
    subtitle: "Tables and chairs crafted for gathering",
    count: "10 items",
    image: "/dining-set.png",
  },
  {
    title: "Office Furniture",
    subtitle: "Solid wood desks and studio seating",
    count: "5 items",
    image: "/office.png",
  },
  {
    title: "Accessories",
    subtitle: "Mirrors, lighting, and curated home accents",
    count: "14 items",
    image: "/Accessories .png",
  },
  {
    title: "Bookshelf",
    subtitle: "Open oak shelving and timeless display units",
    count: "8 items",
    image: "/booksellf.png",
  },
  {
    title: "Dressing Table",
    subtitle: "Vanity tables with mirrors and drawers",
    count: "6 items",
    image: "/dressing table.png",
  },
];

export default function Home() {
  const [mobileColumns, setMobileColumns] = useState<1 | 2>(1);
  const [desktopColumns, setDesktopColumns] = useState<2 | 3>(3);
  return (
    <main>
      <section className="hero-wrap" id="top">
        <div
          className="hero-banner"
          role="img"
          aria-label="Warm wooden furniture in a sage green room"
        >
          <a className="hero-logo" href="#top" aria-label="Orea Sofas and more home">
            <img src="/image.png" alt="Orea Sofas & more." className="hero-logo-img" />
          </a>
          <p className="hero-tagline">Every Space Tells a <em>Story.</em></p>
        </div>
        <div className="hero-contact-actions" aria-label="Contact options">
          <button type="button" aria-label="Call" title="Call">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7l.5 2.8a2 2 0 0 1-.6 1.8L8.7 10a16 16 0 0 0 5.3 5.3l1.7-1.3a2 2 0 0 1 1.8-.6l2.8.5a2 2 0 0 1 1.7 2z" /></svg>
          </button>
          <button type="button" aria-label="Location" title="Location">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>
          </button>
          <button type="button" aria-label="Email" title="Email">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>
          </button>
        </div>
      </section>

      <section className="catalogs-section" aria-label="Our Catalogs">
        <div className="catalogs-container">
          <div className="catalogs-pill-wrap">
            <span className="catalogs-pill">Catalogs ({catalogs.length})</span>
          </div>

          <div className="catalogs-header">
            <h2>Our Catalogs</h2>
            <div className="catalogs-header-tools">
              <span className="catalogs-count">{catalogs.length} catalogs</span>
              <div className="catalog-layout-switch catalog-layout-switch--mobile" role="group" aria-label="Catalog layout">
                <button type="button" aria-label="Show one column" aria-pressed={mobileColumns === 1} onClick={() => setMobileColumns(1)}>
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="3" width="14" height="6" rx="1" /><rect x="3" y="11" width="14" height="6" rx="1" /></svg>
                </button>
                <button type="button" aria-label="Show two columns" aria-pressed={mobileColumns === 2} onClick={() => setMobileColumns(2)}>
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="3" width="6" height="6" rx="1" /><rect x="11" y="3" width="6" height="6" rx="1" /><rect x="3" y="11" width="6" height="6" rx="1" /><rect x="11" y="11" width="6" height="6" rx="1" /></svg>
                </button>
              </div>
              <div className="catalog-layout-switch catalog-layout-switch--desktop" role="group" aria-label="Catalog layout">
                <button type="button" aria-label="Show two columns" aria-pressed={desktopColumns === 2} onClick={() => setDesktopColumns(2)}>
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="3" width="6" height="6" rx="1" /><rect x="11" y="3" width="6" height="6" rx="1" /><rect x="3" y="11" width="6" height="6" rx="1" /><rect x="11" y="11" width="6" height="6" rx="1" /></svg>
                </button>
                <button type="button" aria-label="Show three columns" aria-pressed={desktopColumns === 3} onClick={() => setDesktopColumns(3)}>
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true"><rect x="2" y="3" width="4" height="6" rx=".7" /><rect x="8" y="3" width="4" height="6" rx=".7" /><rect x="14" y="3" width="4" height="6" rx=".7" /><rect x="2" y="11" width="4" height="6" rx=".7" /><rect x="8" y="11" width="4" height="6" rx=".7" /><rect x="14" y="11" width="4" height="6" rx=".7" /></svg>
                </button>
              </div>
            </div>
          </div>

          <div className={`catalogs-grid catalogs-grid--mobile-${mobileColumns} catalogs-grid--desktop-${desktopColumns}`}>
            {catalogs.map((item) => (
              <article className="catalog-card" key={item.title}>
                <div className="catalog-card-image">
                  {item.image ? (
                    <img src={item.image} alt={item.title} />
                  ) : (
                    <div className="catalog-card-placeholder">Image awaiting upload</div>
                  )}
                </div>
                <div className="catalog-card-body">
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.subtitle}</p>
                  </div>
                  <span className="catalog-card-count">{item.count}</span>
                </div>
                <div className="catalog-card-actions">
                  <button type="button" className="catalog-view-btn">
                    View Catalog
                  </button>
                  <button
                    type="button"
                    className="catalog-download-btn"
                    aria-label={`Download ${item.title} catalog`}
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                      <polyline points="7 10 12 15 17 10" />
                      <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}



