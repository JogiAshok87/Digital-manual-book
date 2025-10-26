import React, { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import Overview from "./pages/Overview";
import Entities from "./pages/Entities";
import Maintenance from "./pages/Maintenance";
import ServiceHistory from "./pages/ServiceHistory";
import TorqueSpecs from "./pages/TorqueSpecs";
import Packing from "./pages/Packing";
import Unpacking from "./pages/Unpacking";
import FAQs from "./pages/FAQs";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const handleLogin = async (email: string, password: string): Promise<boolean> => {
    // Simulate authentication delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Hardcoded credentials check
    if (email === "ashok123@gmail.com" && password === "password#123") {
      setIsAuthenticated(true);
      return true;
    }
    return false;
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  if (!isAuthenticated) {
    return (
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <Login onLogin={handleLogin} />
        </TooltipProvider>
      </QueryClientProvider>
    );
  }

  return (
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
                  <button
                    onClick={handleLogout}
                    className="ml-auto text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    Logout
                  </button>
                </header>
                <main className="flex-1 overflow-auto bg-background">
                  <Routes>
                    <Route path="/" element={<Navigate to="/overview" replace />} />
                    <Route path="/overview" element={<Overview />} />
                    <Route path="/entities" element={<Entities />} />
                    <Route path="/maintenance" element={<Maintenance />} />
                    <Route path="/service-history" element={<ServiceHistory />} />
                    <Route path="/torque-specs" element={<TorqueSpecs />} />
                    <Route path="/packing" element={<Packing />} />
                    <Route path="/unpacking" element={<Unpacking />} />
                    <Route path="/faqs" element={<FAQs />} />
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
};

export default App;
