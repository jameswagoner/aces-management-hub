import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { DashboardLayout } from "@/components/layout";
import Dashboard from "./pages/Dashboard";
import ClientsPage from "./pages/ClientsPage";
import ClientDetailPage from "./pages/ClientDetailPage";
 import VideosPage from "./pages/VideosPage";
 import VideoCreatePage from "./pages/VideoCreatePage";
 import VideoDetailPage from "./pages/VideoDetailPage";
 import PdfsPage from "./pages/PdfsPage";
 import PdfCreatePage from "./pages/PdfCreatePage";
 import PdfDetailPage from "./pages/PdfDetailPage";
 import NewModulesPage from "./pages/NewModulesPage";
 import ModuleCreatePage from "./pages/ModuleCreatePage";
 import NewModuleDetailPage from "./pages/NewModuleDetailPage";
import FormsPage from "./pages/FormsPage";
import FormBuilderPage from "./pages/FormBuilderPage";
import SettingsPage from "./pages/SettingsPage";
import NotFound from "./pages/NotFound";
import LoginPage from "./pages/LoginPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/reset-password" element={<ResetPasswordPage />} />
          <Route path="/*" element={
            <DashboardLayout>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/clients" element={<ClientsPage />} />
                <Route path="/clients/:id" element={<ClientDetailPage />} />
                 <Route path="/videos" element={<VideosPage />} />
                 <Route path="/videos/create" element={<VideoCreatePage />} />
                 <Route path="/videos/:id" element={<VideoDetailPage />} />
                 <Route path="/pdfs" element={<PdfsPage />} />
                 <Route path="/pdfs/create" element={<PdfCreatePage />} />
                 <Route path="/pdfs/:id" element={<PdfDetailPage />} />
                 <Route path="/modules" element={<NewModulesPage />} />
                 <Route path="/modules/create" element={<ModuleCreatePage />} />
                 <Route path="/modules/:id" element={<NewModuleDetailPage />} />
                <Route path="/forms" element={<FormsPage />} />
                <Route path="/forms/:id" element={<FormBuilderPage />} />
                <Route path="/settings" element={<SettingsPage />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
            </DashboardLayout>
          } />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
