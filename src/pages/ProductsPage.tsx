import { ContentPage } from "../components/ContentPage";
import { PRODUCT_SECTIONS } from "../content/products";

const ProductsPage = () => (
  <ContentPage
    title="Our Products"
    intro="Name brand mattresses, foundations, frames, pillows and protectors at a fraction of retail cost."
    image={{ src: "/images/our-products.webp", alt: "Rows of mattresses in the Beds 4 Less showroom", width: 1200, height: 800 }}
    sections={PRODUCT_SECTIONS}
  />
);

export default ProductsPage;
