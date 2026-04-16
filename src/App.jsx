import { BrowserRouter, Routes, Route } from 'react-router-dom';
import NavBar from "./landing_page/Navbar";
import TopBar from "./landing_page/Topbar";
import Hero from "./landing_page/Hero";
import Announcement from "./landing_page/AnnouncementBar";
import Features from "./landing_page/Features";
import Schedule from "./landing_page/ScheduleSection";
import SubjectsSection from "./landing_page/SubjectSection";
import Subjects from "./landing_page/Subject";
import Footer from "./landing_page/Footer";
import RegisterPage from "./RegisterPage";

// Landing page ko alag component mein nikalo
function LandingPage() {
  return (
    <div>
      <NavBar />
      <TopBar />
      <Hero />
      <Announcement />
      <Features />
      <Schedule />
      <SubjectsSection />
      <Subjects />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/register" element={<RegisterPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;