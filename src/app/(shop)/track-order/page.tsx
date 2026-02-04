'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, Search, Truck, CheckCircle2, Clock, MapPin, Loader2 } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

export default function TrackOrderPage() {
    const [orderNumber, setOrderNumber] = useState('');
    const [isSearching, setIsSearching] = useState(false);
    const [order, setOrder] = useState<null | { status: string; steps: { title: string; date: string; done: boolean }[] }>(null);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!orderNumber.trim()) {
            toast.error('Por favor, introduza o número do pedido');
            return;
        }
        setIsSearching(true);
        // Simular busca
        await new Promise(r => setTimeout(r, 1500));
        setOrder({
            status: 'Em Trânsito',
            steps: [
                { title: 'Pedido Confirmado', date: '01/02/2026 10:30', done: true },
                { title: 'Em Processamento', date: '01/02/2026 14:00', done: true },
                { title: 'Enviado', date: '02/02/2026 09:00', done: true },
                { title: 'Em Trânsito', date: '03/02/2026 08:00', done: true },
                { title: 'Entregue', date: '', done: false },
            ],
        });
        setIsSearching(false);
    };

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-28 pt-28 py-12">
            <div className="max-w-3xl mx-auto px-4">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center mx-auto mb-6">
                        <Package className="h-10 w-10 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold mb-4">Acompanhar Pedido</h1>
                    <p className="text-muted-foreground">
                        Introduza o número do seu pedido para ver o estado da entrega
                    </p>
                </motion.div>

                {/* Search Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    <Card className="border-0 shadow-xl mb-8">
                        <CardContent className="p-6">
                            <form onSubmit={handleSearch} className="flex gap-4">
                                <div className="relative flex-1">
                                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                    <Input
                                        value={orderNumber}
                                        onChange={(e) => setOrderNumber(e.target.value)}
                                        placeholder="Número do pedido (ex: CS-2026-001234)"
                                        className="pl-10 h-12"
                                    />
                                </div>
                                <Button
                                    type="submit"
                                    className="h-12 px-8 bg-violet-600 hover:bg-violet-700"
                                    disabled={isSearching}
                                >
                                    {isSearching ? (
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                    ) : (
                                        'Pesquisar'
                                    )}
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Order Status */}
                {order && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <Card className="border-0 shadow-xl">
                            <CardHeader>
                                <div className="flex items-center justify-between">
                                    <div>
                                        <CardTitle>Pedido #{orderNumber || 'CS-2026-001234'}</CardTitle>
                                        <CardDescription>Estado atual da sua encomenda</CardDescription>
                                    </div>
                                    <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                                        <Truck className="h-4 w-4 mr-1" />
                                        {order.status}
                                    </Badge>
                                </div>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {order.steps.map((step, i) => (
                                        <div key={i} className="flex gap-4">
                                            <div className="flex flex-col items-center">
                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${step.done ? 'bg-emerald-100 dark:bg-emerald-900/30' : 'bg-zinc-100 dark:bg-zinc-800'}`}>
                                                    {step.done ? (
                                                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                                                    ) : (
                                                        <Clock className="h-5 w-5 text-muted-foreground" />
                                                    )}
                                                </div>
                                                {i < order.steps.length - 1 && (
                                                    <div className={`w-0.5 h-12 ${step.done ? 'bg-emerald-500' : 'bg-zinc-200 dark:bg-zinc-700'}`} />
                                                )}
                                            </div>
                                            <div className="pt-2">
                                                <h4 className={`font-semibold ${step.done ? '' : 'text-muted-foreground'}`}>
                                                    {step.title}
                                                </h4>
                                                {step.date && (
                                                    <p className="text-sm text-muted-foreground">{step.date}</p>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                )}

                {/* Help Note */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-center text-sm text-muted-foreground mt-8"
                >
                    Não encontra o seu pedido? <a href="/contact" className="text-violet-600 hover:underline">Contacte-nos</a>
                </motion.p>
            </div>
        </div>
    );
}
