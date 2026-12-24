import { ContentPage } from "../components/ContentPage";
import { SLEEP_SECTIONS } from "../content/scienceOfSleep";

const ScienceOfSleepPage = () => (
  <ContentPage
    title="The Science of Sleep"
    intro="Why good sleep matters, and simple ways to get more of it."
    image={{ src: "/images/science-of-sleep.webp", alt: "A restful night's sleep", width: 800, height: 533 }}
    sections={SLEEP_SECTIONS}
  />
);

export default ScienceOfSleepPage;
