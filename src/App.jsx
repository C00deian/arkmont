import { Route, Routes } from "react-router-dom";
import SiteLayout from "./components/layout/SiteLayout";
import { standardPages } from "./data/siteData";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import IndustriesPage from "./pages/IndustriesPage";
import LegalPage from "./pages/LegalPage";
import ProjectsPage from "./pages/ProjectsPage";
import StandardPage from "./pages/StandardPage";

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<StandardPage data={standardPages.about} />} />
        <Route path="services" element={<StandardPage data={standardPages.services} />} />
        <Route path="industries" element={<IndustriesPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="hse-quality" element={<StandardPage data={standardPages.hseQuality} />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="privacy" element={<LegalPage type="Privacy Policy" />} />
        <Route path="terms" element={<LegalPage type="Terms of Service" />} />
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  );
}
