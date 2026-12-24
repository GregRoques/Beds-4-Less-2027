import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router";
import { BUSINESS } from "../config/business";
import { NAV_ITEMS } from "../config/routes";
import { ExternalLink } from "./ExternalLink";
import { Icon } from "./Icon";

const navLinkClass = ({ isActive }: { isActive: boolean }): string =>
  `nav-link px-0 tw:border-0 tw:border-b-2 tw:border-solid tw:py-2 tw:xl:py-6 ${
    isActive ? "tw:border-brand text-primary" : "tw:border-transparent text-body"
  }`;

export const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const close = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, [isOpen]);

  return (
    <>
      <div className="tw:bg-blush border-bottom small">
        <div className="container d-flex justify-content-between align-items-center gap-3 py-2">
          <span className="d-flex align-items-center gap-2">
            <img src="/images/fleur-de-lis.svg" alt="" width="16" height="17" />
            <span>
              Proudly Louisiana Owned &amp; Operated
              <span className="d-none d-md-inline"> • Serving New Orleans &amp; Kenner</span>
            </span>
          </span>
          <span className="d-none d-md-inline">Tues–Sat: 10am–6pm</span>
        </div>
      </div>
      <header className="sticky-top bg-white border-bottom">
        <nav className="navbar navbar-expand-xl py-2 py-xl-0" aria-label="Main">
          <div className="container">
            <Link to="/" onClick={close} className="navbar-brand tw:leading-none text-body">
              <span className="d-block fw-bold fs-4">BEDS 4 LESS</span>
              <span className="d-block text-center text-secondary tw:text-xs tw:mt-1">nolabeds.com • Kenner, LA</span>
            </Link>
            <button
              type="button"
              className="navbar-toggler"
              aria-controls="main-nav"
              aria-expanded={isOpen}
              aria-label={isOpen ? "Close menu" : "Open menu"}
              onClick={() => setIsOpen((open) => !open)}
            >
              <span className="navbar-toggler-icon" />
            </button>
            <div id="main-nav" className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}>
              <ul className="navbar-nav mx-xl-auto gap-xl-3 py-3 py-xl-0">
                {NAV_ITEMS.map(({ to, label }) => (
                  <li key={to} className="nav-item">
                    <NavLink to={to} end onClick={close} className={navLinkClass}>
                      {label}
                    </NavLink>
                  </li>
                ))}
              </ul>
              <div className="d-flex flex-column flex-sm-row gap-2 pb-3 pb-xl-0">
                <ExternalLink href={BUSINESS.financingUrl} className="btn btn-primary">
                  Assisted Funding (Apply Now)
                </ExternalLink>
                <a href={BUSINESS.phoneHref} className="btn bg-white border tw:hover:bg-blush d-inline-flex align-items-center justify-content-center gap-2">
                  <Icon name="phone" className="text-primary" />
                  {BUSINESS.phone}
                </a>
              </div>
            </div>
          </div>
        </nav>
      </header>
    </>
  );
};
