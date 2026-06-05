
import { Suspense, lazy } from "react";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { NotificationsProvider } from "./contexts/NotificationsContext";
import { CompareProvider } from "./contexts/CompareContext";
import BackToTop from "./components/BackToTop";
import CompareTray from "./components/compare/CompareTray";
import ErrorBoundary from "./components/ErrorBoundary";
import SkipToContent from "./components/SkipToContent";
import RouteFallback from "./components/RouteFallback";

// Route-level code splitting: each page ships in its own chunk so the initial
// load only pulls in the landing page instead of every screen in the app.
const Index = lazy(() => import("./pages/Index"));
const ValueMyCar = lazy(() => import("./pages/ValueMyCar"));
const NotFound = lazy(() => import("./pages/NotFound"));
const Auth = lazy(() => import("./pages/Auth"));
const CarListing = lazy(() => import("./pages/CarListing"));
const AddListing = lazy(() => import("./pages/AddListing"));
const Admin = lazy(() => import("./pages/Admin"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const ThreadsPage = lazy(() => import("./pages/ThreadsPage"));
const SearchResults = lazy(() => import("./pages/SearchResults"));
const SnapAI = lazy(() => import("./pages/SnapAI"));
const AboutUs = lazy(() => import("./pages/AboutUs"));
const ContactUs = lazy(() => import("./pages/ContactUs"));
const Account = lazy(() => import("./pages/Account"));
const Compare = lazy(() => import("./pages/Compare"));
const FinanceCalculatorPage = lazy(() => import("./pages/FinanceCalculatorPage"));

const queryClient = new QueryClient();

const App = () => (
  <ErrorBoundary>
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <NotificationsProvider>
          <CompareProvider>
            <TooltipProvider>
              <BrowserRouter>
                <SkipToContent />
                {/* Named landmark that the skip link targets on every route. */}
                <div id="main-content" tabIndex={-1} className="outline-none">
                  <Suspense fallback={<RouteFallback />}>
                    <Routes>
                      <Route path="/" element={<Index />} />
                      <Route path="/value-my-car" element={<ValueMyCar />} />
                      <Route path="/auth" element={<Auth />} />
                      <Route path="/listing/:id" element={<CarListing />} />
                      <Route path="/add-listing" element={<AddListing />} />
                      <Route path="/admin" element={<Admin />} />
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route path="/dashboard/threads/:id" element={<ThreadsPage />} />
                      <Route path="/search" element={<SearchResults />} />
                      <Route path="/snap-ai" element={<SnapAI />} />
                      <Route path="/about-us" element={<AboutUs />} />
                      <Route path="/contact-us" element={<ContactUs />} />
                      <Route path="/account" element={<Account />} />
                      <Route path="/compare" element={<Compare />} />
                      <Route path="/finance-calculator" element={<FinanceCalculatorPage />} />
                      <Route path="*" element={<NotFound />} />
                    </Routes>
                  </Suspense>
                </div>
                <BackToTop />
                <CompareTray />
              </BrowserRouter>
            </TooltipProvider>
          </CompareProvider>
        </NotificationsProvider>
      </AuthProvider>
    </QueryClientProvider>
  </ErrorBoundary>
);

export default App;
