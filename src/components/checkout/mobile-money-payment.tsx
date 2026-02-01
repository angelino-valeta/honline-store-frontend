'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    Phone,
    Copy,
    Check,
    Clock,
    AlertCircle,
    RefreshCw,
    MessageSquare
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {
    copyToClipboard,
    formatCurrency,
    formatAngolanPhone,
    getMobileProvider,
    validateAngolanPhone
} from '@/lib/utils';
import { toast } from 'sonner';
import { cn } from '@/lib/utils';

interface MobileMoneyPaymentProps {
    reference: string;
    amount: number;
    provider: 'Unitel' | 'Africell';
    instructions: string[];
    expiresAt: string;
    phone?: string;
    onPhoneChange?: (phone: string) => void;
    onPaymentConfirmed: () => void;
    onExpired: () => void;
}

export function MobileMoneyPayment({
    reference,
    amount,
    provider,
    instructions,
    expiresAt,
    phone = '',
    onPhoneChange,
    onPaymentConfirmed,
    onExpired
}: MobileMoneyPaymentProps) {
    const [copied, setCopied] = useState<string | null>(null);
    const [timeLeft, setTimeLeft] = useState<number>(0);
    const [checking, setChecking] = useState(false);
    const [phoneInput, setPhoneInput] = useState(phone);
    const [phoneError, setPhoneError] = useState<string | null>(null);

    // Validate phone number
    useEffect(() => {
        if (phoneInput.length > 5) {
            if (!validateAngolanPhone(phoneInput)) {
                setPhoneError('Número inválido. Use o formato: 9XX XXX XXX');
            } else {
                const detectedProvider = getMobileProvider(phoneInput);
                if (detectedProvider !== provider) {
                    setPhoneError(`Este número é ${detectedProvider || 'desconhecido'}. Seleccione ${provider} Money.`);
                } else {
                    setPhoneError(null);
                }
            }
        } else {
            setPhoneError(null);
        }
    }, [phoneInput, provider]);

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

    const handlePhoneChange = (value: string) => {
        // Remove non-numeric characters except +
        const cleaned = value.replace(/[^\d+]/g, '');
        setPhoneInput(cleaned);
        onPhoneChange?.(cleaned);
    };

    const checkPaymentStatus = async () => {
        setChecking(true);
        try {
            const response = await fetch(`/api/payments/mobile-money/status/${reference}?provider=${provider.toLowerCase()}`);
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

    const progress = Math.max(0, (timeLeft / (60 * 60)) * 100); // 1 hour timeout

    const providerColors = {
        Unitel: 'from-orange-500 to-orange-600',
        Africell: 'from-purple-500 to-purple-600'
    };

    const providerUssd = {
        Unitel: '*222#',
        Africell: '*144#'
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
        >
            {/* Header */}
            <div className="flex items-center gap-3">
                <div className={cn(
                    'w-12 h-12 rounded-xl bg-gradient-to-br flex items-center justify-center',
                    providerColors[provider]
                )}>
                    <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                    <h3 className="font-semibold text-lg">{provider} Money</h3>
                    <p className="text-sm text-muted-foreground">Pagamento via saldo móvel</p>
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
            </div>

            {/* Amount */}
            <div className={cn(
                'p-6 rounded-xl bg-gradient-to-br border text-center',
                provider === 'Unitel'
                    ? 'from-orange-500/10 to-orange-500/5 border-orange-500/20'
                    : 'from-purple-500/10 to-purple-500/5 border-purple-500/20'
            )}>
                <p className="text-sm text-muted-foreground mb-1">Valor a pagar</p>
                <p className={cn(
                    'text-3xl font-bold',
                    provider === 'Unitel' ? 'text-orange-500' : 'text-purple-500'
                )}>
                    {formatCurrency(amount)}
                </p>
            </div>

            {/* Phone Input */}
            {onPhoneChange && (
                <div className="space-y-2">
                    <Label htmlFor="phone">Número de telefone {provider}</Label>
                    <div className="relative">
                        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                            +244
                        </span>
                        <Input
                            id="phone"
                            type="tel"
                            placeholder="9XX XXX XXX"
                            value={phoneInput.replace('+244', '')}
                            onChange={(e) => handlePhoneChange(e.target.value)}
                            className={cn(
                                'pl-14',
                                phoneError && 'border-red-500 focus-visible:ring-red-500'
                            )}
                        />
                    </div>
                    {phoneError && (
                        <p className="text-sm text-red-500">{phoneError}</p>
                    )}
                    {phoneInput && !phoneError && validateAngolanPhone(phoneInput) && (
                        <p className="text-sm text-green-500">
                            ✓ Número válido: {formatAngolanPhone(phoneInput)}
                        </p>
                    )}
                </div>
            )}

            {/* Reference */}
            <div className="p-4 rounded-xl border bg-card space-y-3">
                <div className="flex items-center gap-2">
                    <Badge variant="secondary">Referência</Badge>
                </div>

                <div className="flex items-center gap-2">
                    <div className="flex-1 p-3 rounded-lg bg-muted font-mono text-center text-lg">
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

            {/* Instructions */}
            <div className="p-4 rounded-xl border bg-card space-y-3">
                <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4" />
                    <span className="font-medium">Instruções de pagamento</span>
                </div>

                <div className="flex items-center gap-2 mb-3">
                    <span className="text-sm text-muted-foreground">Marque:</span>
                    <div className="flex items-center gap-2">
                        <code className="px-2 py-1 rounded bg-muted font-mono">
                            {providerUssd[provider]}
                        </code>
                        <Button
                            variant="ghost"
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => handleCopy(providerUssd[provider], 'ussd')}
                        >
                            {copied === 'ussd' ? (
                                <Check className="w-3 h-3 text-green-500" />
                            ) : (
                                <Copy className="w-3 h-3" />
                            )}
                        </Button>
                    </div>
                </div>

                <ol className="list-decimal list-inside text-sm text-muted-foreground space-y-2">
                    {instructions.map((instruction, index) => (
                        <li key={index}>{instruction}</li>
                    ))}
                </ol>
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
            <div className={cn(
                'p-4 rounded-lg border flex gap-3',
                provider === 'Unitel'
                    ? 'bg-orange-500/10 border-orange-500/20'
                    : 'bg-purple-500/10 border-purple-500/20'
            )}>
                <AlertCircle className={cn(
                    'w-5 h-5 flex-shrink-0 mt-0.5',
                    provider === 'Unitel' ? 'text-orange-500' : 'text-purple-500'
                )} />
                <div className="text-sm">
                    <p className={cn(
                        'font-medium',
                        provider === 'Unitel' ? 'text-orange-500' : 'text-purple-500'
                    )}>
                        Aguardando pagamento
                    </p>
                    <p className="text-muted-foreground">
                        Receberá uma SMS de confirmação após o pagamento ser processado.
                    </p>
                </div>
            </div>
        </motion.div>
    );
}
