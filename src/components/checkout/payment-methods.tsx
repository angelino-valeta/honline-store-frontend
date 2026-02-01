'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Smartphone,
    Phone,
    Landmark,
    CreditCard,
    Check,
    ChevronRight,
    Info
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { PaymentMethod, PAYMENT_METHODS, Currency } from '@/types';

interface PaymentMethodSelectorProps {
    selectedMethod: PaymentMethod | null;
    onSelect: (method: PaymentMethod) => void;
    currency?: Currency;
    disabled?: boolean;
}

const getIcon = (iconName: string) => {
    switch (iconName) {
        case 'smartphone': return Smartphone;
        case 'phone': return Phone;
        case 'landmark': return Landmark;
        case 'credit-card': return CreditCard;
        default: return CreditCard;
    }
};

export function PaymentMethodSelector({
    selectedMethod,
    onSelect,
    currency = 'AOA',
    disabled = false
}: PaymentMethodSelectorProps) {
    const [expandedInfo, setExpandedInfo] = useState<string | null>(null);

    // Filter methods based on currency
    const availableMethods = PAYMENT_METHODS.filter(
        method => method.available && method.currencies.includes(currency)
    );

    // Group methods by type
    const localMethods = availableMethods.filter(m =>
        ['multicaixa', 'unitel_money', 'africell_money', 'bank_transfer'].includes(m.id)
    );
    const internationalMethods = availableMethods.filter(m =>
        m.id === 'stripe'
    );

    return (
        <div className="space-y-6">
            {/* Angolan Payment Methods */}
            {localMethods.length > 0 && (
                <div className="space-y-3">
                    <div className="flex items-center gap-2">
                        <h3 className="font-semibold text-foreground">Pagamentos Angolanos</h3>
                        <Badge variant="secondary" className="text-xs">
                            Recomendado
                        </Badge>
                    </div>

                    <RadioGroup
                        value={selectedMethod || ''}
                        onValueChange={(value) => onSelect(value as PaymentMethod)}
                        disabled={disabled}
                    >
                        <div className="grid gap-3">
                            {localMethods.map((method) => {
                                const Icon = getIcon(method.icon);
                                const isSelected = selectedMethod === method.id;

                                return (
                                    <motion.div
                                        key={method.id}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <Label
                                            htmlFor={method.id}
                                            className={cn(
                                                'flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all',
                                                'hover:border-primary/50 hover:bg-primary/5',
                                                isSelected
                                                    ? 'border-primary bg-primary/10'
                                                    : 'border-border bg-card',
                                                disabled && 'opacity-50 cursor-not-allowed'
                                            )}
                                        >
                                            <RadioGroupItem value={method.id} id={method.id} className="sr-only" />

                                            <div className={cn(
                                                'flex items-center justify-center w-12 h-12 rounded-xl',
                                                isSelected
                                                    ? 'bg-primary text-primary-foreground'
                                                    : 'bg-muted text-muted-foreground'
                                            )}>
                                                <Icon className="w-6 h-6" />
                                            </div>

                                            <div className="flex-1">
                                                <div className="flex items-center gap-2">
                                                    <span className="font-medium">{method.name}</span>
                                                    {method.id === 'multicaixa' && (
                                                        <Badge className="bg-green-500/10 text-green-500 text-xs">
                                                            Popular
                                                        </Badge>
                                                    )}
                                                </div>
                                                <p className="text-sm text-muted-foreground">{method.description}</p>
                                            </div>

                                            <div className="flex items-center gap-2">
                                                {isSelected && (
                                                    <motion.div
                                                        initial={{ scale: 0 }}
                                                        animate={{ scale: 1 }}
                                                        className="w-6 h-6 rounded-full bg-primary flex items-center justify-center"
                                                    >
                                                        <Check className="w-4 h-4 text-primary-foreground" />
                                                    </motion.div>
                                                )}
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    className="h-8 w-8"
                                                    onClick={(e) => {
                                                        e.preventDefault();
                                                        setExpandedInfo(expandedInfo === method.id ? null : method.id);
                                                    }}
                                                >
                                                    <Info className="w-4 h-4" />
                                                </Button>
                                            </div>
                                        </Label>

                                        <AnimatePresence>
                                            {expandedInfo === method.id && (
                                                <motion.div
                                                    initial={{ opacity: 0, height: 0 }}
                                                    animate={{ opacity: 1, height: 'auto' }}
                                                    exit={{ opacity: 0, height: 0 }}
                                                    className="overflow-hidden"
                                                >
                                                    <div className="mt-2 p-4 rounded-lg bg-muted/50 text-sm space-y-2">
                                                        {method.id === 'multicaixa' && (
                                                            <>
                                                                <p>O Multicaixa Express é o método de pagamento móvel mais popular em Angola.</p>
                                                                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                                                                    <li>Pagamento instantâneo via app ou USSD</li>
                                                                    <li>Disponível 24 horas</li>
                                                                    <li>Sem taxas adicionais</li>
                                                                </ul>
                                                            </>
                                                        )}
                                                        {method.id === 'unitel_money' && (
                                                            <>
                                                                <p>Pague directamente com o seu saldo Unitel Money.</p>
                                                                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                                                                    <li>Para números Unitel (92x, 93x, 94x)</li>
                                                                    <li>Marque *222# para aceder</li>
                                                                    <li>Confirmação por SMS</li>
                                                                </ul>
                                                            </>
                                                        )}
                                                        {method.id === 'africell_money' && (
                                                            <>
                                                                <p>Pague directamente com o seu saldo Africell Money.</p>
                                                                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                                                                    <li>Para números Africell (95x, 96x)</li>
                                                                    <li>Marque *144# para aceder</li>
                                                                    <li>Confirmação por SMS</li>
                                                                </ul>
                                                            </>
                                                        )}
                                                        {method.id === 'bank_transfer' && (
                                                            <>
                                                                <p>Transfira directamente para a nossa conta bancária.</p>
                                                                <ul className="list-disc list-inside text-muted-foreground space-y-1">
                                                                    <li>Suporta todos os bancos angolanos</li>
                                                                    <li>Confirmação em até 24h úteis</li>
                                                                    <li>Use a referência fornecida</li>
                                                                </ul>
                                                            </>
                                                        )}
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </RadioGroup>
                </div>
            )}

            {/* International Payment Methods */}
            {internationalMethods.length > 0 && (
                <div className="space-y-3">
                    <h3 className="font-semibold text-foreground flex items-center gap-2">
                        Pagamentos Internacionais
                        <Badge variant="outline" className="text-xs">
                            USD/EUR
                        </Badge>
                    </h3>

                    <RadioGroup
                        value={selectedMethod || ''}
                        onValueChange={(value) => onSelect(value as PaymentMethod)}
                        disabled={disabled}
                    >
                        <div className="grid gap-3">
                            {internationalMethods.map((method) => {
                                const Icon = getIcon(method.icon);
                                const isSelected = selectedMethod === method.id;

                                return (
                                    <Label
                                        key={method.id}
                                        htmlFor={method.id}
                                        className={cn(
                                            'flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all',
                                            'hover:border-primary/50 hover:bg-primary/5',
                                            isSelected
                                                ? 'border-primary bg-primary/10'
                                                : 'border-border bg-card',
                                            disabled && 'opacity-50 cursor-not-allowed'
                                        )}
                                    >
                                        <RadioGroupItem value={method.id} id={method.id} className="sr-only" />

                                        <div className={cn(
                                            'flex items-center justify-center w-12 h-12 rounded-xl',
                                            isSelected
                                                ? 'bg-primary text-primary-foreground'
                                                : 'bg-muted text-muted-foreground'
                                        )}>
                                            <Icon className="w-6 h-6" />
                                        </div>

                                        <div className="flex-1">
                                            <span className="font-medium">{method.name}</span>
                                            <p className="text-sm text-muted-foreground">{method.description}</p>
                                        </div>

                                        <div className="flex items-center gap-2">
                                            {isSelected && (
                                                <motion.div
                                                    initial={{ scale: 0 }}
                                                    animate={{ scale: 1 }}
                                                    className="w-6 h-6 rounded-full bg-primary flex items-center justify-center"
                                                >
                                                    <Check className="w-4 h-4 text-primary-foreground" />
                                                </motion.div>
                                            )}
                                            <ChevronRight className="w-5 h-5 text-muted-foreground" />
                                        </div>
                                    </Label>
                                );
                            })}
                        </div>
                    </RadioGroup>

                    <p className="text-xs text-muted-foreground flex items-center gap-1">
                        <Info className="w-3 h-3" />
                        Os pagamentos internacionais são processados em USD ou EUR via Stripe.
                    </p>
                </div>
            )}
        </div>
    );
}
