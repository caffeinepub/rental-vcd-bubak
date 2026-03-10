import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import HomePage from './pages/HomePage';
import CatalogPage from './pages/CatalogPage';
import VCDDetailPage from './pages/VCDDetailPage';
import KasirPage from './pages/KasirPage';
import Layout from './components/Layout';

const rootRoute = createRootRoute({
  component: Layout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: HomePage,
});

const catalogRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/katalog',
  component: CatalogPage,
});

const vcdDetailRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/vcd/$vcdId',
  component: VCDDetailPage,
});

const kasirRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/kasir',
  component: KasirPage,
});

const routeTree = rootRoute.addChildren([indexRoute, catalogRoute, vcdDetailRoute, kasirRoute]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem>
      <RouterProvider router={router} />
      <Toaster />
    </ThemeProvider>
  );
}
