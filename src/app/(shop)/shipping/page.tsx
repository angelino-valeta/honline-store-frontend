'use client';

import { motion } from 'framer-motion';
import { Truck, Clock, MapPin, AlertCircle, Package, CheckCircle2 } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const deliveryZones = [
    { zone: 'Luanda', time: '1-3 dias úteis', price: 'Grátis acima de 50.000 Kz' },
    { zone: 'Benguela, Huambo, Lubango', time: '3-5 dias úteis', price: '3.500 Kz' },
    { zone: 'Outras Províncias', time: '5-10 dias úteis', price: '5.000 Kz' },
];

export default function ShippingPage() {
    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-28 pt-28 py-12">
            <div className="max-w-4xl mx-auto px-4">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-green-500 to-emerald-600 flex items-center justify-center mx-auto mb-6">
                        <Truck className="h-10 w-10 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold mb-4">Frete e Entrega</h1>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Entregas em toda Angola. Confira os prazos e custos de envio para a sua região.
                    </p>
                </motion.div>

                {/* Delivery Zones */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-8"
                >
                    <Card className="border-0 shadow-xl">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <MapPin className="h-5 w-5 text-violet-600" />
                                Zonas de Entrega
                            </CardTitle>
                            <CardDescription>Prazos e custos por região</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {deliveryZones.map((zone, i) => (
                                    <div
                                        key={zone.zone}
                                        className="flex items-center justify-between p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800"
                                    >
                                        <div className="flex items-center gap-4">
                                            <div className="w-10 h-10 rounded-full bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center">
                                                <Package className="h-5 w-5 text-violet-600" />
                                            </div>
                                            <div>
                                                <h4 className="font-semibold">{zone.zone}</h4>
                                                <p className="text-sm text-muted-foreground flex items-center gap-1">
                                                    <Clock className="h-3 w-3" /> {zone.time}
                                                </p>
                                            </div>
                                        </div>
                                        <Badge variant={i === 0 ? 'default' : 'secondary'} className={i === 0 ? 'bg-green-500' : ''}>
                                            {zone.price}
                                        </Badge>
                                    </div>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Important Info */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="grid gap-6 md:grid-cols-2"
                >
                    <Card className="border-0 shadow-lg">
                        <CardContent className="p-6">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0">
                                    <CheckCircle2 className="h-5 w-5 text-blue-600" />
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-2">Frete Grátis</h3>
                                    <p className="text-sm text-muted-foreground">
                                        Compras acima de 50.000 Kz têm frete grátis para Luanda. Promoções especiais podem incluir frete grátis para outras regiões.
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-lg">
                        <CardContent className="p-6">
                            <div className="flex items-start gap-4">
                                <div className="w-10 h-10 rounded-full bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center shrink-0">
                                    <AlertCircle className="h-5 w-5 text-orange-600" />
                                </div>
                                <div>
                                    <h3 className="font-semibold mb-2">Importante</h3>
                                    <p className="text-sm text-muted-foreground">
                                        Os prazos são contados a partir da confirmação do pagamento. Podem haver atrasos em períodos de alta demanda.
                                    </p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
}
