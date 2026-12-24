import { Breadcrumb } from "../components/Breadcrumb";
import { ContactForm } from "../components/ContactForm";
import { ShowroomCard } from "../components/ShowroomCard";

const ContactPage = () => (
  <div className="container py-4 py-lg-5">
    <Breadcrumb current="Showroom & Contact Us" />
    <h1>Connect With Us</h1>
    <p className="mb-4 tw:max-w-lg">Visit our Kenner showroom to experience our mattresses and beds in person, or reach out to our team.</p>
    <div className="row g-3 g-lg-4">
      <div className="col-lg-6"><ShowroomCard /></div>
      <div className="col-lg-6">
        <div className="card h-100"><div className="card-body p-4"><h2 className="h5 mb-4">Send a Message</h2><ContactForm /></div></div>
      </div>
    </div>
  </div>
);

export default ContactPage;
