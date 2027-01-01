import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import { RoleSelector } from "@/components/RoleSelector";
import { ProjectSelector } from "@/components/ProjectSelector";
import { Footer } from "@/components/Footer";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { ProjectProvider } from "@/contexts/ProjectContext";
import Dashboard from "./pages/Dashboard";
import Inicio from "./pages/Inicio";
import Cotizaciones from "./pages/Cotizaciones";
import WorkOrder from "./pages/WorkOrder";
import CentroWorkOrders from "./pages/CentroWorkOrders";
import Aprobaciones from "./pages/Aprobaciones";
import Estimaciones from "./pages/Estimaciones";
import Conceptos from "./pages/Conceptos";
import CentrosCostos from "./pages/CentrosCostos";
import Auth from "./pages/Auth";
import AcceptInvitation from "./pages/AcceptInvitation";
import SupportDashboard from "./pages/SupportDashboard";
import { SupportRoute } from "./components/SupportRoute";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

// Presentation is public; real data and operations remain protected by Cloud permissions.
function PresentationRoute({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();

  return (
    <>
      {!user && (
        <div role="status" className="fixed bottom-4 right-4 z-50 max-w-sm rounded-xl border border-border bg-card px-4 py-3 text-sm text-foreground shadow-md">
          <p className="font-semibold">Modo demostración</p>
          <p className="text-xs text-muted-foreground">Entrada sin cuenta. Los datos y documentos reales permanecen privados.</p>
        </div>
      )}
      {children}
    </>
  );
}

// Main layout with sidebar
function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <ProjectProvider>
      <SidebarProvider>
        <div className="min-h-screen flex w-full bg-background">
          <AppSidebar />
          <div className="flex-1 flex flex-col">
            <header className="h-16 border-b border-border bg-card flex items-center justify-between px-6 sticky top-0 z-10 shadow-sm">
              <div className="flex items-center gap-4">
                <SidebarTrigger />
                <ProjectSelector />
              </div>
              <RoleSelector />
            </header>
            <main className="flex-1 p-4 md:p-8 overflow-auto bg-main-background">
              <div className="max-w-7xl mx-auto">
                {children}
              </div>
            </main>
            <Footer />
          </div>
        </div>
      </SidebarProvider>
    </ProjectProvider>
  );
}

const AppRoutes = () => (
  <Routes>
    {/* Public routes */}
    <Route path="/auth" element={<Navigate to="/" replace />} />
    <Route path="/acceso-privado" element={<Auth />} />
    <Route path="/invite" element={<AcceptInvitation />} />
    
    {/* Executive home (Centro de Control Ejecutivo) */}
    <Route
      path="/"
      element={
        <PresentationRoute>
          <Inicio />
        </PresentationRoute>
      }
    />

    <Route path="/cotizaciones" element={<PresentationRoute><Cotizaciones /></PresentationRoute>} />
    <Route path="/work-order" element={<PresentationRoute><WorkOrder /></PresentationRoute>} />
    <Route path="/centro-work-orders" element={<PresentationRoute><CentroWorkOrders /></PresentationRoute>} />

    {/* Public presentation of estimations; private data still requires an account. */}
    <Route
      path="/dashboard"
      element={
        <PresentationRoute>
          <MainLayout>
            <Dashboard />
          </MainLayout>
        </PresentationRoute>
      }
    />
    <Route
      path="/aprobaciones"
      element={
        <PresentationRoute>
          <MainLayout>
            <Aprobaciones />
          </MainLayout>
        </PresentationRoute>
      }
    />
    <Route
      path="/estimaciones"
      element={
        <PresentationRoute>
          <MainLayout>
            <Estimaciones />
          </MainLayout>
        </PresentationRoute>
      }
    />
    <Route
      path="/conceptos"
      element={
        <PresentationRoute>
          <MainLayout>
            <Conceptos />
          </MainLayout>
        </PresentationRoute>
      }
    />
    <Route
      path="/centros-costos"
      element={
        <PresentationRoute>
          <MainLayout>
            <CentrosCostos />
          </MainLayout>
        </PresentationRoute>
      }
    />

    {/* Support Route */}
    <Route element={<SupportRoute />}>
      <Route path="/support-dashboard" element={<MainLayout><SupportDashboard /></MainLayout>} />
    </Route>

    <Route path="*" element={<NotFound />} />
  </Routes>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <div className="antialiased min-h-screen bg-background font-sans text-foreground selection:bg-primary selection:text-primary-foreground">
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </BrowserRouter>
      </div>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
