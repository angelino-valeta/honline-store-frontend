'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
    Search,
    Filter,
    Eye,
    Loader2,
    ShoppingCart,
    Package,
    Truck,
    CheckCircle,
    XCircle,
    Clock
} from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { formatCurrency } from '@/lib/utils';
import { adminService } from '@/services/admin-service';
import { Order } from '@/types';
import { toast } from 'sonner';

const ORDER_STATUSES = [
    { value: 'all', label: 'Todos os Status' },
    { value: 'pending', label: 'Pendente', icon: Clock, color: 'text-yellow-500 bg-yellow-100 dark:bg-yellow-900/30' },
    { value: 'processing', label: 'Processando', icon: Package, color: 'text-blue-500 bg-blue-100 dark:bg-blue-900/30' },
    { value: 'shipped', label: 'Enviado', icon: Truck, color: 'text-purple-500 bg-purple-100 dark:bg-purple-900/30' },
    { value: 'delivered', label: 'Entregue', icon: CheckCircle, color: 'text-green-500 bg-green-100 dark:bg-green-900/30' },
    { value: 'cancelled', label: 'Cancelado', icon: XCircle, color: 'text-red-500 bg-red-100 dark:bg-red-900/30' },
];

export default function OrdersPage() {
    const [orders, setOrders] = useState<Order[]>([]);
    const [loading, setLoading] = useState(true);
    const [statusFilter, setStatusFilter] = useState('all');
    const [search, setSearch] = useState('');
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        pages: 0
    });

    useEffect(() => {
        loadOrders();
    }, [pagination.page, statusFilter]);

    const loadOrders = async () => {
        try {
            setLoading(true);
            const data = await adminService.getOrders({
                page: pagination.page,
                limit: pagination.limit,
                status: statusFilter !== 'all' ? statusFilter : undefined
            });
            setOrders(data.orders);
            setPagination(prev => ({ ...prev, ...data.pagination }));
        } catch (error) {
            console.error('Erro ao carregar pedidos:', error);
            toast.error('Erro ao carregar pedidos');
        } finally {
            setLoading(false);
        }
    };

    const getStatusConfig = (status: string) => {
        return ORDER_STATUSES.find(s => s.value === status) || ORDER_STATUSES[1];
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('pt-AO', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    // Stats calculation
    const stats = {
        total: orders.length,
        pending: orders.filter(o => o.status === 'pending').length,
        processing: orders.filter(o => o.status === 'processing').length,
        shipped: orders.filter(o => o.status === 'shipped').length,
        delivered: orders.filter(o => o.status === 'delivered').length,
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
                    Pedidos
                </h1>
                <p className="text-zinc-500 dark:text-zinc-400">
                    Gerencie os pedidos dos clientes
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                {[
                    { label: 'Total', value: pagination.total, color: 'bg-zinc-100 dark:bg-zinc-800' },
                    { label: 'Pendentes', value: stats.pending, color: 'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600' },
                    { label: 'Processando', value: stats.processing, color: 'bg-blue-50 dark:bg-blue-900/20 text-blue-600' },
                    { label: 'Enviados', value: stats.shipped, color: 'bg-purple-50 dark:bg-purple-900/20 text-purple-600' },
                    { label: 'Entregues', value: stats.delivered, color: 'bg-green-50 dark:bg-green-900/20 text-green-600' },
                ].map((stat) => (
                    <Card key={stat.label} className={`${stat.color} border-0`}>
                        <CardContent className="p-4 text-center">
                            <p className="text-2xl font-bold">{stat.value}</p>
                            <p className="text-sm opacity-70">{stat.label}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Filters */}
            <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                <CardContent className="p-4">
                    <div className="flex flex-col sm:flex-row gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                            <Input
                                placeholder="Buscar por número do pedido..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="pl-10"
                            />
                        </div>
                        <Select value={statusFilter} onValueChange={setStatusFilter}>
                            <SelectTrigger className="w-full sm:w-[200px]">
                                <Filter className="w-4 h-4 mr-2" />
                                <SelectValue placeholder="Status" />
                            </SelectTrigger>
                            <SelectContent>
                                {ORDER_STATUSES.map((status) => (
                                    <SelectItem key={status.value} value={status.value}>
                                        {status.label}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            {/* Orders List */}
            {loading ? (
                <div className="flex items-center justify-center h-64">
                    <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
                </div>
            ) : orders.length === 0 ? (
                <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                    <CardContent className="flex flex-col items-center justify-center py-16">
                        <ShoppingCart className="w-16 h-16 text-zinc-300 dark:text-zinc-600 mb-4" />
                        <h3 className="text-lg font-medium text-zinc-900 dark:text-white mb-2">
                            Nenhum pedido encontrado
                        </h3>
                        <p className="text-zinc-500 dark:text-zinc-400">
                            {statusFilter !== 'all'
                                ? 'Não há pedidos com este status'
                                : 'Os pedidos aparecerão aqui quando os clientes fizerem compras'}
                        </p>
                    </CardContent>
                </Card>
            ) : (
                <>
                    {/* Desktop Table */}
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 hidden md:block">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-zinc-200 dark:border-zinc-700">
                                        <th className="text-left p-4 font-medium text-zinc-500 dark:text-zinc-400">Pedido</th>
                                        <th className="text-left p-4 font-medium text-zinc-500 dark:text-zinc-400">Cliente</th>
                                        <th className="text-left p-4 font-medium text-zinc-500 dark:text-zinc-400">Data</th>
                                        <th className="text-left p-4 font-medium text-zinc-500 dark:text-zinc-400">Total</th>
                                        <th className="text-left p-4 font-medium text-zinc-500 dark:text-zinc-400">Itens</th>
                                        <th className="text-left p-4 font-medium text-zinc-500 dark:text-zinc-400">Status</th>
                                        <th className="text-right p-4 font-medium text-zinc-500 dark:text-zinc-400">Ações</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {orders.map((order) => {
                                        const statusConfig = getStatusConfig(order.status);
                                        const StatusIcon = statusConfig.icon || Clock;
                                        return (
                                            <tr key={order._id} className="border-b border-zinc-100 dark:border-zinc-700/50 hover:bg-zinc-50 dark:hover:bg-zinc-700/30">
                                                <td className="p-4">
                                                    <Link
                                                        href={`/admin/orders/${order._id}`}
                                                        className="font-medium text-orange-600 hover:text-orange-700"
                                                    >
                                                        #{order.orderNumber}
                                                    </Link>
                                                </td>
                                                <td className="p-4">
                                                    <div>
                                                        <p className="font-medium text-zinc-900 dark:text-white">
                                                            {typeof order.user === 'object' ? order.user.name : 'Cliente'}
                                                        </p>
                                                        <p className="text-sm text-zinc-500">
                                                            {typeof order.user === 'object' ? order.user.email : ''}
                                                        </p>
                                                    </div>
                                                </td>
                                                <td className="p-4 text-sm text-zinc-600 dark:text-zinc-400">
                                                    {formatDate(order.createdAt)}
                                                </td>
                                                <td className="p-4">
                                                    <span className="font-semibold text-zinc-900 dark:text-white">
                                                        {formatCurrency(order.total)}
                                                    </span>
                                                </td>
                                                <td className="p-4 text-zinc-600 dark:text-zinc-400">
                                                    {order.items?.length || 0} itens
                                                </td>
                                                <td className="p-4">
                                                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${statusConfig.color}`}>
                                                        <StatusIcon className="w-3.5 h-3.5" />
                                                        {statusConfig.label}
                                                    </span>
                                                </td>
                                                <td className="p-4 text-right">
                                                    <Link href={`/admin/orders/${order._id}`}>
                                                        <Button variant="ghost" size="sm">
                                                            <Eye className="w-4 h-4 mr-1" />
                                                            Ver
                                                        </Button>
                                                    </Link>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </Card>

                    {/* Mobile Cards */}
                    <div className="md:hidden space-y-4">
                        {orders.map((order) => {
                            const statusConfig = getStatusConfig(order.status);
                            const StatusIcon = statusConfig.icon || Clock;
                            return (
                                <Card key={order._id} className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                                    <CardContent className="p-4">
                                        <div className="flex items-start justify-between mb-3">
                                            <div>
                                                <Link
                                                    href={`/admin/orders/${order._id}`}
                                                    className="font-semibold text-orange-600 hover:text-orange-700"
                                                >
                                                    #{order.orderNumber}
                                                </Link>
                                                <p className="text-sm text-zinc-500">
                                                    {formatDate(order.createdAt)}
                                                </p>
                                            </div>
                                            <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${statusConfig.color}`}>
                                                <StatusIcon className="w-3 h-3" />
                                                {statusConfig.label}
                                            </span>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <div>
                                                <p className="text-sm text-zinc-600 dark:text-zinc-400">
                                                    {typeof order.user === 'object' ? order.user.name : 'Cliente'}
                                                </p>
                                                <p className="font-semibold text-zinc-900 dark:text-white">
                                                    {formatCurrency(order.total)}
                                                </p>
                                            </div>
                                            <Link href={`/admin/orders/${order._id}`}>
                                                <Button size="sm" variant="outline">
                                                    <Eye className="w-4 h-4 mr-1" />
                                                    Ver
                                                </Button>
                                            </Link>
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>

                    {/* Pagination */}
                    {pagination.pages > 1 && (
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-zinc-500">
                                Mostrando {((pagination.page - 1) * pagination.limit) + 1} a {Math.min(pagination.page * pagination.limit, pagination.total)} de {pagination.total} pedidos
                            </p>
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={pagination.page === 1}
                                    onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                                >
                                    Anterior
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={pagination.page >= pagination.pages}
                                    onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                                >
                                    Próximo
                                </Button>
                            </div>
                        </div>
                    )}
                </>
            )}
        </div>
    );
}
