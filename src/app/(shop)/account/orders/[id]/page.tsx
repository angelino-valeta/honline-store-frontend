'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
    ArrowLeft,
    Package,
    Truck,
    CheckCircle,
    Clock,
    MapPin,
    CreditCard,
    Phone,
    Download,
    MessageCircle,
    Copy,
    XCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { formatCurrency } from '@/lib/utils';
import { toast } from 'sonner';

// Mock order data
const mockOrder = {
    id: 'ORD-2026-001234',
    date: '28 Jan 2026',
    status: 'shipped',
    statusLabel: 'Em Trânsito',
    estimatedDelivery: '31 Jan 2026',
    trackingCode: 'SEDEX123456789AO',
    items: [
        {
            id: '1',
            name: 'Nike Air Zoom Pegasus 41',
            variant: 'Preto / 42',
            price: 45000,
            quantity: 1,
            image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=200',
        },
        {
            id: '2',
            name: 'Nike Dri-FIT Training Shirt',
            variant: 'Azul / M',
            price: 15000,
            quantity: 2,
            image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=200',
        },
    ],
    subtotal: 75000,
    shipping: 2500,
    discount: 7500,
    total: 70000,
    shippingAddress: {
        name: 'João Sebastião',
        street: 'Rua da Missão, 45',
        neighborhood: 'Maianga',
        city: 'Luanda',
        province: 'Luanda',
        phone: '+244 923 456 789',
    },
    paymentMethod: 'Multicaixa Express',
    timeline: [
        { status: 'Pedido Confirmado', date: '28 Jan 2026, 10:30', completed: true },
        { status: 'Pagamento Aprovado', date: '28 Jan 2026, 10:45', completed: true },
        { status: 'Em Preparação', date: '28 Jan 2026, 14:00', completed: true },
        { status: 'Enviado', date: '29 Jan 2026, 09:15', completed: true },
        { status: 'Em Trânsito', date: '29 Jan 2026, 16:30', completed: true },
        { status: 'Entregue', date: '', completed: false },
    ],
};

const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-700',
    processing: 'bg-blue-100 text-blue-700',
    shipped: 'bg-purple-100 text-purple-700',
    delivered: 'bg-green-100 text-green-700',
    cancelled: 'bg-red-100 text-red-700',
};

export default function OrderDetailPage() {
    const params = useParams();
    const orderId = params.id as string;

    // In a real app, fetch order data based on orderId
    const order = mockOrder;

    const copyTrackingCode = () => {
        navigator.clipboard.writeText(order.trackingCode);
        toast.success('Código de rastreio copiado!');
    };

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-28 py-28 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <Link href="/account/orders" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-4">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Voltar aos Pedidos
                    </Link>

                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div>
                            <h1 className="text-2xl font-bold flex items-center gap-3">
                                Pedido {order.id}
                            </h1>
                            <p className="text-muted-foreground">Realizado em {order.date}</p>
                        </div>
                        <div className="flex gap-3">
                            <Button variant="outline" size="sm">
                                <Download className="h-4 w-4 mr-2" />
                                Factura
                            </Button>
                            <Button variant="outline" size="sm">
                                <MessageCircle className="h-4 w-4 mr-2" />
                                Ajuda
                            </Button>
                        </div>
                    </div>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Order Status */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                        >
                            <Card className="border-0 shadow-lg overflow-hidden">
                                <div className="bg-gradient-to-r from-violet-600 to-purple-600 p-6 text-white">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center">
                                                <Truck className="h-6 w-6" />
                                            </div>
                                            <div>
                                                <p className="text-white/80 text-sm">Estado do Pedido</p>
                                                <h3 className="text-xl font-bold">{order.statusLabel}</h3>
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="text-white/80 text-sm">Entrega Prevista</p>
                                            <p className="font-bold">{order.estimatedDelivery}</p>
                                        </div>
                                    </div>
                                </div>
                                <CardContent className="p-6">
                                    {/* Tracking Code */}
                                    <div className="flex items-center justify-between p-4 bg-zinc-100 dark:bg-zinc-800 rounded-lg mb-6">
                                        <div>
                                            <p className="text-sm text-muted-foreground">Código de Rastreio</p>
                                            <p className="font-mono font-bold">{order.trackingCode}</p>
                                        </div>
                                        <Button variant="ghost" size="sm" onClick={copyTrackingCode}>
                                            <Copy className="h-4 w-4" />
                                        </Button>
                                    </div>

                                    {/* Timeline */}
                                    <div className="relative">
                                        {order.timeline.map((item, index) => (
                                            <div key={index} className="flex gap-4 pb-6 last:pb-0">
                                                <div className="flex flex-col items-center">
                                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${item.completed
                                                        ? 'bg-violet-600 text-white'
                                                        : 'bg-zinc-200 dark:bg-zinc-700 text-muted-foreground'
                                                        }`}>
                                                        {item.completed ? (
                                                            <CheckCircle className="h-4 w-4" />
                                                        ) : (
                                                            <Clock className="h-4 w-4" />
                                                        )}
                                                    </div>
                                                    {index < order.timeline.length - 1 && (
                                                        <div className={`w-0.5 flex-1 mt-2 ${item.completed ? 'bg-violet-600' : 'bg-zinc-200 dark:bg-zinc-700'
                                                            }`} />
                                                    )}
                                                </div>
                                                <div className="flex-1 pb-2">
                                                    <p className={`font-medium ${!item.completed && 'text-muted-foreground'}`}>
                                                        {item.status}
                                                    </p>
                                                    {item.date && (
                                                        <p className="text-sm text-muted-foreground">{item.date}</p>
                                                    )}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* Order Items */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <Card className="border-0 shadow-lg">
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2">
                                        <Package className="h-5 w-5" />
                                        Itens do Pedido ({order.items.length})
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <div className="space-y-4">
                                        {order.items.map((item, index) => (
                                            <div key={item.id}>
                                                <div className="flex gap-4">
                                                    <div className="w-20 h-20 rounded-lg overflow-hidden bg-zinc-100 flex-shrink-0">
                                                        <Image
                                                            src={item.image}
                                                            alt={item.name}
                                                            width={80}
                                                            height={80}
                                                            className="object-cover w-full h-full"
                                                        />
                                                    </div>
                                                    <div className="flex-1">
                                                        <h4 className="font-semibold">{item.name}</h4>
                                                        <p className="text-sm text-muted-foreground">{item.variant}</p>
                                                        <p className="text-sm text-muted-foreground">Qtd: {item.quantity}</p>
                                                    </div>
                                                    <div className="text-right">
                                                        <p className="font-bold">{formatCurrency(item.price * item.quantity)}</p>
                                                        {item.quantity > 1 && (
                                                            <p className="text-sm text-muted-foreground">
                                                                {formatCurrency(item.price)} cada
                                                            </p>
                                                        )}
                                                    </div>
                                                </div>
                                                {index < order.items.length - 1 && <Separator className="mt-4" />}
                                            </div>
                                        ))}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>

                    {/* Sidebar */}
                    <div className="space-y-6">
                        {/* Order Summary */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 }}
                        >
                            <Card className="border-0 shadow-lg">
                                <CardHeader>
                                    <CardTitle className="text-lg">Resumo</CardTitle>
                                </CardHeader>
                                <CardContent className="space-y-3">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Subtotal</span>
                                        <span>{formatCurrency(order.subtotal)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Envio</span>
                                        <span>{formatCurrency(order.shipping)}</span>
                                    </div>
                                    {order.discount > 0 && (
                                        <div className="flex justify-between text-sm text-green-600">
                                            <span>Desconto</span>
                                            <span>-{formatCurrency(order.discount)}</span>
                                        </div>
                                    )}
                                    <Separator />
                                    <div className="flex justify-between font-bold text-lg">
                                        <span>Total</span>
                                        <span>{formatCurrency(order.total)}</span>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* Shipping Address */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            <Card className="border-0 shadow-lg">
                                <CardHeader>
                                    <CardTitle className="text-lg flex items-center gap-2">
                                        <MapPin className="h-4 w-4" />
                                        Endereço de Entrega
                                    </CardTitle>
                                </CardHeader>
                                <CardContent className="text-sm">
                                    <p className="font-medium">{order.shippingAddress.name}</p>
                                    <p className="text-muted-foreground">{order.shippingAddress.street}</p>
                                    <p className="text-muted-foreground">
                                        {order.shippingAddress.neighborhood}, {order.shippingAddress.city}
                                    </p>
                                    <p className="text-muted-foreground">{order.shippingAddress.province}</p>
                                    <div className="flex items-center gap-2 mt-3 text-muted-foreground">
                                        <Phone className="h-4 w-4" />
                                        {order.shippingAddress.phone}
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* Payment Method */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                        >
                            <Card className="border-0 shadow-lg">
                                <CardHeader>
                                    <CardTitle className="text-lg flex items-center gap-2">
                                        <CreditCard className="h-4 w-4" />
                                        Método de Pagamento
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="font-medium">{order.paymentMethod}</p>
                                    <Badge variant="secondary" className="mt-2">
                                        <CheckCircle className="h-3 w-3 mr-1" />
                                        Pago
                                    </Badge>
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* Actions */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.6 }}
                        >
                            <Card className="border-0 shadow-lg">
                                <CardContent className="p-4 space-y-3">
                                    <Button variant="outline" className="w-full" asChild>
                                        <Link href="/returns">
                                            <XCircle className="h-4 w-4 mr-2" />
                                            Solicitar Devolução
                                        </Link>
                                    </Button>
                                    <Button variant="outline" className="w-full" asChild>
                                        <Link href="/contact">
                                            <MessageCircle className="h-4 w-4 mr-2" />
                                            Contactar Suporte
                                        </Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </div>
        </div>
    );
}
