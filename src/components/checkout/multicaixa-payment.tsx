'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Smartphone,
    Copy,
    Check,
    Clock,
    AlertCircle,
    RefreshCw
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { copyToClipboard, formatCurrency } from '@/lib/utils';
import { toast } from 'sonner';

interface MulticaixaPaymentProps {
    reference: string;
    amount: number;
    ussdCode: string;
    expiresAt: string;
    onPaymentConfirmed: () => void;
    onExpired: () => void;
}

export function MulticaixaPayment({
    reference,
    amount,
    ussdCode,
    expiresAt,
    onPaymentConfirmed,
    onExpired
}: MulticaixaPaymentProps) {
    const [copied, setCopied] = useState<string | null>(null);
    const [timeLeft, setTimeLeft] = useState<number>(0);
    const [checking, setChecking] = useState(false);

    // Calculate time remaining
    useEffect(() => {
        const updateTimeLeft = () => {
            const now = new Date().getTime();
            const expires = new Date(expiresAt).getTime();
            const diff = Math.max(0, Math.floor((expires - now) / 1000));
            setTimeLeft(diff);

            if (diff === 0) {
                onExpired();
            }
        };

        updateTimeLeft();
        const interval = setInterval(updateTimeLeft, 1000);
        return () => clearInterval(interval);
    }, [expiresAt, onExpired]);

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    };

    const handleCopy = async (text: string, type: string) => {
        const success = await copyToClipboard(text);
        if (success) {
            setCopied(type);
            toast.success('Copiado!');
            setTimeout(() => setCopied(null), 2000);
        }
    };

    const checkPaymentStatus = async () => {
        setChecking(true);
        try {
            // API call to check payment status
            const response = await fetch(`/api/payments/multicaixa/status/${reference}`);
            const data = await response.json();

            if (data.data?.status === 'paid') {
                toast.success('Pagamento confirmado!');
                onPaymentConfirmed();
            } else {
                toast.info('Pagamento ainda não confirmado. Tente novamente em alguns segundos.');
            }
        } catch {
            toast.error('Erro ao verificar pagamento');
        } finally {
            setChecking(false);
        }
    };

    const progress = Math.max(0, (timeLeft / (30 * 60)) * 100);

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            {/* Header */}
            <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                    <Smartphone className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h3 className="font-semibold text-lg">Multicaixa Express</h3>
                    <p className="text-sm text-muted-foreground">Pagamento móvel instantâneo</p>
                </div>
            </div>

            {/* Timer */}
            <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-amber-500" />
                        <span className="text-sm font-medium">Tempo restante</span>
                    </div>
                    <Badge variant="outline" className="text-amber-500 border-amber-500">
                        {formatTime(timeLeft)}
                    </Badge>
                </div>
                <Progress value={progress} className="h-2" />
                <p className="text-xs text-muted-foreground mt-2">
                    Complete o pagamento antes do tempo expirar
                </p>
            </div>

            {/* Amount */}
            <div className="p-6 rounded-xl bg-gradient-to-br from-primary/10 to-primary/5 border border-primary/20 text-center">
                <p className="text-sm text-muted-foreground mb-1">Valor a pagar</p>
                <p className="text-3xl font-bold text-primary">
                    {formatCurrency(amount)}
                </p>
            </div>

            {/* Instructions */}
            <div className="space-y-4">
                <h4 className="font-medium">Como pagar:</h4>

                {/* Option 1: USSD */}
                <div className="p-4 rounded-xl border bg-card space-y-3">
                    <div className="flex items-center gap-2">
                        <Badge variant="secondary">Opção 1</Badge>
                        <span className="font-medium">Via USSD</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <div className="flex-1 p-3 rounded-lg bg-muted font-mono text-lg text-center">
                            {ussdCode}
                        </div>
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleCopy(ussdCode, 'ussd')}
                        >
                            {copied === 'ussd' ? (
                                <Check className="w-4 h-4 text-green-500" />
                            ) : (
                                <Copy className="w-4 h-4" />
                            )}
                        </Button>
                    </div>

                    <p className="text-sm text-muted-foreground">
                        Marque este código no seu telefone e siga as instruções
                    </p>
                </div>

                {/* Option 2: Reference */}
                <div className="p-4 rounded-xl border bg-card space-y-3">
                    <div className="flex items-center gap-2">
                        <Badge variant="secondary">Opção 2</Badge>
                        <span className="font-medium">Via App Multicaixa Express</span>
                    </div>

                    <ol className="list-decimal list-inside text-sm text-muted-foreground space-y-1">
                        <li>Abra o app Multicaixa Express</li>
                        <li>Seleccione "Pagamentos"</li>
                        <li>Introduza a referência abaixo</li>
                    </ol>

                    <div className="flex items-center gap-2">
                        <div className="flex-1 p-3 rounded-lg bg-muted font-mono text-center">
                            {reference}
                        </div>
                        <Button
                            variant="outline"
                            size="icon"
                            onClick={() => handleCopy(reference, 'reference')}
                        >
                            {copied === 'reference' ? (
                                <Check className="w-4 h-4 text-green-500" />
                            ) : (
                                <Copy className="w-4 h-4" />
                            )}
                        </Button>
                    </div>
                </div>
            </div>

            {/* Check Status */}
            <Button
                className="w-full"
                variant="outline"
                onClick={checkPaymentStatus}
                disabled={checking}
            >
                {checking ? (
                    <>
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        A verificar...
                    </>
                ) : (
                    <>
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Verificar pagamento
                    </>
                )}
            </Button>

            {/* Notice */}
            <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20 flex gap-3">
                <AlertCircle className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                    <p className="font-medium text-blue-500">Aguardando pagamento</p>
                    <p className="text-muted-foreground">
                        Após efectuar o pagamento, clique em "Verificar pagamento" ou aguarde a confirmação automática.
                    </p>
                </div>
            </div>
        </motion.div>
    );
}
