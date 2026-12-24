import { Link } from "react-router";

const NotFoundPage = () => (
  <div className="container py-5 text-center">
    <h1>Page Not Found</h1>
    <p>We couldn’t find that page.</p>
    <Link to="/" className="btn btn-primary">Go to the homepage</Link>
  </div>
);

export default NotFoundPage;
