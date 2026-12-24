import { Link } from "react-router";
import { BUSINESS } from "../config/business";
import type { ContentBlock, ContentSection } from "../content/types";
import { Breadcrumb } from "./Breadcrumb";
import { Icon } from "./Icon";

const Block = ({ block }: { block: ContentBlock }) => {
  switch (block.kind) {
    case "paragraph":
      return <p>{block.text}</p>;
    case "list": {
      const List = block.ordered ? "ol" : "ul";
      return <List className="ps-4">{block.items.map((item) => <li key={item} className="mb-2">{item}</li>)}</List>;
    }
    case "definitions":
      return (
        <dl className="mb-0">
          {block.items.map(({ term, text }) => (
            <div key={term} className="py-3 border-top"><dt>{term}</dt><dd className="mb-0">{text}</dd></div>
          ))}
        </dl>
      );
    case "table":
      return (
        <table className="w-100">
          <caption className="visually-hidden">{block.caption}</caption>
          <thead><tr>{block.columns.map((column) => <th key={column} scope="col" className="py-2 border-bottom">{column}</th>)}</tr></thead>
          <tbody>
            {block.rows.map(([label, value]) => (
              <tr key={label}><th scope="row" className="py-2 border-bottom fw-medium">{label}</th><td className="py-2 border-bottom">{value}</td></tr>
            ))}
          </tbody>
        </table>
      );
  }
};

interface ContentPageProps {
  title: string;
  intro: string;
  image: { src: string; alt: string; width: number; height: number };
  sections: readonly ContentSection[];
}

export const ContentPage = ({ title, intro, image, sections }: ContentPageProps) => (
  <div className="container py-4 py-lg-5">
    <Breadcrumb current={title} />
    <div className="row g-4 g-lg-5 align-items-center mb-5">
      <div className="col-lg-6">
        <h1 className="display-5">{title}</h1>
        <p className="lead mb-0">{intro}</p>
      </div>
      <div className="col-lg-6">
        <img {...image} fetchPriority="high" className="w-100 h-auto rounded-4 shadow object-fit-cover tw:aspect-video" />
      </div>
    </div>
    <div className="row g-4 g-lg-5">
      <nav className="col-lg-3" aria-label="On this page">
        <div className="tw:lg:sticky tw:lg:top-28">
          <p className="fw-bold mb-2">On this page</p>
          <ul className="list-unstyled mb-0">
            {sections.map(({ id, heading }) => <li key={id}><a href={`#${id}`} className="d-block py-1 text-body">{heading}</a></li>)}
          </ul>
        </div>
      </nav>
      <div className="col-lg-9 d-flex flex-column gap-4">
        {sections.map(({ id, heading, blocks }) => (
          <section key={id} id={id} className="card tw:scroll-mt-28">
            <div className="card-body p-4">
              <h2 className="h4 mb-3">{heading}</h2>
              {blocks.map((block, index) => <Block key={index} block={block} />)}
            </div>
          </section>
        ))}
        <section className="tw:bg-blush rounded-4 p-4 p-md-5 text-center">
          <h2 className="h3">Try one in person</h2>
          <p>Visit us at {BUSINESS.street}, {BUSINESS.city}. Open Tuesday to Saturday, 10am to 6pm.</p>
          <div className="d-flex flex-wrap justify-content-center gap-2">
            <Link to="/contact" className="btn btn-primary d-inline-flex align-items-center gap-2">Hours &amp; Directions <Icon name="arrow" /></Link>
            <a href={BUSINESS.phoneHref} className="btn bg-white border d-inline-flex align-items-center gap-2"><Icon name="phone" className="text-primary" />Call {BUSINESS.phone}</a>
          </div>
        </section>
      </div>
    </div>
  </div>
);
