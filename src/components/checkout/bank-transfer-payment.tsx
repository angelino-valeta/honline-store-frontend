'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    Landmark,
    Copy,
    Check,
    Clock,
    AlertTriangle,
    FileText,
    Building2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { copyToClipboard, formatCurrency } from '@/lib/utils';
import { toast } from 'sonner';
import { BankDetails, ANGOLAN_BANKS } from '@/types';

interface BankTransferPaymentProps {
    reference: string;
    amount: number;
    bankDetails: BankDetails;
    expiresAt: string;
}

export function BankTransferPayment({
    reference,
    amount,
    bankDetails,
    expiresAt
}: BankTransferPaymentProps) {
    const [copied, setCopied] = useState<string | null>(null);

    const handleCopy = async (text: string, type: string) => {
        const success = await copyToClipboard(text);
        if (success) {
            setCopied(type);
            toast.success('Copiado!');
            setTimeout(() => setCopied(null), 2000);
        }
    };

    const copyAll = async () => {
        const allInfo = `
Banco: ${bankDetails.bankName}
IBAN: ${bankDetails.iban}
Titular: ${bankDetails.accountHolder}
Referência: ${reference}
Valor: ${formatCurrency(amount)}
    `.trim();

        const success = await copyToClipboard(allInfo);
        if (success) {
            toast.success('Todos os dados copiados!');
        }
    };

    const expiresDate = new Date(expiresAt);
    const hoursLeft = Math.max(0, Math.floor((expiresDate.getTime() - Date.now()) / (1000 * 60 * 60)));

    // Find bank info
    const bank = ANGOLAN_BANKS.find(b => b.code === bankDetails.bankCode);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            {/* Header */}
            <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
                    <Landmark className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h3 className="font-semibold text-lg">Transferência Bancária</h3>
                    <p className="text-sm text-muted-foreground">Confirmaremos em até 24h úteis</p>
                </div>
            </div>

            {/* Time Notice */}
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-start gap-3">
                <Clock className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <div>
                    <p className="font-medium text-sm">Prazo para pagamento</p>
                    <p className="text-sm text-muted-foreground">
                        Efectue a transferência nas próximas {hoursLeft}h. Após este período, o pedido será cancelado automaticamente.
                    </p>
                </div>
            </div>

            {/* Amount */}
            <div className="p-6 rounded-xl bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-500/20 text-center">
                <p className="text-sm text-muted-foreground mb-1">Valor a transferir</p>
                <p className="text-3xl font-bold text-emerald-500">
                    {formatCurrency(amount)}
                </p>
            </div>

            {/* Bank Details Card */}
            <div className="rounded-xl border bg-card overflow-hidden">
                <div className="p-4 bg-muted/50 border-b flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <Building2 className="w-5 h-5" />
                        <span className="font-medium">Dados Bancários</span>
                    </div>
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={copyAll}
                    >
                        <Copy className="w-4 h-4 mr-2" />
                        Copiar tudo
                    </Button>
                </div>

                <div className="p-4 space-y-4">
                    {/* Bank */}
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-muted-foreground">Banco</p>
                            <p className="font-medium">{bankDetails.bankName}</p>
                            {bank && (
                                <p className="text-xs text-muted-foreground">SWIFT: {bank.swift}</p>
                            )}
                        </div>
                        <Badge variant="secondary">{bankDetails.bankCode}</Badge>
                    </div>

                    <Separator />

                    {/* IBAN */}
                    <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">IBAN</p>
                        <div className="flex items-center gap-2">
                            <code className="flex-1 p-2 rounded bg-muted text-sm font-mono break-all">
                                {bankDetails.iban}
                            </code>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleCopy(bankDetails.iban, 'iban')}
                            >
                                {copied === 'iban' ? (
                                    <Check className="w-4 h-4 text-green-500" />
                                ) : (
                                    <Copy className="w-4 h-4" />
                                )}
                            </Button>
                        </div>
                    </div>

                    <Separator />

                    {/* Account Holder */}
                    <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Titular da Conta</p>
                        <div className="flex items-center gap-2">
                            <p className="flex-1 font-medium">{bankDetails.accountHolder}</p>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleCopy(bankDetails.accountHolder, 'holder')}
                            >
                                {copied === 'holder' ? (
                                    <Check className="w-4 h-4 text-green-500" />
                                ) : (
                                    <Copy className="w-4 h-4" />
                                )}
                            </Button>
                        </div>
                    </div>

                    <Separator />

                    {/* Reference - IMPORTANT */}
                    <div className="p-4 -mx-4 bg-primary/5 border-y border-primary/20">
                        <div className="flex items-center gap-2 mb-2">
                            <FileText className="w-4 h-4 text-primary" />
                            <p className="text-sm font-medium text-primary">Referência de Pagamento</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <code className="flex-1 p-3 rounded-lg bg-primary/10 text-lg font-mono text-center font-bold text-primary">
                                {reference}
                            </code>
                            <Button
                                variant="default"
                                size="icon"
                                onClick={() => handleCopy(reference, 'reference')}
                            >
                                {copied === 'reference' ? (
                                    <Check className="w-4 h-4" />
                                ) : (
                                    <Copy className="w-4 h-4" />
                                )}
                            </Button>
                        </div>
                        <p className="text-xs text-muted-foreground mt-2 text-center">
                            Inclua esta referência na descrição da transferência
                        </p>
                    </div>

                    {/* Amount */}
                    <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Montante Exacto</p>
                        <div className="flex items-center gap-2">
                            <p className="flex-1 text-lg font-bold">{formatCurrency(amount)}</p>
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={() => handleCopy(amount.toString(), 'amount')}
                            >
                                {copied === 'amount' ? (
                                    <Check className="w-4 h-4 text-green-500" />
                                ) : (
                                    <Copy className="w-4 h-4" />
                                )}
                            </Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Warning */}
            <div className="p-4 rounded-lg bg-amber-500/10 border border-amber-500/20 flex gap-3">
                <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
                <div className="text-sm space-y-2">
                    <p className="font-medium text-amber-500">Importante</p>
                    <ul className="text-muted-foreground space-y-1 list-disc list-inside">
                        <li>Transfira o valor <strong>exacto</strong> indicado</li>
                        <li>Inclua a <strong>referência</strong> na descrição da transferência</li>
                        <li>Guarde o comprovativo da transferência</li>
                        <li>A confirmação pode demorar até <strong>24 horas úteis</strong></li>
                    </ul>
                </div>
            </div>

            {/* Confirmation Info */}
            <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20 text-sm">
                <p className="text-blue-500 font-medium mb-1">Após efectuar a transferência</p>
                <p className="text-muted-foreground">
                    Receberá um email de confirmação assim que verificarmos o pagamento.
                    Pode acompanhar o estado do seu pedido na área "Os Meus Pedidos".
                </p>
            </div>
        </motion.div>
    );
}
