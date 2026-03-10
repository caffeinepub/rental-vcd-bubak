import { useState } from 'react';
import { Link } from '@tanstack/react-router';
import { useGetAllVCDs } from '@/hooks/useQueries';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Film } from 'lucide-react';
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

export default function CatalogPage() {
  const { data: vcds, isLoading } = useGetAllVCDs();
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const filteredVCDs = vcds?.filter((vcd) => {
    const matchesSearch = vcd.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         vcd.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || vcd.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container py-8 space-y-8">
      {/* Header */}
      <div className="space-y-4">
        <div className="flex items-center gap-3">
          <Film className="h-8 w-8 text-primary" />
          <div>
            <h1 className="text-3xl font-bold">Katalog VCD</h1>
            <p className="text-muted-foreground">Jelajahi koleksi lengkap kami</p>
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Cari judul atau deskripsi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={categoryFilter} onValueChange={setCategoryFilter}>
            <SelectTrigger className="w-full sm:w-[200px]">
              <SelectValue placeholder="Semua Kategori" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Kategori</SelectItem>
              {Object.entries(categoryLabels).map(([value, label]) => (
                <SelectItem key={value} value={value}>
                  {label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {filteredVCDs && (
          <p className="text-sm text-muted-foreground">
            Menampilkan {filteredVCDs.length} dari {vcds?.length} VCD
          </p>
        )}
      </div>

      {/* VCD Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <Card key={i}>
              <CardHeader className="p-0">
                <Skeleton className="w-full aspect-[3/4] rounded-t-lg" />
              </CardHeader>
              <CardContent className="p-4 space-y-2">
                <Skeleton className="h-5 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : filteredVCDs && filteredVCDs.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredVCDs.map((vcd) => (
            <Card key={vcd.id} className="overflow-hidden hover:shadow-lg transition-shadow">
              <CardHeader className="p-0">
                <img
                  src={vcd.coverImage.getDirectURL()}
                  alt={vcd.title}
                  className="w-full aspect-[3/4] object-cover"
                />
              </CardHeader>
              <CardContent className="p-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-lg line-clamp-1">{vcd.title}</CardTitle>
                  <Badge variant={statusLabels[vcd.status].variant} className="flex-shrink-0">
                    {statusLabels[vcd.status].label}
                  </Badge>
                </div>
                <Badge variant="outline">{categoryLabels[vcd.category]}</Badge>
                <p className="text-sm text-muted-foreground line-clamp-2">{vcd.description}</p>
                <div className="pt-2 space-y-1">
                  <p className="text-sm">
                    <span className="font-medium">Sewa:</span> Rp {Number(vcd.rentalPrice).toLocaleString('id-ID')}
                  </p>
                  <p className="text-sm">
                    <span className="font-medium">Beli:</span> Rp {Number(vcd.purchasePrice).toLocaleString('id-ID')}
                  </p>
                </div>
              </CardContent>
              <CardFooter className="p-4 pt-0">
                <Button asChild className="w-full">
                  <Link to="/vcd/$vcdId" params={{ vcdId: vcd.id }}>
                    Lihat Detail
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <Film className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Tidak ada VCD ditemukan</h3>
          <p className="text-muted-foreground">Coba ubah filter atau kata kunci pencarian Anda</p>
        </div>
      )}
    </div>
  );
}
