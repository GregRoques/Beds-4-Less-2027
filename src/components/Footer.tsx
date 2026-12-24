import { Link } from "react-router";
import { BUSINESS, HOURS } from "../config/business";
import { NAV_ITEMS } from "../config/routes";
import { ExternalLink } from "./ExternalLink";

export const Footer = () => (
  <footer className="tw:bg-blush border-top mt-5 py-5">
    <div className="container">
      <div className="row g-4">
        <div className="col-md-4">
          <p className="fw-bold fs-5 mb-2">BEDS 4 LESS</p>
          <address className="mb-0">
            {BUSINESS.street}
            <br />
            {BUSINESS.city}, {BUSINESS.region} {BUSINESS.postalCode}
            <br />
            <a href={BUSINESS.phoneHref}>{BUSINESS.phone}</a>
            <br />
            <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
          </address>
        </div>
        <div className="col-6 col-md-4">
          <p className="fw-bold mb-2">Explore</p>
          <ul className="list-unstyled mb-0">
            {NAV_ITEMS.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} className="d-inline-block py-1 text-body">{label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="col-6 col-md-4">
          <p className="fw-bold mb-2">Hours</p>
          <p className="mb-3">
            Tues – Sat: {HOURS.label}
            <br />
            Sun &amp; Mon: Closed
          </p>
          <ExternalLink href={BUSINESS.facebookUrl} className="me-3">Facebook</ExternalLink>
          <ExternalLink href={BUSINESS.yelpUrl}>Yelp</ExternalLink>
        </div>
      </div>
    </div>
  </footer>
);
