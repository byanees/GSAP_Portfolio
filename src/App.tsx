import { Navigate, Route, Routes } from "react-router-dom";
import { MISSING } from "@/data/pages/site";
import SiteLayout from "@/layouts/SiteLayout";
import CaseStudyPage from "@/pages/site/CaseStudyPage";
import ContactPage from "@/pages/site/ContactPage";
import HomePage from "@/pages/site/HomePage";
import LostPage from "@/pages/site/LostPage";
import NotePage from "@/pages/site/NotePage";
import NotesPage from "@/pages/site/NotesPage";
import WorkPage from "@/pages/site/WorkPage";
import ScrollToTop from "@/shared/effects/ScrollToTop";

// The pages before the redesign are kept in src/pages, unrouted.

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<SiteLayout footer="truck" />}>
          <Route path="/" element={<HomePage />} />
        </Route>
        <Route element={<SiteLayout footer="small" ground />}>
          <Route path="/portfolio" element={<WorkPage />} />
          <Route path="/portfolio/:slug" element={<CaseStudyPage />} />
          <Route path="/blog" element={<NotesPage />} />
          <Route path="/blog/:slug" element={<NotePage />} />
        </Route>
        <Route element={<SiteLayout />}>
          <Route path="/contact" element={<ContactPage />} />
        </Route>
        <Route path="/about" element={<Navigate to="/" replace />} />
        <Route path="/services" element={<Navigate to="/" replace />} />
        <Route element={<SiteLayout footer="truck" label={MISSING.label} />}>
          <Route path="*" element={<LostPage />} />
        </Route>
      </Routes>
    </>
  );
}
