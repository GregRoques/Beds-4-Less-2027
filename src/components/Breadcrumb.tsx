import { Link } from "react-router";

export const Breadcrumb = ({ current }: { current: string }) => (
  <nav aria-label="Breadcrumb">
    <ol className="breadcrumb small mb-4">
      <li className="breadcrumb-item"><Link to="/" className="text-secondary">Home</Link></li>
      <li className="breadcrumb-item active text-body" aria-current="page">{current}</li>
    </ol>
  </nav>
);
