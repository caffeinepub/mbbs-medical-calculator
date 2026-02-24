import { RouterProvider, createRouter, createRoute, createRootRoute } from "@tanstack/react-router";
import { ThemeProvider } from "next-themes";
import { Toaster } from "@/components/ui/sonner";
import HomePage from "./pages/HomePage";
import DrugCalculatorPage from "./pages/DrugCalculatorPage";
import ClinicalCalculatorsPage from "./pages/ClinicalCalculatorsPage";
import Layout from "./components/Layout";

// Root route
const rootRoute = createRootRoute({
  component: Layout,
});

// Child routes
const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const drugsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/drugs",
  component: DrugCalculatorPage,
});

const calculatorsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/calculators",
  component: ClinicalCalculatorsPage,
});

// Create router
const routeTree = rootRoute.addChildren([indexRoute, drugsRoute, calculatorsRoute]);
const router = createRouter({ routeTree });

// TypeScript type safety
declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}

export default App;
