import { Link } from "react-router";
import { ExternalLink } from "../components/ExternalLink";
import { Icon } from "../components/Icon";
import { RandomReview } from "../components/RandomReview";
import { VideoPlayer } from "../components/VideoPlayer";
import { BUSINESS, HOURS } from "../config/business";

const outlineButton = "btn bg-white border tw:hover:bg-blush d-inline-flex align-items-center gap-2";

const HomePage = () => (
  <div className="container py-4 py-lg-5">
    <section className="row g-4 g-lg-5 align-items-center mb-5">
      <div className="col-lg-6">
        <p className="tw:text-bronze fw-medium text-uppercase mb-2">Louisiana Owned &amp; Operated</p>
        <h1 className="text-uppercase tw:text-3xl tw:leading-tight tw:lining-nums">
          Name Brand Mattresses <span className="d-sm-block">Up to 80% Off Retail Pricing</span>
        </h1>
        <p className="my-3">
          Beds 4 Less specializes in selling top quality bedding from major bedding manufacturers at a fraction of the
          retail cost. Our mattresses and box springs are overstocks, close-outs, freight returns, and mismatched products.
        </p>
        <div className="d-flex flex-wrap gap-2 mb-3">
          <ExternalLink href={BUSINESS.financingUrl} className="btn btn-primary btn-lg fs-6 d-inline-flex align-items-center gap-2">
            Apply for Assisted Funding <Icon name="arrow" />
          </ExternalLink>
          <a href={BUSINESS.phoneHref} className={`${outlineButton} btn-lg fs-6`}><Icon name="phone" className="text-primary" />Call {BUSINESS.phone}</a>
        </div>
        <p className="small text-secondary mb-0">{BUSINESS.street}, {BUSINESS.city}, {BUSINESS.region} ({BUSINESS.landmark})</p>
      </div>
      <div className="col-lg-6"><VideoPlayer /></div>
    </section>
    <div className="row g-3 g-lg-4">
      <section className="col-md-6 col-lg-4">
        <div className="card h-100">
          <div className="card-body p-4 d-flex flex-column align-items-start">
            <h2 className="h5 mb-3">Assisted Funding Options</h2>
            <div className="d-flex align-items-center gap-3 mb-3">
              <img src="/images/snap-icon.svg" alt="Snap Finance" width="64" height="64" />
              <p className="fw-medium fs-5 tw:leading-snug mb-0">Snap Offers Financing Options</p>
            </div>
            <p>Lease-to-own options made simple. Click here to apply online and get pre-approved before your visit.</p>
            <ExternalLink href={BUSINESS.financingUrl} className={`${outlineButton} mt-auto`}>Apply for Financing <Icon name="arrow" /></ExternalLink>
          </div>
        </div>
      </section>
      <section className="col-md-6 col-lg-4">
        <div className="card h-100">
          <div className="card-body p-4 d-flex flex-column align-items-start">
            <h2 className="h5 mb-3">Louisiana Proud</h2>
            <img src="/images/louisiana-heart.svg" alt="Louisiana with a heart over the New Orleans area" width="110" height="100" className="align-self-center mb-3" />
            <p>Beds 4 Less is a locally owned and operated business. We are proud to serve the New Orleans Metropolitan Area.</p>
            <Link to="/about" className="fw-medium mt-auto">Learn About Us</Link>
          </div>
        </div>
      </section>
      <section className="col-lg-4">
        <div className="card h-100">
          <div className="card-body p-4 d-flex flex-column align-items-start">
            <h2 className="h5 mb-3">Kenner Store &amp; Hours</h2>
            <p className="mb-2">
              {BUSINESS.street}, {BUSINESS.city}, {BUSINESS.region} {BUSINESS.postalCode}
              <br />
              <span className="small text-secondary">({BUSINESS.landmark})</span>
            </p>
            <p>Tues – Sat: {HOURS.label}<br />Sun &amp; Mon: Closed</p>
            <div className="w-100"><RandomReview /></div>
            <ExternalLink href={BUSINESS.directionsUrl} className={`${outlineButton} mt-auto`}><Icon name="map" className="tw:text-bronze" />Get Directions</ExternalLink>
          </div>
        </div>
      </section>
    </div>
  </div>
);

export default HomePage;
