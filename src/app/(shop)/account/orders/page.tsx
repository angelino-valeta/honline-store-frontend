'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    Package,
    ChevronRight,
    Filter,
    Search,
    Clock,
    Truck,
    CheckCircle,
    XCircle,
    Eye,
    ArrowLeft,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { formatCurrency } from '@/lib/utils';

const orders = [
    {
        id: 'ORD-2026-001',
        date: '30 Jan 2026',
        total: 85500,
        status: 'delivered',
        items: [
            { name: 'Nike Air Zoom Pegasus 41', quantity: 1, price: 45000, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=100' },
            { name: 'Camisola Dry-Fit Pro', quantity: 2, price: 8500, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=100' },
        ],
    },
    {
        id: 'ORD-2026-002',
        date: '25 Jan 2026',
        total: 45000,
        status: 'shipping',
        items: [
            { name: 'Adidas Ultraboost 23', quantity: 1, price: 52000, image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=100' },
        ],
    },
    {
        id: 'ORD-2026-003',
        date: '20 Jan 2026',
        total: 127500,
        status: 'processing',
        items: [
            { name: 'Ténis Basquetebol Air Max', quantity: 1, price: 42000, image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=100' },
            { name: 'Bola de Futebol Official', quantity: 2, price: 18500, image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=100' },
        ],
    },
    {
        id: 'ORD-2026-004',
        date: '15 Jan 2026',
        total: 23000,
        status: 'delivered',
        items: [
            { name: 'Mochila Desportiva Pro', quantity: 1, price: 15000, image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=100' },
            { name: 'Luvas de Treino Pro', quantity: 1, price: 5500, image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=100' },
        ],
    },
    {
        id: 'ORD-2025-099',
        date: '28 Dez 2025',
        total: 67500,
        status: 'cancelled',
        items: [
            { name: 'Calção Running Performance', quantity: 3, price: 7500, image: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=100' },
        ],
    },
];

const statusConfig: Record<string, { label: string; color: string; bgColor: string; icon: React.ElementType }> = {
    pending: { label: 'Pendente', color: 'text-yellow-600', bgColor: 'bg-yellow-100', icon: Clock },
    processing: { label: 'Em Processamento', color: 'text-blue-600', bgColor: 'bg-blue-100', icon: Package },
    shipping: { label: 'Em Trânsito', color: 'text-violet-600', bgColor: 'bg-violet-100', icon: Truck },
    delivered: { label: 'Entregue', color: 'text-emerald-600', bgColor: 'bg-emerald-100', icon: CheckCircle },
    cancelled: { label: 'Cancelado', color: 'text-red-600', bgColor: 'bg-red-100', icon: XCircle },
};

export default function OrdersPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [statusFilter, setStatusFilter] = useState('all');

    const filteredOrders = orders.filter(order => {
        const matchesSearch = order.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
            order.items.some(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()));
        const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
        return matchesSearch && matchesStatus;
    });

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-28 py-28 px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <Link href="/account" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-4">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Voltar à Conta
                    </Link>
                    <h1 className="text-3xl font-bold">Meus Pedidos</h1>
                    <p className="text-muted-foreground">{orders.length} pedidos no total</p>
                </motion.div>

                {/* Filters */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="flex flex-col sm:flex-row gap-4 mb-6"
                >
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input
                            placeholder="Pesquisar pedidos..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-10"
                        />
                    </div>
                    <Select value={statusFilter} onValueChange={setStatusFilter}>
                        <SelectTrigger className="w-full sm:w-48">
                            <Filter className="h-4 w-4 mr-2" />
                            <SelectValue placeholder="Filtrar por estado" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">Todos</SelectItem>
                            <SelectItem value="pending">Pendentes</SelectItem>
                            <SelectItem value="processing">Em Processamento</SelectItem>
                            <SelectItem value="shipping">Em Trânsito</SelectItem>
                            <SelectItem value="delivered">Entregues</SelectItem>
                            <SelectItem value="cancelled">Cancelados</SelectItem>
                        </SelectContent>
                    </Select>
                </motion.div>

                {/* Orders List */}
                <div className="space-y-4">
                    {filteredOrders.map((order, index) => {
                        const status = statusConfig[order.status];
                        const StatusIcon = status.icon;
                        return (
                            <motion.div
                                key={order.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow overflow-hidden">
                                    <CardContent className="p-0">
                                        {/* Order Header */}
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-zinc-100 dark:bg-zinc-800/50 gap-3">
                                            <div className="flex items-center gap-4">
                                                <div className={`w-10 h-10 rounded-xl ${status.bgColor} flex items-center justify-center`}>
                                                    <StatusIcon className={`h-5 w-5 ${status.color}`} />
                                                </div>
                                                <div>
                                                    <p className="font-bold">{order.id}</p>
                                                    <p className="text-sm text-muted-foreground">{order.date}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <Badge className={`${status.bgColor} ${status.color} border-0`}>
                                                    {status.label}
                                                </Badge>
                                                <p className="font-bold text-lg">{formatCurrency(order.total)}</p>
                                            </div>
                                        </div>

                                        {/* Order Items Preview */}
                                        <div className="p-4">
                                            <div className="flex items-center gap-3 mb-4">
                                                {order.items.slice(0, 3).map((item, i) => (
                                                    <div key={i} className="w-16 h-16 rounded-lg bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                                                        <img
                                                            src={item.image}
                                                            alt={item.name}
                                                            className="w-full h-full object-cover"
                                                        />
                                                    </div>
                                                ))}
                                                {order.items.length > 3 && (
                                                    <div className="w-16 h-16 rounded-lg bg-zinc-200 dark:bg-zinc-700 flex items-center justify-center">
                                                        <span className="text-sm font-medium">+{order.items.length - 3}</span>
                                                    </div>
                                                )}
                                                <div className="flex-1 min-w-0 ml-2">
                                                    <p className="text-sm font-medium truncate">
                                                        {order.items[0].name}
                                                        {order.items.length > 1 && ` e mais ${order.items.length - 1}`}
                                                    </p>
                                                    <p className="text-xs text-muted-foreground">
                                                        {order.items.reduce((acc, item) => acc + item.quantity, 0)} itens
                                                    </p>
                                                </div>
                                            </div>

                                            {/* Actions */}
                                            <div className="flex justify-end gap-3">
                                                <Button variant="outline" size="sm" asChild>
                                                    <Link href={`/account/orders/${order.id}`}>
                                                        <Eye className="h-4 w-4 mr-2" />
                                                        Ver Detalhes
                                                    </Link>
                                                </Button>
                                                {order.status === 'delivered' && (
                                                    <Button variant="default" size="sm" className="bg-violet-600 hover:bg-violet-700">
                                                        Comprar Novamente
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        );
                    })}
                </div>

                {filteredOrders.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-16"
                    >
                        <Package className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-xl font-semibold mb-2">Nenhum pedido encontrado</h3>
                        <p className="text-muted-foreground mb-6">
                            Tente ajustar os filtros ou faça a sua primeira compra
                        </p>
                        <Button asChild>
                            <Link href="/products">Ver Produtos</Link>
                        </Button>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
