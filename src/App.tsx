import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DashboardPage from "./pages/DashboardPage";
import NewReport from "./pages/forms/NewReport";
import ViewMissions from "./pages/forms/ViewMissions";
import ContactTutor from "./pages/forms/ContactTutor";
import NewApplication from "./pages/forms/NewApplication";
import CreateOffer from "./pages/forms/CreateOffer";
import CreateMission from "./pages/forms/CreateMission";
import ViewOfferDetails from "./pages/forms/ViewOfferDetails";
import { AddLogbookEntry } from "./pages/forms/AddLogbookEntry";
import Demo from "./pages/Demo";
import MissionDetails from "./pages/forms/MissionDetails";
import UpdateMission from "./pages/forms/UpdateMission";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard/:role" element={<DashboardPage />} />
          <Route path="/new-report" element={<NewReport />} />
          <Route path="/view-missions" element={<ViewMissions />} />
          <Route path="/contact-tutor" element={<ContactTutor />} />
          <Route path="/new-application" element={<NewApplication />} />
          <Route path="/create-offer" element={<CreateOffer />} />
          <Route path="/create-mission" element={<CreateMission />} />
          <Route path="/offer-details/:id" element={<ViewOfferDetails />} />
          <Route path="/add-logbook-entry" element={<AddLogbookEntry />} />
          <Route path="/demo" element={<Demo />} />
          <Route path="/mission-details/:id" element={<MissionDetails />} />
          <Route path="/update-mission/:id" element={<UpdateMission />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
