import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import Overview from "./pages/Overview";
import Entities from "./pages/Entities";
import Maintenance from "./pages/Maintenance";
import ServiceHistory from "./pages/ServiceHistory";
import TorqueSpecs from "./pages/TorqueSpecs";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <SidebarProvider>
          <div className="min-h-screen flex w-full">
            <AppSidebar />
            <div className="flex-1 flex flex-col">
              <header className="h-14 border-b border-border bg-card flex items-center px-4 sticky top-0 z-10">
                <SidebarTrigger />
                <h1 className="ml-4 text-sm font-medium text-muted-foreground">
                  Digital Motorcycle Manual
                </h1>
              </header>
              <main className="flex-1 overflow-auto bg-background">
                <Routes>
                  <Route path="/" element={<Overview />} />
                  <Route path="/entities" element={<Entities />} />
                  <Route path="/maintenance" element={<Maintenance />} />
                  <Route path="/service-history" element={<ServiceHistory />} />
                  <Route path="/torque-specs" element={<TorqueSpecs />} />
                  {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
            </div>
          </div>
        </SidebarProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
