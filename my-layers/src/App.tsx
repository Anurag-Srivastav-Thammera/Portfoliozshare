import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HelmetProvider } from "react-helmet-async";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import WelcomeHall from "./pages/WelcomeHall";
import AboutPage from "./pages/About/AboutPage";
import WriterPage from "./pages/Writer/WriterPage";
import StoryPage from "./pages/Writer/StoryPage";
import CompanyPage from "./pages/Company/CompanyPage";
import FunStatistics from "./pages/FunStatistics";
import NotFound from "./pages/NotFound";
import BlogPage from "./pages/Blog/BlogPage";
import BlogPost from "./pages/Blog/BlogPost";
import WikiPage from "./pages/Wiki/WikiPage";
import ContactPage from "./pages/Contact/ContactPage";

const queryClient = new QueryClient();

import ScrollToTop from "./components/ScrollToTop";

const App = () => (
  <HelmetProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            <Route path="/" element={<WelcomeHall />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/writer" element={<WriterPage />} />
            <Route path="/writer/story/:id" element={<StoryPage />} />
            <Route path="/company" element={<CompanyPage />} />
            <Route path="/fun-stats" element={<FunStatistics />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:id" element={<BlogPost />} />
            <Route path="/wiki" element={<WikiPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </HelmetProvider>
);

export default App;
