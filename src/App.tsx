import { Navigate, Route, Routes } from "react-router-dom";
import MainLayout from "@/layouts/MainLayout";
import ScrollToTop from "@/shared/effects/ScrollToTop";
import About3Page from "@/pages/About3Page";
import Archive4Page from "@/pages/Archive4Page";
import BlogDetailsPage from "@/pages/BlogDetailsPage";
import Contact2Page from "@/pages/Contact2Page";
// The old home page is kept, unrouted, in case it comes back.
// import Home16Page from "@/pages/Home16Page";
import Portfolio3Page from "@/pages/Portfolio3Page";
import PortfolioDetails3Page from "@/pages/PortfolioDetails3Page";
import NotFoundPage from "@/pages/NotFoundPage";

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<MainLayout footerStyle={2} />}>
          {/* The About page is the home page. */}
          <Route path="/" element={<About3Page />} />
          <Route path="/about" element={<Navigate to="/" replace />} />
          <Route path="/services" element={<Navigate to="/" replace />} />
          <Route path="/portfolio" element={<Portfolio3Page />} />
          <Route path="/portfolio/:slug" element={<PortfolioDetails3Page />} />
          <Route path="/blog" element={<Archive4Page />} />
          <Route path="/blog/:slug" element={<BlogDetailsPage />} />
          <Route path="/contact" element={<Contact2Page />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  );
}
