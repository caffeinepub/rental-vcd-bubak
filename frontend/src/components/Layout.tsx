import { Outlet, Link, useRouterState } from '@tanstack/react-router';
import { Film, ShoppingCart, Home, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Layout() {
  const router = useRouterState();
  const currentPath = router.location.pathname;

  return (
    <div className="min-h-screen flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <img src="/assets/generated/bubak-logo-transparent.dim_200x100.png" alt="Bubak Logo" className="h-10" />
            <div className="flex flex-col">
              <span className="font-bold text-lg leading-none">Rental VCD Bubak</span>
              <span className="text-xs text-muted-foreground">Nostalgia dalam Kepingan</span>
            </div>
          </Link>
          
          <nav className="flex items-center space-x-2">
            <Button
              variant={currentPath === '/' ? 'default' : 'ghost'}
              size="sm"
              asChild
            >
              <Link to="/">
                <Home className="mr-2 h-4 w-4" />
                Beranda
              </Link>
            </Button>
            <Button
              variant={currentPath === '/katalog' ? 'default' : 'ghost'}
              size="sm"
              asChild
            >
              <Link to="/katalog">
                <BookOpen className="mr-2 h-4 w-4" />
                Katalog
              </Link>
            </Button>
            <Button
              variant={currentPath === '/kasir' ? 'default' : 'ghost'}
              size="sm"
              asChild
            >
              <Link to="/kasir">
                <ShoppingCart className="mr-2 h-4 w-4" />
                Kasir
              </Link>
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t bg-muted/50">
        <div className="container py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold mb-3">Rental VCD Bubak</h3>
              <p className="text-sm text-muted-foreground">
                Menyediakan koleksi VCD terlengkap untuk hiburan keluarga Anda.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Layanan</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Sewa VCD (3 hari)</li>
                <li>Beli VCD</li>
                <li>Pembayaran Cash & E-wallet</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-3">Kontak</h3>
              <p className="text-sm text-muted-foreground">
                Kunjungi toko kami untuk pengalaman nostalgia yang tak terlupakan.
              </p>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t text-center text-sm text-muted-foreground">
            © 2025. Built with ❤️ using{' '}
            <a href="https://caffeine.ai" target="_blank" rel="noopener noreferrer" className="underline hover:text-foreground">
              caffeine.ai
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
