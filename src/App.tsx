import { lazy } from "react";
import { Route, Routes } from "react-router";
import { Layout } from "./components/Layout";
import { ROUTES } from "./config/routes";

const HomePage = lazy(() => import("./pages/HomePage"));
const ProductsPage = lazy(() => import("./pages/ProductsPage"));
const ShoppingGuidePage = lazy(() => import("./pages/ShoppingGuidePage"));
const ScienceOfSleepPage = lazy(() => import("./pages/ScienceOfSleepPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const ReviewPage = lazy(() => import("./pages/ReviewPage"));
const NotFoundPage = lazy(() => import("./pages/NotFoundPage"));

export const App = () => (
  <Routes>
    <Route element={<Layout />}>
      <Route path={ROUTES.home.path} element={<HomePage />} />
      <Route path={ROUTES.products.path} element={<ProductsPage />} />
      <Route path={ROUTES.shop.path} element={<ShoppingGuidePage />} />
      <Route path={ROUTES.sleep.path} element={<ScienceOfSleepPage />} />
      <Route path={ROUTES.contact.path} element={<ContactPage />} />
      <Route path={ROUTES.review.path} element={<ReviewPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Route>
  </Routes>
);
