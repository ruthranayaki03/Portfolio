import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Suspense, memo } from "react";
import { Analytics } from "@vercel/analytics/react";
import ErrorBoundary from "./components/ErrorBoundary";
import ScrollToTop from "./components/ScrollToTop";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import { ThemeProvider } from "./components/theme-provider";

// Optimized query client with better caching
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutes
      gcTime: 1000 * 60 * 30, // 30 minutes
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

const LoadingSpinner = memo(() => (
  <div className="flex items-center justify-center min-h-screen bg-background relative overflow-hidden">
    <div className="fixed inset-0 bg-gradient-to-br from-forest-950/20 via-black to-emerald-950/20 -z-10" />
    <div className="relative">
      <div className="w-16 h-16 rounded-full border-2 border-emerald-500/10" />
      <div className="absolute inset-0 w-16 h-16 rounded-full border-t-2 border-emerald-500 animate-spin" />
      <div className="absolute inset-2 w-12 h-12 rounded-full border-b-2 border-forest-500/50 animate-reverse-spin" />
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-1 h-1 bg-emerald-500 rounded-full animate-ping" />
      </div>
    </div>
  </div>
));

LoadingSpinner.displayName = 'LoadingSpinner';

const App = memo(() => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
      <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
        <div className="w-full min-h-screen bg-background text-foreground selection:bg-emerald-500/30 selection:text-emerald-200">
          <Toaster />
          <Sonner position="top-center" richColors theme="dark" closeButton />
          <BrowserRouter>
            <ScrollToTop />
            <ErrorBoundary>
              <Suspense fallback={<LoadingSpinner />}>
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </Suspense>
            </ErrorBoundary>
          </BrowserRouter>
          <Analytics />
        </div>
      </ThemeProvider>
      </TooltipProvider>
    </QueryClientProvider>
  </ErrorBoundary>
));

App.displayName = 'App';

export default App;
