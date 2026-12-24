import { ExternalLink } from "../components/ExternalLink";
import { BUSINESS } from "../config/business";

const REVIEW_SITES = [
  { label: "Review us on Facebook", href: "https://www.facebook.com/beds4less/reviews/" },
  { label: "Review us on Yelp", href: "https://www.yelp.com/writeareview/biz/Fr7pQ3blnqbbNxKVUGNv0g" },
  { label: "Review us on Google", href: "https://www.google.com/maps/search/?api=1&query=Beds+4+Less+3729+Williams+Blvd+Kenner+LA" },
];
const EMAIL_SHARE = `mailto:?subject=${encodeURIComponent("Check Out Beds 4 Less")}&body=${encodeURIComponent(`I just got a great new mattress from Beds 4 Less. Check them out: ${BUSINESS.url}`)}`;

const ReviewPage = () => (
  <div className="container py-5 text-center tw:max-w-2xl">
    <h1 className="display-5">Thank You!</h1>
    <p className="lead">We are very grateful to have you as a customer. Please write us a review using one of the links below and let future visitors know what you thought of your new mattress.</p>
    <div className="d-grid gap-3 my-4">
      {REVIEW_SITES.map(({ label, href }) => <ExternalLink key={href} href={href} className="btn btn-primary btn-lg">{label}</ExternalLink>)}
    </div>
    <h2 className="h4 mt-5">Share with Friends</h2>
    <div className="d-flex justify-content-center gap-2">
      <a href={EMAIL_SHARE} className="btn bg-white border">Email</a>
      <ExternalLink href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(BUSINESS.url)}`} className="btn bg-white border">Facebook</ExternalLink>
    </div>
  </div>
);

export default ReviewPage;
