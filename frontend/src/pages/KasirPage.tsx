import { useState } from 'react';
import { useSearch } from '@tanstack/react-router';
import { useGetAllVCDs, useRentVCD, usePurchaseVCD, useReturnVCD, useGetAllTransactions } from '@/hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { ScrollArea } from '@/components/ui/scroll-area';
import { CreditCard, Wallet, ShoppingCart, Clock, Printer, CheckCircle2 } from 'lucide-react';
import { PaymentMethod, Status, Category, Status__1 } from '@/backend';
import { toast } from 'sonner';
import ReceiptView from '@/components/ReceiptView';

const categoryLabels: Record<Category, string> = {
  [Category.action]: 'Action',
  [Category.drama]: 'Drama',
  [Category.komedi]: 'Komedi',
  [Category.horor]: 'Horor',
  [Category.keluarga]: 'Keluarga',
  [Category.other]: 'Lainnya',
};

export default function KasirPage() {
  const search = useSearch({ from: '/kasir' }) as { vcdId?: string };
  const { data: vcds } = useGetAllVCDs();
  const { data: transactions } = useGetAllTransactions();
  const rentMutation = useRentVCD();
  const purchaseMutation = usePurchaseVCD();
  const returnMutation = useReturnVCD();

  const [selectedVCDId, setSelectedVCDId] = useState<string>(search.vcdId || '');
  const [transactionType, setTransactionType] = useState<'rental' | 'purchase'>('rental');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>(PaymentMethod.cash);
  const [completedTransaction, setCompletedTransaction] = useState<string | null>(null);

  const selectedVCD = vcds?.find((v) => v.id === selectedVCDId);
  const availableVCDs = vcds?.filter((v) => v.status === Status.tersedia);
  const ongoingRentals = transactions?.filter((t) => t.status === Status__1.ongoing);

  const handleTransaction = async () => {
    if (!selectedVCDId) {
      toast.error('Pilih VCD terlebih dahulu');
      return;
    }

    try {
      let transactionId: string;
      if (transactionType === 'rental') {
        transactionId = await rentMutation.mutateAsync({
          vcdId: selectedVCDId,
          paymentMethod,
        });
        toast.success('VCD berhasil disewa!');
      } else {
        transactionId = await purchaseMutation.mutateAsync({
          vcdId: selectedVCDId,
          paymentMethod,
        });
        toast.success('VCD berhasil dibeli!');
      }
      setCompletedTransaction(transactionId);
      setSelectedVCDId('');
    } catch (error) {
      toast.error('Transaksi gagal: ' + (error as Error).message);
    }
  };

  const handleReturn = async (transactionId: string) => {
    try {
      await returnMutation.mutateAsync(transactionId);
      toast.success('VCD berhasil dikembalikan!');
    } catch (error) {
      toast.error('Pengembalian gagal: ' + (error as Error).message);
    }
  };

  const isProcessing = rentMutation.isPending || purchaseMutation.isPending || returnMutation.isPending;

  if (completedTransaction) {
    const transaction = transactions?.find((t) => t.id === completedTransaction);
    if (transaction) {
      return (
        <div className="container py-8">
          <ReceiptView
            transaction={transaction}
            vcd={vcds?.find((v) => v.id === transaction.vcdId)}
            onClose={() => setCompletedTransaction(null)}
          />
        </div>
      );
    }
  }

  return (
    <div className="container py-8">
      <div className="max-w-6xl mx-auto space-y-6">
        {/* Header */}
        <div className="flex items-center gap-3">
          <img src="/assets/generated/pos-terminal.dim_400x300.jpg" alt="POS" className="h-16 w-20 object-cover rounded-lg" />
          <div>
            <h1 className="text-3xl font-bold">Kasir</h1>
            <p className="text-muted-foreground">Sistem Point of Sale Rental VCD Bubak</p>
          </div>
        </div>

        <Tabs defaultValue="transaction" className="space-y-6">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="transaction">Transaksi Baru</TabsTrigger>
            <TabsTrigger value="return">Pengembalian</TabsTrigger>
          </TabsList>

          {/* New Transaction Tab */}
          <TabsContent value="transaction" className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Left: Selection */}
              <Card>
                <CardHeader>
                  <CardTitle>Pilih VCD</CardTitle>
                  <CardDescription>Pilih VCD yang tersedia untuk disewa atau dibeli</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>VCD</Label>
                    <Select value={selectedVCDId} onValueChange={setSelectedVCDId}>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih VCD..." />
                      </SelectTrigger>
                      <SelectContent>
                        <ScrollArea className="h-[300px]">
                          {availableVCDs?.map((vcd) => (
                            <SelectItem key={vcd.id} value={vcd.id}>
                              {vcd.title} - {categoryLabels[vcd.category]}
                            </SelectItem>
                          ))}
                        </ScrollArea>
                      </SelectContent>
                    </Select>
                  </div>

                  {selectedVCD && (
                    <Card className="border-2">
                      <CardContent className="p-4">
                        <div className="flex gap-4">
                          <img
                            src={selectedVCD.coverImage.getDirectURL()}
                            alt={selectedVCD.title}
                            className="w-20 h-28 object-cover rounded"
                          />
                          <div className="flex-1 space-y-2">
                            <h3 className="font-semibold">{selectedVCD.title}</h3>
                            <Badge variant="outline">{categoryLabels[selectedVCD.category]}</Badge>
                            <div className="text-sm space-y-1">
                              <p>
                                <span className="font-medium">Sewa:</span> Rp{' '}
                                {Number(selectedVCD.rentalPrice).toLocaleString('id-ID')}
                              </p>
                              <p>
                                <span className="font-medium">Beli:</span> Rp{' '}
                                {Number(selectedVCD.purchasePrice).toLocaleString('id-ID')}
                              </p>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <Separator />

                  <div className="space-y-2">
                    <Label>Jenis Transaksi</Label>
                    <RadioGroup value={transactionType} onValueChange={(v) => setTransactionType(v as 'rental' | 'purchase')}>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="rental" id="rental" />
                        <Label htmlFor="rental" className="cursor-pointer">
                          Sewa (3 hari)
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="purchase" id="purchase" />
                        <Label htmlFor="purchase" className="cursor-pointer">
                          Beli
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>
                </CardContent>
              </Card>

              {/* Right: Payment */}
              <Card>
                <CardHeader>
                  <CardTitle>Pembayaran</CardTitle>
                  <CardDescription>Pilih metode pembayaran dan selesaikan transaksi</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-2">
                    <Label>Metode Pembayaran</Label>
                    <RadioGroup value={paymentMethod} onValueChange={(v) => setPaymentMethod(v as PaymentMethod)}>
                      <Card className="cursor-pointer hover:bg-accent">
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value={PaymentMethod.cash} id="cash" />
                            <Label htmlFor="cash" className="flex items-center gap-2 cursor-pointer flex-1">
                              <CreditCard className="h-5 w-5" />
                              <div>
                                <p className="font-medium">Tunai (Cash)</p>
                                <p className="text-sm text-muted-foreground">Pembayaran dengan uang tunai</p>
                              </div>
                            </Label>
                          </div>
                        </CardContent>
                      </Card>

                      <Card className="cursor-pointer hover:bg-accent">
                        <CardContent className="p-4">
                          <div className="flex items-center space-x-2">
                            <RadioGroupItem value={PaymentMethod.ewallet} id="ewallet" />
                            <Label htmlFor="ewallet" className="flex items-center gap-2 cursor-pointer flex-1">
                              <Wallet className="h-5 w-5" />
                              <div>
                                <p className="font-medium">E-wallet</p>
                                <p className="text-sm text-muted-foreground">Pembayaran digital</p>
                              </div>
                            </Label>
                          </div>
                        </CardContent>
                      </Card>
                    </RadioGroup>
                  </div>

                  <Separator />

                  {/* Summary */}
                  {selectedVCD && (
                    <div className="space-y-3">
                      <h3 className="font-semibold">Ringkasan</h3>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">VCD:</span>
                          <span className="font-medium">{selectedVCD.title}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Jenis:</span>
                          <span className="font-medium">{transactionType === 'rental' ? 'Sewa (3 hari)' : 'Beli'}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Pembayaran:</span>
                          <span className="font-medium">
                            {paymentMethod === PaymentMethod.cash ? 'Tunai' : 'E-wallet'}
                          </span>
                        </div>
                        <Separator />
                        <div className="flex justify-between text-lg font-bold">
                          <span>Total:</span>
                          <span className="text-primary">
                            Rp{' '}
                            {Number(
                              transactionType === 'rental' ? selectedVCD.rentalPrice : selectedVCD.purchasePrice
                            ).toLocaleString('id-ID')}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  <Button
                    size="lg"
                    className="w-full"
                    onClick={handleTransaction}
                    disabled={!selectedVCDId || isProcessing}
                  >
                    {isProcessing ? (
                      'Memproses...'
                    ) : (
                      <>
                        <CheckCircle2 className="mr-2 h-5 w-5" />
                        Proses Transaksi
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          {/* Return Tab */}
          <TabsContent value="return" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Pengembalian VCD</CardTitle>
                <CardDescription>Daftar VCD yang sedang dipinjam dan perlu dikembalikan</CardDescription>
              </CardHeader>
              <CardContent>
                {ongoingRentals && ongoingRentals.length > 0 ? (
                  <div className="space-y-4">
                    {ongoingRentals.map((transaction) => {
                      const vcd = vcds?.find((v) => v.id === transaction.vcdId);
                      if (!vcd) return null;

                      const dueDate = transaction.dueDate ? new Date(Number(transaction.dueDate) / 1000000) : null;
                      const isOverdue = dueDate && dueDate < new Date();

                      return (
                        <Card key={transaction.id} className={isOverdue ? 'border-destructive' : ''}>
                          <CardContent className="p-4">
                            <div className="flex items-center gap-4">
                              <img
                                src={vcd.coverImage.getDirectURL()}
                                alt={vcd.title}
                                className="w-16 h-24 object-cover rounded"
                              />
                              <div className="flex-1 space-y-2">
                                <div>
                                  <h3 className="font-semibold">{vcd.title}</h3>
                                  <p className="text-sm text-muted-foreground">ID: {transaction.id}</p>
                                </div>
                                {dueDate && (
                                  <div className="flex items-center gap-2 text-sm">
                                    <Clock className="h-4 w-4" />
                                    <span className={isOverdue ? 'text-destructive font-medium' : ''}>
                                      Jatuh tempo: {dueDate.toLocaleDateString('id-ID')}
                                      {isOverdue && ' (Terlambat)'}
                                    </span>
                                  </div>
                                )}
                                <p className="text-sm">
                                  <span className="font-medium">Harga Sewa:</span> Rp{' '}
                                  {Number(transaction.price).toLocaleString('id-ID')}
                                </p>
                              </div>
                              <Button
                                onClick={() => handleReturn(transaction.id)}
                                disabled={isProcessing}
                                variant={isOverdue ? 'destructive' : 'default'}
                              >
                                {isProcessing ? 'Memproses...' : 'Kembalikan'}
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <Clock className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                    <h3 className="text-lg font-semibold mb-2">Tidak ada VCD yang dipinjam</h3>
                    <p className="text-muted-foreground">Semua VCD sudah dikembalikan</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
