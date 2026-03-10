import { useParams, Link } from '@tanstack/react-router';
import { useGetVCD } from '@/hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, ShoppingCart, Clock, DollarSign } from 'lucide-react';
import { Category, Status } from '@/backend';

const categoryLabels: Record<Category, string> = {
  [Category.action]: 'Action',
  [Category.drama]: 'Drama',
  [Category.komedi]: 'Komedi',
  [Category.horor]: 'Horor',
  [Category.keluarga]: 'Keluarga',
  [Category.other]: 'Lainnya',
};

const statusLabels: Record<Status, { label: string; variant: 'default' | 'secondary' | 'destructive' }> = {
  [Status.tersedia]: { label: 'Tersedia', variant: 'default' },
  [Status.dipinjam]: { label: 'Dipinjam', variant: 'secondary' },
  [Status.dijual]: { label: 'Terjual', variant: 'destructive' },
};

export default function VCDDetailPage() {
  const { vcdId } = useParams({ from: '/vcd/$vcdId' });
  const { data: vcd, isLoading } = useGetVCD(vcdId);

  if (isLoading) {
    return (
      <div className="container py-8 space-y-8">
        <Skeleton className="h-10 w-32" />
        <div className="grid md:grid-cols-2 gap-8">
          <Skeleton className="w-full aspect-[3/4] rounded-lg" />
          <div className="space-y-4">
            <Skeleton className="h-10 w-3/4" />
            <Skeleton className="h-6 w-1/2" />
            <Skeleton className="h-32 w-full" />
            <Skeleton className="h-64 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!vcd) {
    return (
      <div className="container py-8">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold mb-4">VCD tidak ditemukan</h2>
          <Button asChild>
            <Link to="/katalog">Kembali ke Katalog</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-8 space-y-8">
      {/* Back Button */}
      <Button variant="ghost" asChild>
        <Link to="/katalog">
          <ArrowLeft className="mr-2 h-4 w-4" />
          Kembali ke Katalog
        </Link>
      </Button>

      {/* VCD Detail */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Cover Image */}
        <div className="space-y-4">
          <img
            src={vcd.coverImage.getDirectURL()}
            alt={vcd.title}
            className="w-full aspect-[3/4] object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* Info */}
        <div className="space-y-6">
          <div>
            <div className="flex items-start justify-between gap-4 mb-2">
              <h1 className="text-3xl font-bold">{vcd.title}</h1>
              <Badge variant={statusLabels[vcd.status].variant} className="text-sm">
                {statusLabels[vcd.status].label}
              </Badge>
            </div>
            <Badge variant="outline" className="text-sm">
              {categoryLabels[vcd.category]}
            </Badge>
          </div>

          <div className="prose prose-sm max-w-none">
            <p className="text-muted-foreground">{vcd.description}</p>
          </div>

          {/* Pricing Cards */}
          <div className="grid sm:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Clock className="h-5 w-5 text-primary" />
                  Sewa
                </CardTitle>
                <CardDescription>3 hari</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">
                  Rp {Number(vcd.rentalPrice).toLocaleString('id-ID')}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <DollarSign className="h-5 w-5 text-primary" />
                  Beli
                </CardTitle>
                <CardDescription>Milik selamanya</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-2xl font-bold">
                  Rp {Number(vcd.purchasePrice).toLocaleString('id-ID')}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Demo Video */}
          <Card>
            <CardHeader>
              <CardTitle>Preview Video (10 detik)</CardTitle>
              <CardDescription>Lihat cuplikan film sebelum menyewa atau membeli</CardDescription>
            </CardHeader>
            <CardContent>
              <video
                controls
                className="w-full rounded-lg"
                poster={vcd.coverImage.getDirectURL()}
              >
                <source src={vcd.demoVideo.getDirectURL()} type="video/mp4" />
                Browser Anda tidak mendukung video tag.
              </video>
            </CardContent>
          </Card>

          {/* Action Button */}
          <Button size="lg" className="w-full" asChild disabled={vcd.status !== Status.tersedia}>
            <Link to="/kasir" search={{ vcdId: vcd.id }}>
              <ShoppingCart className="mr-2 h-5 w-5" />
              {vcd.status === Status.tersedia ? 'Proses di Kasir' : 'Tidak Tersedia'}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
