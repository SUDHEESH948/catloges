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
  const [columns, setColumns] = useState<1 | 2>(2);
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
              <div className="catalog-layout-switch" role="group" aria-label="Catalog layout">
                <button type="button" aria-label="Show one column" aria-pressed={columns === 1} onClick={() => setColumns(1)}>
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="3" width="14" height="6" rx="1" /><rect x="3" y="11" width="14" height="6" rx="1" /></svg>
                </button>
                <button type="button" aria-label="Show two columns" aria-pressed={columns === 2} onClick={() => setColumns(2)}>
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="3" y="3" width="6" height="6" rx="1" /><rect x="11" y="3" width="6" height="6" rx="1" /><rect x="3" y="11" width="6" height="6" rx="1" /><rect x="11" y="11" width="6" height="6" rx="1" /></svg>
                </button>
              </div>
            </div>
          </div>

          <div className={`catalogs-grid catalogs-grid--${columns}`}>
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



