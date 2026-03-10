import { Link } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Film, Clock, CreditCard, ShoppingBag, ArrowRight } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="container py-12 space-y-16">
      {/* Hero Section */}
      <section className="relative rounded-2xl overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/generated/rental-store-interior.dim_800x600.jpg"
            alt="Rental Store Interior"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent" />
        </div>
        <div className="relative px-8 py-20 md:py-32">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
              Selamat Datang di <span className="text-primary">Rental VCD Bubak</span>
            </h1>
            <p className="text-xl text-muted-foreground">
              Nikmati koleksi film terlengkap dalam format VCD. Sewa atau beli, pilihan ada di tangan Anda!
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild>
                <Link to="/katalog">
                  <Film className="mr-2 h-5 w-5" />
                  Lihat Katalog
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link to="/kasir">
                  <ShoppingBag className="mr-2 h-5 w-5" />
                  Ke Kasir
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold">Cara Sewa & Beli VCD</h2>
          <p className="text-muted-foreground">Proses mudah dan cepat untuk hiburan Anda</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Rental Process */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock className="h-5 w-5 text-primary" />
                Proses Sewa VCD
              </CardTitle>
              <CardDescription>Sewa VCD selama 3 hari dengan harga terjangkau</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                    1
                  </div>
                  <div>
                    <p className="font-medium">Pilih VCD dari Katalog</p>
                    <p className="text-sm text-muted-foreground">Cari film favorit Anda di halaman katalog</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                    2
                  </div>
                  <div>
                    <p className="font-medium">Proses di Kasir</p>
                    <p className="text-sm text-muted-foreground">Pilih metode pembayaran (Cash/E-wallet)</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                    3
                  </div>
                  <div>
                    <p className="font-medium">Nikmati Selama 3 Hari</p>
                    <p className="text-sm text-muted-foreground">Tonton film dan kembalikan tepat waktu</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                    4
                  </div>
                  <div>
                    <p className="font-medium">Kembalikan VCD</p>
                    <p className="text-sm text-muted-foreground">Proses pengembalian di kasir</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Purchase Process */}
          <Card className="border-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShoppingBag className="h-5 w-5 text-primary" />
                Proses Beli VCD
              </CardTitle>
              <CardDescription>Miliki VCD favorit Anda selamanya</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-3">
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                    1
                  </div>
                  <div>
                    <p className="font-medium">Pilih VCD dari Katalog</p>
                    <p className="text-sm text-muted-foreground">Cari film yang ingin Anda miliki</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                    2
                  </div>
                  <div>
                    <p className="font-medium">Beli di Kasir</p>
                    <p className="text-sm text-muted-foreground">Pilih opsi beli dan metode pembayaran</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-semibold">
                    3
                  </div>
                  <div>
                    <p className="font-medium">VCD Milik Anda</p>
                    <p className="text-sm text-muted-foreground">Tonton kapan saja tanpa batas waktu</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Payment Methods */}
      <section className="space-y-8">
        <div className="text-center space-y-2">
          <h2 className="text-3xl font-bold">Metode Pembayaran</h2>
          <p className="text-muted-foreground">Kami menerima berbagai metode pembayaran untuk kemudahan Anda</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <Card>
            <CardContent className="pt-6 text-center space-y-4">
              <img src="/assets/generated/rupiah-cash.dim_300x200.jpg" alt="Cash Payment" className="w-32 h-24 object-cover mx-auto rounded-lg" />
              <div>
                <h3 className="font-semibold text-lg">Tunai (Cash)</h3>
                <p className="text-sm text-muted-foreground">Pembayaran langsung dengan uang tunai</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6 text-center space-y-4">
              <img src="/assets/generated/ewallet-icon-transparent.dim_100x100.png" alt="E-wallet" className="w-32 h-24 object-contain mx-auto" />
              <div>
                <h3 className="font-semibold text-lg">E-wallet</h3>
                <p className="text-sm text-muted-foreground">Pembayaran digital yang praktis</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-primary text-primary-foreground rounded-2xl p-8 md:p-12 text-center space-y-6">
        <h2 className="text-3xl md:text-4xl font-bold">Siap Memulai?</h2>
        <p className="text-lg opacity-90 max-w-2xl mx-auto">
          Jelajahi koleksi VCD kami dan temukan film favorit Anda hari ini!
        </p>
        <Button size="lg" variant="secondary" asChild>
          <Link to="/katalog">
            Lihat Katalog Lengkap
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </section>
    </div>
  );
}
