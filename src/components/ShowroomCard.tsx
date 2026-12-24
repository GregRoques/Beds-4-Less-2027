import { BUSINESS, HOURS } from "../config/business";
import { useNow } from "../hooks/useNow";
import { getStoreStatus } from "../utils/storeHours";
import { ExternalLink } from "./ExternalLink";
import { Icon } from "./Icon";

export const ShowroomCard = () => {
  const now = useNow();
  const status = now ? getStoreStatus(now) : null;
  const heading = !status ? "Store Hours" : status.isOpenDay ? `Open Today: ${HOURS.label}` : "Closed Today";

  return (
    <div className="card h-100">
      <div className="card-body p-4">
        <h2 className="h5 mb-4">Kenner Showroom</h2>
        <div className="d-flex justify-content-between align-items-center gap-2 pb-3 border-bottom">
          <address className="d-flex gap-2 mb-0 fw-medium">
            <Icon name="pin" className="mt-1" />
            <span>
              {BUSINESS.street},
              <br />
              {BUSINESS.city}, {BUSINESS.region} {BUSINESS.postalCode}
            </span>
          </address>
          <ExternalLink href={BUSINESS.directionsUrl} className="btn btn-sm bg-white border tw:hover:bg-blush d-inline-flex align-items-center gap-1 text-nowrap">
            Get Directions <Icon name="arrow" />
          </ExternalLink>
        </div>
        <div className="py-3 border-bottom d-flex flex-column gap-2">
          <a href={BUSINESS.phoneHref} className="d-flex align-items-center gap-2 text-body fw-medium"><Icon name="phone" />{BUSINESS.phone}</a>
          <a href={`mailto:${BUSINESS.email}`} className="d-flex align-items-center gap-2 text-body fw-medium"><Icon name="mail" />{BUSINESS.email}</a>
        </div>
        <div className="py-3">
          <div className="d-flex flex-wrap justify-content-between gap-2 mb-2">
            <span className="d-flex align-items-center gap-2 fw-medium"><Icon name="clock" />{heading}</span>
            {status?.isOpenNow && <span className="tw:text-open fw-medium">● Open Now</span>}
          </div>
          <dl className="small ps-4 mb-0">
            <div className="d-flex justify-content-between py-1 border-bottom"><dt className="fw-normal">Tue – Sat</dt><dd className="mb-0">{HOURS.label}</dd></div>
            <div className="d-flex justify-content-between py-1"><dt className="fw-normal">Sun &amp; Mon</dt><dd className="mb-0">Closed</dd></div>
          </dl>
        </div>
        <iframe title="Map to Beds 4 Less" src={BUSINESS.mapEmbedUrl} loading="lazy" className="d-block w-100 border-0 rounded tw:h-56" />
      </div>
    </div>
  );
};
