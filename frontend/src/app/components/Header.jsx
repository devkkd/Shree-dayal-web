"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { products, categories } from "../ourProduct/products";

// ─── Icons ────────────────────────────────────────────────────────────────────

const ChevronLeft = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const ChevronRight = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

const ChevronDown = () => (
  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 12 15 18 9" />
  </svg>
);

const SearchIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const CloseIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

const HamburgerIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="3" y1="6" x2="21" y2="6" />
    <line x1="3" y1="12" x2="21" y2="12" />
    <line x1="3" y1="18" x2="21" y2="18" />
  </svg>
);

// ─── Search helpers ───────────────────────────────────────────────────────────

function getSearchResults(query) {
  if (!query || query.trim().length < 2) return [];
  const q = query.toLowerCase().trim();
  const results = [];

  products.forEach((p) => {
    const match =
      p.name.toLowerCase().includes(q) ||
      p.categoryName.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      (p.specifications || []).some((s) =>
        s.value.toLowerCase().includes(q) || s.label.toLowerCase().includes(q)
      );
    if (match) {
      results.push({
        type: "product",
        label: p.name,
        sub: p.categoryName,
        href: `/ourProduct/${p.category}/${p.slug}`,
        image: p.image,
      });
    }
  });

  categories.forEach((c) => {
    if (c.title.toLowerCase().includes(q) || c.slug.includes(q)) {
      results.push({
        type: "category",
        label: c.title,
        sub: "View all →",
        href: `/ourProduct/${c.slug}`,
        image: c.image,
      });
    }
  });

  return results.slice(0, 7);
}

function SearchResults({ query, onSelect }) {
  const results = getSearchResults(query);
  if (!query || query.trim().length < 2) return null;
  return (
    <div className="search-results-dropdown">
      {results.length === 0 ? (
        <div className="search-no-results">No results for &ldquo;{query}&rdquo;</div>
      ) : (
        results.map((r, i) => (
          <Link key={i} href={r.href} className="search-result-row" onClick={onSelect}>
            <div className="search-result-img" style={{ position: "relative", width: 40, height: 40, flexShrink: 0, borderRadius: 6, overflow: "hidden", background: "#f0f0f0" }}>
              <Image src={r.image} alt={r.label} fill sizes="40px" style={{ objectFit: "cover" }} />
            </div>
            <div className="search-result-info">
              <span className="search-result-name">{r.label}</span>
              <span className="search-result-sub">{r.sub}</span>
            </div>
            {r.type === "category" && <span className="search-result-badge">Category</span>}
          </Link>
        ))
      )}
    </div>
  );
}

// ─── Announcement Bar ─────────────────────────────────────────────────────────

function AnnouncementBar() {
  return (
    <div className="announcement-bar">
      <button className="ann-btn" aria-label="Previous">
        <ChevronLeft />
      </button>
      <span>PREMIUM WOMEN&apos;S GARMENTS FROM JAIPUR, INDIA</span>
      <button className="ann-btn" aria-label="Next">
        <ChevronRight />
      </button>
    </div>
  );
}

// ─── Mobile Drawer ────────────────────────────────────────────────────────────

function MobileDrawer({ open, onClose }) {
  const allNav = [
    { label: "Our Products", href: "/ourProduct", hasDropdown: true },
    { label: "Fabrics", href: "/fabrics" },
    { label: "About Us", href: "/about" },
    { label: "Techniques", href: "/techniques" },
    { label: "Process", href: "/process" },
    { label: "Awards", href: "/awards" },
    { label: "Contact us", href: "/contact" },
  ];
  const [productOpen, setProductOpen] = useState(false);

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="drawer-overlay"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Drawer */}
      <div className={`mobile-drawer ${open ? "drawer-open" : ""}`}>
        <div className="drawer-header">
          <Link
            href="/"
            className="drawer-logo"
            onClick={onClose}
          >
            <Image
              src="/headerlogo.png"
              alt="Shree Dayal Fashions LLP Logo"
              width={150}
              height={50}
              style={{ objectFit: "contain", width: "130px", height: "auto" }}
            />
          </Link>
          <button className="drawer-close" onClick={onClose} aria-label="Close menu">
            <CloseIcon />
          </button>
        </div>

        {/* Nav links */}
        <nav className="drawer-nav">
         {allNav.map((item) =>

  item.hasDropdown ? (

    <div key={item.label}>

      <button
        className="drawer-link"
        onClick={() => setProductOpen(!productOpen)}
        style={{
          width: "100%",
          background: "none",
          border: "none",
          cursor: "pointer",
        }}
      >
        <span>{item.label}</span>

        <ChevronDown />
      </button>

      {productOpen && (

        <div
          style={{
            background: "#fafafa",
            padding: "8px 0 10px 18px",
          }}
        >

          <Link href="/ourProduct/dresses" className="drawer-link" onClick={onClose}>Dresses</Link>

          <Link href="/ourProduct/shirts" className="drawer-link" onClick={onClose}>Blouses, Tops & Shirts</Link>

          <Link href="/ourProduct/skirts" className="drawer-link" onClick={onClose}>Skirts</Link>

          <Link href="/ourProduct/trousers" className="drawer-link" onClick={onClose}>Trousers</Link>

          <Link href="/ourProduct/kaftans" className="drawer-link" onClick={onClose}>Kaftans & Cover Ups</Link>

          <Link href="/ourProduct/shorts" className="drawer-link" onClick={onClose}>Shorts</Link>

          <Link href="/ourProduct/co-ords" className="drawer-link" onClick={onClose}>Co-ord Sets</Link>

          <Link href="/ourProduct/rompers" className="drawer-link" onClick={onClose}>Rompers & Jump Suits</Link>

        </div>

      )}

    </div>

  ) : (

    <Link
      key={item.label}
      href={item.href}
      className="drawer-link"
      onClick={onClose}
    >
      {item.label}
    </Link>

  )

)}
        </nav>

        {/* CTA */}
        <div className="drawer-footer">
          <Link
            href="/enquiry"
            className="cta-btn"
            style={{
              width: "100%",
              display: "flex",
              justifyContent: "center",
              textDecoration: "none",
            }}
            onClick={onClose}
          >
            ENQUIRY NOW
          </Link>
        </div>
      </div>
    </>
  );
}

// ─── Dropdown Menu ────────────────────────────────────────────────────────────

function ProductDropdown({
  isOpen,
  onMouseEnter,
  onMouseLeave,
  onClose,
}) {
 const products = [
 
  {
    label: "Dresses",
    href: "/ourProduct/dresses",
  },
  {
    label: "Blouses, Tops & Shirts",
    href: "/ourProduct/shirts",
  },
  {
    label: "Skirts",
    href: "/ourProduct/skirts",
  },
  {
    label: "Trousers",
    href: "/ourProduct/trousers",
  },
  {
    label: "Kaftans & Cover Ups",
    href: "/ourProduct/kaftans",
  },
  {
    label: "Shorts",
    href: "/ourProduct/shorts",
  },
  {
    label: "Co-ord Sets",
    href: "/ourProduct/co-ords",
  },
  {
    label: "Rompers & Jump Suits",
    href: "/ourProduct/rompers",
  },
];

  return (
    <div
      className={`product-dropdown ${isOpen ? "active" : ""}`}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="dropdown-content">
  <div className="dropdown-column">
    {products.slice(0, 4).map((item) => (
      <Link
        key={item.label}
        href={item.href}
        className="dropdown-item"
        onClick={onClose}
      >
        {item.label}
      </Link>
    ))}
  </div>

  <div className="dropdown-column">
    {products.slice(4).map((item) => (
      <Link
        key={item.label}
        href={item.href}
        className="dropdown-item"
        onClick={onClose}
      >
        {item.label}
      </Link>
    ))}
  </div>
</div>
    </div>
  );
}

// ─── Main Header ──────────────────────────────────────────────────────────────

export default function Header() {
  const [searchValue, setSearchValue] = useState("");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [enquiryCount, setEnquiryCount] = useState(0);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dropdownTimeout, setDropdownTimeout] = useState(null);
  const [isMobile, setIsMobile] = useState(false);
  const desktopSearchRef = useRef(null);
  const mobileSearchRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const resize = () => {
      setIsMobile(window.innerWidth <= 768);
    };
    resize();
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  useEffect(() => {
    const updateCount = () => {
      const items =
        JSON.parse(localStorage.getItem("enquiryProducts")) || [];

      setEnquiryCount(items.length);
    };

    updateCount();

    window.addEventListener("storage", updateCount);

    window.addEventListener("enquiryUpdated", updateCount);

    return () => {
      window.removeEventListener("storage", updateCount);
      window.removeEventListener("enquiryUpdated", updateCount);
    };
  }, []);

  const handleDropdownEnter = () => {
    if (dropdownTimeout) clearTimeout(dropdownTimeout);
    setDropdownOpen(true);
  };

  // Close search results on outside click
  useEffect(() => {
    const handler = (e) => {
      if (
        desktopSearchRef.current && !desktopSearchRef.current.contains(e.target) &&
        mobileSearchRef.current && !mobileSearchRef.current.contains(e.target)
      ) {
        setSearchFocused(false);
      } else if (
        desktopSearchRef.current && !desktopSearchRef.current.contains(e.target) &&
        !mobileSearchRef.current
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchValue.trim()) {
      router.push(`/ourProduct?search=${encodeURIComponent(searchValue.trim())}`);
      setSearchFocused(false);
      setSearchExpanded(false);
      setSearchValue("");
    }
  };

  const handleResultSelect = () => {
    setSearchFocused(false);
    setSearchExpanded(false);
    setSearchValue("");
  };
  const handleDropdownLeave = () => {
    const timeout = setTimeout(() => {
      setDropdownOpen(false);
    }, 300);
    setDropdownTimeout(timeout);
  };

  const navLeft = [
    { label: "Our Products", href: "/ourProduct", hasDropdown: true },
    { label: "Fabrics", href: "/fabrics" },
    { label: "About Us", href: "/about" },
    { label: "Techniques", href: "/techniques" },
  ];

  const navRight = [
    { label: "Process", href: "/process" },
    { label: "Awards", href: "/awards" },
    { label: "Contact us", href: "/contact" },
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap');

        *, *::before, *::after {
          box-sizing: border-box;
          margin: 0;
          padding: 0;
        }

        /* ── Announcement bar ── */
        .announcement-bar {
          background-color: #649933;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 16px;
          padding: 9px 20px;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.08em;
          font-family: 'Plus Jakarta Sans', sans-serif;
        }
        .ann-btn {
          background: none;
          border: none;
          color: #fff;
          cursor: pointer;
          display: flex;
          align-items: center;
          padding: 0;
          transition: opacity 0.2s;
        }
        .ann-btn:hover {
          opacity: 0.8;
        }

        /* ── Main header ── */
        .site-header {
          background-color: #fff;
          border-bottom: 1px solid #eee;
          display: flex;
          align-items: center;
          padding: 0 50px 0 0px;
          height: 72px;
          gap: 32px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          position: relative;
        }

        /* ── Search Box (Desktop) ── */
        .search-box {
          display: flex;
          align-items: center;
          gap: 10px;
          flex: 1;
          max-width: 420px;
          height: 44px;
          padding: 0 16px;
          border: 1px solid #E5E5E5;
          border-radius: 999px;
          background: #F8F8F8;
        }
        .search-box:hover {
          border-color: #649933;
          background-color: #fff;
        }
        .search-box:focus-within {
          border-color: #649933;
          background-color: #fff;
          box-shadow: 0 0 0 3px rgba(100, 153, 51, 0.1);
        }
        .search-input {
          border: none;
          outline: none;
          background: transparent;
          font-size: 13px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #333;
          width: 100%;
        }
        .search-input::placeholder {
          color: #999;
        }
        .search-box svg {
          color: #999;
          flex-shrink: 0;
        }

        /* ── Logo Wrapper ── */
        .logo-wrap {
          display: flex;
          align-items: center;
          gap: 8px;
          flex-shrink: 0;
          text-decoration: none;
          margin: 0 auto;
        }
        .logo-image {
          object-fit: contain;
          width: auto;
          height: 60px;
          max-width: 300px;
        }

        /* ── Nav links ── */
        .nav-left,
        .nav-right {
          display: flex;
          align-items: center;
          gap: 32px;
          flex-shrink: 0;
        }

        .nav-link {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 13px;
          font-weight: 500;
          color: #333;
          text-decoration: none;
          white-space: nowrap;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 4px;
          transition: color 0.2s;
          position: relative;
        }
        .nav-link:hover {
          color: #649933;
        }

        /* ── Product Dropdown ── */
        .nav-link-wrapper {
          position: relative;
        }

      .product-dropdown{
    position:absolute;
    top:45px;
    left:0;
    width:360px;
    background:#fff;
    border:1px solid #E5E5E5;
    border-radius:0px;
    box-shadow:0 10px 30px rgba(0,0,0,.12);
    padding:12px 16px;
    z-index:1000;

    opacity:0;
    visibility:hidden;
    transform:translateY(10px);
    transition:all .55s ease;
}

.product-dropdown.active{
    opacity:1;
    visibility:visible;
    transform:translateY(0);
}

       .dropdown-content {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 10px 40px;
}

.dropdown-column {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

        .dropdown-item {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 13px;
          font-weight: 500;
          color: #333;
          text-decoration: none;
          transition: all 0.2s;
          padding: 8px 0;
        }

        .dropdown-item:hover {
          color: #649933;
          padding-left: 8px;
        }

        /* ── CTA Button ── */
        .cta-btn {
          background-color: #649933;
          color: #fff;
          border: none;
          border-radius: 20px;
          padding: 12px 18px;
          font-size: 10px;
          font-weight: 300;
          letter-spacing: 0.05em;
          font-family: 'Plus Jakarta Sans', sans-serif;
          cursor: pointer;
          white-space: nowrap;
          flex-shrink: 0;
          transition: background 0.2s;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
        }
        .cta-btn:hover {
          background-color: #4a6826;
        }
        .cta-btn:active {
          transform: scale(0.98);
        }

        /* ── Hamburger ── */
        .hamburger-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          color: #333;
          padding: 8px;
          flex-shrink: 0;
          transition: color 0.2s;
        }
        .hamburger-btn:hover {
          color: #649933;
        }

        /* ── Mobile Search Toggle ── */
        .search-toggle-btn {
          display: none;
          background: none;
          border: none;
          cursor: pointer;
          color: #333;
          padding: 8px;
          flex-shrink: 0;
          transition: color 0.2s;
        }
        .search-toggle-btn:hover {
          color: #649933;
        }

        /* ── Mobile Drawer ── */
        .drawer-overlay {
          display: none;
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.4);
          z-index: 998;
          animation: fadeIn 0.2s ease;
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        .mobile-drawer {
          position: fixed;
          top: 0;
          left: 0;
          height: 100%;
          width:300px;
max-width:85%;
          background: #fff;
          z-index: 999;
          transform: translateX(-100%);
          transition: transform 0.28s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          flex-direction: column;
          box-shadow: 2px 0 16px rgba(0, 0, 0, 0.12);
          overflow-y: auto;
        }
        .drawer-open {
          transform: translateX(0);
        }

        .drawer-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 16px 18px;
          border-bottom: 1px solid #eee;
        }
        .drawer-logo {
          display: flex;
          align-items: center;
          gap: 8px;
        }
        .drawer-close {
          background: none;
          border: none;
          cursor: pointer;
          color: #555;
          display: flex;
          align-items: center;
          padding: 4px;
          transition: color 0.2s;
        }
        .drawer-close:hover {
          color: #333;
        }

        .drawer-search {
          display: flex;
          align-items: center;
          gap: 8px;
          margin: 14px 16px;
          border: 1px solid #ddd;
          border-radius: 6px;
          padding: 8px 12px;
          background-color: #f8f8f8;
        }
        .drawer-search-input {
          border: none;
          outline: none;
          font-size: 13px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          color: #555;
          background: transparent;
          width: 100%;
        }
        .drawer-search-input::placeholder {
          color: #999;
        }

        .drawer-nav {
          display: flex;
          flex-direction: column;
          padding: 6px 0;
          flex: 1;
        }
        .drawer-link {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 13px 20px;
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 13px;
          font-weight: 500;
          color: #333;
          text-decoration: none;
          border-bottom: 1px solid #f4f4f4;
          transition: all 0.15s;
        }
        .drawer-link:hover {
          background: #f9f9f9;
          color: #649933;
        }

        .drawer-footer {
          padding: 18px 16px;
          border-top: 1px solid #eee;
        }

        .enquiry-btn {
          position: relative;
        }

        .badge {
          position: absolute;
          top: -8px;
          right: -8px;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: #E53935;
          color: #fff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 11px;
          font-weight: 700;
        }

        @media (max-width: 768px) {
          .badge {
            width: 20px;
            height: 20px;
            font-size: 10px;
            top: -6px;
            right: -6px;
          }
        }

        /* ────────────────────────────────────────────────────────────────────────── */
        /* TABLET (769px - 1024px) */
        /* ────────────────────────────────────────────────────────────────────────── */
        @media (max-width: 1024px) {
          .site-header {
            padding: 0 32px;
            gap: 20px;
            height: 68px;
          }

          .product-dropdown {
            top: 68px;
            padding: 20px 32px;
          }

          .dropdown-content {
            gap: 24px;
          }

          .search-box {
            min-width: 160px;
          }

          .nav-left,
          .nav-right {
            gap: 20px;
          }

          .nav-link {
            font-size: 12px;
          }

          .logo-wrap {
            gap: 6px;
          }
        }

        /* ────────────────────────────────────────────────────────────────────────── */
        /* LARGE MOBILE / SMALL TABLET (max 768px) */
        /* ────────────────────────────────────────────────────────────────────────── */
        @media (max-width: 768px) {
          .site-header {
            padding: 0 16px;
            height:58px;
padding:0 14px;
            gap: 12px;
            justify-content: space-between;
            /* anchor point so the mobile search bar can dock exactly
               under the header, regardless of header height at each
               breakpoint (58px here, 60px under 480px below) */
            position: relative;
          }

          /* Hide desktop search & nav */
          .search-box,
          .nav-left,
          .nav-right,
          .cta-btn,
          .product-dropdown,
          .desktop-search-btn {
            display: none;
          }

          /* Show hamburger & search toggle */
         .hamburger-btn{
width:38px;
height:38px;
border-radius:50%;
background:#F7F7F7;
display:flex;
align-items:center;
justify-content:center;
}
.search-toggle-btn{
width:38px;
height:38px;
border-radius:50%;
background:#F7F7F7;
display:flex;
align-items:center;
justify-content:center;
}


          /* Logo centered */
          .logo-wrap {
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            align-items: center;
            justify-content: center;
          }
          .logo-image {
            height: 44px;
            max-width: 180px;
          }

          /* Mobile drawer visible */
          .drawer-overlay {
            display: block;
          }

          /* Header layout: hamburger | logo | search */
          .header-left {
            display: flex;
            align-items: center;
            gap: 12px;
          }

          .header-right {
            display: flex;
            align-items: center;
          }
        }

        .desktop-search-btn {
          background: none;
          border: none;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 8px;
          color: #555;
          transition: color 0.2s;
          flex-shrink: 0;
        }
        .desktop-search-btn:hover {
          color: #649933;
        }

        /* ── Search Results Dropdown ── */
        .search-results-dropdown {
          position: absolute;
          top: calc(100% + 8px);
          left: 0;
          right: 0;
          background: #fff;
          border: 1px solid #e8e8e8;
          border-radius: 12px;
          box-shadow: 0 8px 32px rgba(0,0,0,0.12);
          z-index: 2000;
          overflow: hidden;
        }
        .search-result-row {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 10px 14px;
          text-decoration: none;
          color: #111;
          border-bottom: 1px solid #f5f5f5;
          transition: background 0.15s;
        }
        .search-result-row:last-child { border-bottom: none; }
        .search-result-row:hover { background: #f7fbf2; }
        .search-result-info {
          flex: 1;
          min-width: 0;
          display: flex;
          flex-direction: column;
          gap: 2px;
        }
        .search-result-name {
          font-size: 13px;
          font-weight: 600;
          color: #111;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .search-result-sub {
          font-size: 11px;
          color: #888;
        }
        .search-result-badge {
          font-size: 10px;
          font-weight: 600;
          color: #649933;
          background: #f0f7e8;
          padding: 2px 8px;
          border-radius: 999px;
          flex-shrink: 0;
        }
        .search-no-results {
          padding: 16px 14px;
          font-size: 13px;
          color: #888;
          text-align: center;
        }

        /* ────────────────────────────────────────────────────────────────────────── */
        /* MOBILE SEARCH EXPANDED (max 768px) */
        /* ────────────────────────────────────────────────────────────────────────── */
        @media (max-width: 768px) {
          .site-header.search-expanded {
            gap: 0;
          }

          .site-header.search-expanded .search-box-mobile {
            display: flex;
            flex: 1;
            min-width: auto;
          }

          .site-header.search-expanded .header-left,
          .site-header.search-expanded .logo-wrap,
          .site-header.search-expanded .hamburger-btn,
          .site-header.search-expanded .search-toggle-btn {
            display: none;
          }

          .site-header.search-expanded .header-right {
            display: none;
          }

          .search-box-mobile {
            display: none;
            padding: 0 16px;
          }

          /* Dock the search bar to the header's own bottom edge
             instead of a hardcoded pixel value, so it lines up
             correctly whether the header is 58px or 60px tall. The
             !important is needed only to beat the inline style on
             this element, and only applies inside this mobile
             media query, so desktop is unaffected. */
          .search-box-mobile.active {
            display: flex;
            position: absolute !important;
            top: 100% !important;
            left: 0;
            right: 0;
            width: 100%;
            border-radius: 0;
            border: none;
            border-bottom: 1px solid #eee;
            background-color: #fff;
            gap: 10px;
            padding: 12px 16px;
            min-width: auto;
          }

          .desktop-search-btn {
            display: none;
          }
        }

        /* ────────────────────────────────────────────────────────────────────────── */
        /* SMALL MOBILE (max 480px) */
        /* ────────────────────────────────────────────────────────────────────────── */
        @media (max-width: 480px) {
          .site-header {
            padding: 0 12px;
            height: 60px;
          }

          .announcement-bar {
            font-size: 9px;
            gap: 8px;
            padding: 6px 12px;
          }

          .ann-btn {
            width: 20px;
            height: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
          }

          .logo-wrap {
            max-width: 120px;
          }

          .nav-link {
            font-size: 11px;
          }

          .desktop-search-btn {
            display: none;
          }
        }
      `}</style>

      <AnnouncementBar />

      <MobileDrawer open={drawerOpen} onClose={() => setDrawerOpen(false)} />

      <header className={`site-header ${searchExpanded ? "search-expanded" : ""}`}>
        {/* Left section: hamburger + logo */}
        <div className="header-left">
          <button
            className="hamburger-btn"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open menu"
          >
            <HamburgerIcon />
          </button>
        </div>

        {/* Desktop: Nav + CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: "32px", flex: 1 }}>
          {/* Desktop Search Icon */}
          <button
            className="desktop-search-btn"
            onClick={() => setSearchExpanded(!searchExpanded)}
            aria-label="Search"
          >
            <SearchIcon />
          </button>

          {/* Left Navigation */}
          <nav className="nav-left">
            {navLeft.map((item) => (
              item.hasDropdown ? (
                <div
                  key={item.label}
                  className="nav-link-wrapper"
                  onMouseEnter={handleDropdownEnter}
                  onMouseLeave={handleDropdownLeave}
                >
                <div className="nav-link">
  {item.label}
  <ChevronDown />
</div>
                <ProductDropdown
  isOpen={dropdownOpen}
  onMouseEnter={handleDropdownEnter}
  onMouseLeave={handleDropdownLeave}
  onClose={() => setDropdownOpen(false)}
/>
                </div>
              ) : (
                <Link key={item.label} href={item.href} className="nav-link">
                  {item.label}
                  {item.hasDropdown && <ChevronDown />}
                </Link>
              )
            ))}
          </nav>

          {/* Centered Logo */}
          <Link href="/" className="logo-wrap">
            <Image
              src="/logo2.png"
              alt="Shree Dayal Fashions LLP"
              width={500}
              height={200}
              className="logo-image"
              priority
            />
          </Link>

          {/* Right Navigation */}
          <nav className="nav-right">
            {navRight.map((item) => (
              <Link key={item.label} href={item.href} className="nav-link">
                {item.label}
              </Link>
            ))}
          </nav>

          {/* CTA Button */}
          <Link href="/enquiry" className="cta-btn enquiry-btn">
            ENQUIRY NOW
            {enquiryCount > 0 && (
              <span className="badge">
                {enquiryCount}
              </span>
            )}
          </Link>
        </div>

        {/* Mobile: Search toggle */}
        <div className="header-right">
          <button
            className="search-toggle-btn"
            onClick={() => setSearchExpanded(!searchExpanded)}
            aria-label="Toggle search"
          >
            <SearchIcon />
          </button>
        </div>
      </header>

      {/* Search overlay — works for both desktop & mobile */}
      {searchExpanded && (
        <div
          ref={desktopSearchRef}
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 999,
            background: "rgba(0,0,0,0.4)",
          }}
          onMouseDown={(e) => {
            // Close if clicking the backdrop (not the inner panel)
            if (e.target === e.currentTarget) {
              setSearchExpanded(false);
              setSearchValue("");
              setSearchFocused(false);
            }
          }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              right: 0,
              background: "#fff",
              borderBottom: "1px solid #eee",
              boxShadow: "0 4px 24px rgba(0,0,0,0.1)",
              padding: "14px 20px",
            }}
          >
            <form
              onSubmit={handleSearchSubmit}
              style={{ display: "flex", alignItems: "center", gap: "12px", maxWidth: 700, margin: "0 auto" }}
            >
              <SearchIcon />
              <input
                type="text"
                placeholder="Search products, categories..."
                value={searchValue}
                onChange={(e) => { setSearchValue(e.target.value); setSearchFocused(true); }}
                onFocus={() => setSearchFocused(true)}
                className="search-input"
                autoFocus
                autoComplete="off"
                style={{ flex: 1, fontSize: 15, border: "none", outline: "none", background: "transparent", fontFamily: "'Plus Jakarta Sans', sans-serif" }}
              />
              <button
                type="button"
                onClick={() => { setSearchExpanded(false); setSearchValue(""); setSearchFocused(false); }}
                style={{ background: "none", border: "none", cursor: "pointer", color: "#666", display: "flex", alignItems: "center" }}
                aria-label="Close search"
              >
                <CloseIcon />
              </button>
            </form>

            {/* Results */}
            {searchFocused && searchValue.trim().length >= 2 && (
              <div style={{ maxWidth: 700, margin: "8px auto 0", maxHeight: 360, overflowY: "auto" }}>
                <SearchResults query={searchValue} onSelect={handleResultSelect} />
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}