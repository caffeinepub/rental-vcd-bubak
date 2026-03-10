import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Printer, X } from 'lucide-react';
import { Transaction, VCD, PaymentMethod, Type } from '@/backend';

interface ReceiptViewProps {
  transaction: Transaction;
  vcd?: VCD;
  onClose: () => void;
}

export default function ReceiptView({ transaction, vcd, onClose }: ReceiptViewProps) {
  const handlePrint = () => {
    window.print();
  };

  const transactionDate = new Date();
  const dueDate = transaction.dueDate ? new Date(Number(transaction.dueDate) / 1000000) : null;

  return (
    <div className="max-w-2xl mx-auto space-y-4">
      <div className="flex justify-between items-center no-print">
        <h2 className="text-2xl font-bold">Struk Transaksi</h2>
        <div className="flex gap-2">
          <Button onClick={handlePrint} variant="outline">
            <Printer className="mr-2 h-4 w-4" />
            Cetak
          </Button>
          <Button onClick={onClose} variant="ghost" size="icon">
            <X className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <Card className="print-receipt">
        <CardHeader className="text-center space-y-2 pb-4">
          <img src="/assets/generated/bubak-logo-transparent.dim_200x100.png" alt="Bubak Logo" className="h-12 mx-auto" />
          <h1 className="text-2xl font-bold">Rental VCD Bubak</h1>
          <p className="text-sm text-muted-foreground">Nostalgia dalam Kepingan</p>
          <Separator />
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Transaction Info */}
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">No. Transaksi:</span>
              <span className="font-mono font-medium">{transaction.id}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Tanggal:</span>
              <span className="font-medium">{transactionDate.toLocaleString('id-ID')}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Kasir:</span>
              <span className="font-medium">Sistem POS</span>
            </div>
          </div>

          <Separator />

          {/* VCD Info */}
          {vcd && (
            <div className="space-y-3">
              <h3 className="font-semibold">Detail VCD</h3>
              <div className="flex gap-4">
                <img
                  src={vcd.coverImage.getDirectURL()}
                  alt={vcd.title}
                  className="w-20 h-28 object-cover rounded"
                />
                <div className="flex-1 space-y-1 text-sm">
                  <p className="font-semibold text-base">{vcd.title}</p>
                  <p className="text-muted-foreground">{vcd.description}</p>
                </div>
              </div>
            </div>
          )}

          <Separator />

          {/* Transaction Details */}
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Jenis Transaksi:</span>
              <span className="font-medium">
                {transaction.transactionType === Type.rental ? 'Sewa VCD' : 'Beli VCD'}
              </span>
            </div>
            {dueDate && (
              <div className="flex justify-between">
                <span className="text-muted-foreground">Jatuh Tempo:</span>
                <span className="font-medium">{dueDate.toLocaleDateString('id-ID')}</span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-muted-foreground">Metode Pembayaran:</span>
              <span className="font-medium">
                {transaction.paymentMethod === PaymentMethod.cash ? 'Tunai (Cash)' : 'E-wallet'}
              </span>
            </div>
          </div>

          <Separator />

          {/* Total */}
          <div className="space-y-2">
            <div className="flex justify-between text-lg font-bold">
              <span>Total Pembayaran:</span>
              <span className="text-primary">Rp {Number(transaction.price).toLocaleString('id-ID')}</span>
            </div>
          </div>

          <Separator />

          {/* Footer */}
          <div className="text-center space-y-2 text-sm text-muted-foreground">
            <p>Terima kasih atas kunjungan Anda!</p>
            {transaction.transactionType === Type.rental && (
              <p className="font-medium">Harap kembalikan VCD sebelum tanggal jatuh tempo.</p>
            )}
            <p className="text-xs mt-4">Struk ini adalah bukti transaksi yang sah</p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
