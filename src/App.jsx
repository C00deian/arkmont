import { Route, Routes } from "react-router-dom";
import SiteLayout from "./components/layout/SiteLayout";
import ContactPage from "./pages/ContactPage";
import AboutPage from "./pages/AboutPage";
import HomePage from "./pages/HomePage";
import HseQualityPage from "./pages/HseQualityPage";
import IndustriesPage from "./pages/IndustriesPage";
import LegalPage from "./pages/LegalPage";
import ProjectsPage from "./pages/ProjectsPage";
import ServicesPage from "./pages/ServicesPage";

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="services" element={<ServicesPage />} />
        <Route path="industries" element={<IndustriesPage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="hse-quality" element={<HseQualityPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="privacy" element={<LegalPage type="Privacy Policy" />} />
        <Route path="terms" element={<LegalPage type="Terms of Service" />} />
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  );
}
