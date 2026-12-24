import { ContentPage } from "../components/ContentPage";
import { SHOPPING_SECTIONS } from "../content/shoppingGuide";

const ShoppingGuidePage = () => (
  <ContentPage
    title="Shopping Guide"
    intro="How to tell when you need a new mattress, and how to choose the right size, comfort and support."
    image={{ src: "/images/shopping-guide.webp", alt: "Choosing a mattress", width: 800, height: 560 }}
    sections={SHOPPING_SECTIONS}
  />
);

export default ShoppingGuidePage;
