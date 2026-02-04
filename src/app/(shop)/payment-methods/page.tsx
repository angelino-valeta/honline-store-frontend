'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { CreditCard, Smartphone, Building2, Banknote, Shield, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const paymentMethods = [
    {
        icon: CreditCard,
        name: 'Cartão de Crédito/Débito',
        description: 'Visa, Mastercard, Multicaixa Express',
        details: 'Parcelamento em até 12x sem juros',
        available: true,
    },
    {
        icon: Smartphone,
        name: 'Multicaixa Express',
        description: 'Pagamento instantâneo via app',
        details: 'Confirme com o seu telemóvel',
        available: true,
    },
    {
        icon: Building2,
        name: 'Transferência Bancária',
        description: 'BAI, BFA, BIC, Atlantico',
        details: 'Envie o comprovativo após transferir',
        available: true,
    },
    {
        icon: Banknote,
        name: 'Pagamento na Entrega',
        description: 'Pague quando receber',
        details: 'Disponível apenas em Luanda',
        available: true,
    },
];

export default function PaymentMethodsPage() {
    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-28 pt-28 py-12">
            <div className="max-w-4xl mx-auto px-4">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center mx-auto mb-6">
                        <CreditCard className="h-10 w-10 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold mb-4">Formas de Pagamento</h1>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Oferecemos diversas opções de pagamento para sua conveniência. Todas as transações são seguras e criptografadas.
                    </p>
                </motion.div>

                {/* Payment Methods */}
                <div className="grid gap-6 md:grid-cols-2 mb-12">
                    {paymentMethods.map((method, i) => (
                        <motion.div
                            key={method.name}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <Card className="border-0 shadow-lg h-full hover:shadow-xl transition-shadow">
                                <CardContent className="p-6">
                                    <div className="flex items-start gap-4">
                                        <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-100 to-purple-100 dark:from-violet-900/30 dark:to-purple-900/30 flex items-center justify-center shrink-0">
                                            <method.icon className="h-7 w-7 text-violet-600" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between mb-1">
                                                <h3 className="font-semibold">{method.name}</h3>
                                                {method.available && (
                                                    <Badge className="bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400">
                                                        Disponível
                                                    </Badge>
                                                )}
                                            </div>
                                            <p className="text-sm text-muted-foreground mb-2">{method.description}</p>
                                            <p className="text-xs text-violet-600 flex items-center gap-1">
                                                <CheckCircle2 className="h-3 w-3" />
                                                {method.details}
                                            </p>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Security Note */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                >
                    <Card className="border-0 shadow-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white">
                        <CardContent className="p-6 flex items-center gap-4">
                            <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                                <Shield className="h-7 w-7" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg mb-1">Segurança Garantida</h3>
                                <p className="text-violet-200 text-sm">
                                    Todas as suas transações são protegidas com criptografia SSL de 256 bits. Os seus dados estão seguros connosco.
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
}
