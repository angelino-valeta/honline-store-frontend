'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
    Package,
    ShoppingCart,
    Users,
    DollarSign,
    TrendingUp,
    TrendingDown,
    ArrowUpRight,
    AlertTriangle,
    Loader2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { formatCurrency } from '@/lib/utils';
import { adminService, DashboardStats } from '@/services/admin-service';

export default function AdminDashboard() {
    const [stats, setStats] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        loadDashboard();
    }, []);

    const loadDashboard = async () => {
        try {
            setLoading(true);
            setError(null);
            const data = await adminService.getDashboard();
            setStats(data);
        } catch (err) {
            console.error('Erro ao carregar dashboard:', err);
            setError('Erro ao carregar dados do dashboard');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
            </div>
        );
    }

    if (error || !stats) {
        return (
            <div className="flex flex-col items-center justify-center h-64 gap-4">
                <AlertTriangle className="w-12 h-12 text-yellow-500" />
                <p className="text-zinc-500">{error || 'Erro ao carregar dados'}</p>
                <button
                    onClick={loadDashboard}
                    className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600"
                >
                    Tentar novamente
                </button>
            </div>
        );
    }

    const statCards = [
        {
            title: 'Produtos',
            value: stats.overview.totalProducts,
            icon: Package,
            href: '/admin/products',
            color: 'bg-blue-500'
        },
        {
            title: 'Pedidos',
            value: stats.overview.totalOrders,
            icon: ShoppingCart,
            href: '/admin/orders',
            color: 'bg-green-500'
        },
        {
            title: 'Clientes',
            value: stats.overview.totalUsers,
            icon: Users,
            href: '/admin/customers',
            color: 'bg-purple-500'
        },
        {
            title: 'Receita do Mês',
            value: formatCurrency(stats.sales.currentMonth.totalRevenue || 0),
            icon: DollarSign,
            change: stats.sales.growth,
            color: 'bg-orange-500'
        }
    ];

    const getStatusColor = (status: string) => {
        const colors: Record<string, string> = {
            pending: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
            processing: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
            shipped: 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
            delivered: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
            cancelled: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
        };
        return colors[status] || colors.pending;
    };

    const getStatusLabel = (status: string) => {
        const labels: Record<string, string> = {
            pending: 'Pendente',
            processing: 'Processando',
            shipped: 'Enviado',
            delivered: 'Entregue',
            cancelled: 'Cancelado',
        };
        return labels[status] || status;
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
                        Dashboard
                    </h1>
                    <p className="text-zinc-500 dark:text-zinc-400">
                        Bem-vindo ao painel administrativo
                    </p>
                </div>
                <button
                    onClick={loadDashboard}
                    className="p-2 text-zinc-500 hover:text-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg"
                    title="Atualizar"
                >
                    <TrendingUp className="w-5 h-5" />
                </button>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {statCards.map((stat) => (
                    <Card key={stat.title} className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 hover:shadow-lg transition-shadow">
                        {stat.href ? (
                            <Link href={stat.href}>
                                <CardContent className="p-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                                                {stat.title}
                                            </p>
                                            <p className="text-2xl font-bold text-zinc-900 dark:text-white mt-1">
                                                {stat.value}
                                            </p>
                                        </div>
                                        <div className={`p-3 rounded-xl ${stat.color}`}>
                                            <stat.icon className="w-6 h-6 text-white" />
                                        </div>
                                    </div>
                                </CardContent>
                            </Link>
                        ) : (
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
                                            {stat.title}
                                        </p>
                                        <p className="text-2xl font-bold text-zinc-900 dark:text-white mt-1">
                                            {stat.value}
                                        </p>
                                        {stat.change !== undefined && (
                                            <div className="flex items-center gap-1 mt-2">
                                                {Number(stat.change) >= 0 ? (
                                                    <TrendingUp className="w-4 h-4 text-green-500" />
                                                ) : (
                                                    <TrendingDown className="w-4 h-4 text-red-500" />
                                                )}
                                                <span className={`text-sm font-medium ${Number(stat.change) >= 0 ? 'text-green-500' : 'text-red-500'
                                                    }`}>
                                                    {Number(stat.change) >= 0 ? '+' : ''}{stat.change}%
                                                </span>
                                                <span className="text-xs text-zinc-400">vs mês anterior</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className={`p-3 rounded-xl ${stat.color}`}>
                                        <stat.icon className="w-6 h-6 text-white" />
                                    </div>
                                </div>
                            </CardContent>
                        )}
                    </Card>
                ))}
            </div>

            {/* Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Recent Orders */}
                <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-lg font-semibold text-zinc-900 dark:text-white">
                            Pedidos Recentes
                        </CardTitle>
                        <Link
                            href="/admin/orders"
                            className="text-sm text-orange-500 hover:text-orange-600 flex items-center gap-1"
                        >
                            Ver todos <ArrowUpRight size={14} />
                        </Link>
                    </CardHeader>
                    <CardContent>
                        {stats.recentOrders.length === 0 ? (
                            <div className="text-center py-8 text-zinc-500">
                                <ShoppingCart className="w-12 h-12 mx-auto mb-3 opacity-50" />
                                <p>Nenhum pedido ainda</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {stats.recentOrders.map((order) => (
                                    <Link
                                        key={order._id}
                                        href={`/admin/orders/${order._id}`}
                                        className="flex items-center justify-between p-3 bg-zinc-50 dark:bg-zinc-700/50 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors"
                                    >
                                        <div>
                                            <p className="font-medium text-zinc-900 dark:text-white">
                                                #{order.orderNumber}
                                            </p>
                                            <p className="text-sm text-zinc-500">
                                                {order.user?.name || 'Cliente'}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-semibold text-zinc-900 dark:text-white">
                                                {formatCurrency(order.total)}
                                            </p>
                                            <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(order.status)}`}>
                                                {getStatusLabel(order.status)}
                                            </span>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>

                {/* Low Stock Alert */}
                <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                    <CardHeader className="flex flex-row items-center justify-between pb-2">
                        <CardTitle className="text-lg font-semibold text-zinc-900 dark:text-white flex items-center gap-2">
                            <AlertTriangle className="w-5 h-5 text-yellow-500" />
                            Produtos com Estoque Baixo
                        </CardTitle>
                        <Link
                            href="/admin/products?lowStock=true"
                            className="text-sm text-orange-500 hover:text-orange-600 flex items-center gap-1"
                        >
                            Ver todos <ArrowUpRight size={14} />
                        </Link>
                    </CardHeader>
                    <CardContent>
                        {stats.lowStockProducts.length === 0 ? (
                            <div className="text-center py-8 text-zinc-500">
                                <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
                                <p>Nenhum produto com estoque baixo</p>
                            </div>
                        ) : (
                            <div className="space-y-3">
                                {stats.lowStockProducts.map((product) => (
                                    <Link
                                        key={product._id}
                                        href={`/admin/products/${product._id}`}
                                        className="flex items-center justify-between p-3 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg hover:bg-yellow-100 dark:hover:bg-yellow-900/30 transition-colors"
                                    >
                                        <div>
                                            <p className="font-medium text-zinc-900 dark:text-white">
                                                {product.name}
                                            </p>
                                            <p className="text-sm text-zinc-500">
                                                SKU: {product.sku}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-red-600 dark:text-red-400">
                                                {product.stock.quantity} un.
                                            </p>
                                            <p className="text-xs text-zinc-500">
                                                Mín: {product.stock.minStock}
                                            </p>
                                        </div>
                                    </Link>
                                ))}
                            </div>
                        )}
                    </CardContent>
                </Card>
            </div>

            {/* Top Products */}
            <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                    <CardTitle className="text-lg font-semibold text-zinc-900 dark:text-white">
                        Produtos Mais Vendidos
                    </CardTitle>
                    <Link
                        href="/admin/products"
                        className="text-sm text-orange-500 hover:text-orange-600 flex items-center gap-1"
                    >
                        Ver todos <ArrowUpRight size={14} />
                    </Link>
                </CardHeader>
                <CardContent>
                    {stats.topProducts.length === 0 ? (
                        <div className="text-center py-8 text-zinc-500">
                            <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
                            <p>Nenhuma venda registrada ainda</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                            {stats.topProducts.map((product, index) => (
                                <Link
                                    key={product._id}
                                    href={`/admin/products/${product._id}`}
                                    className="p-4 bg-zinc-50 dark:bg-zinc-700/50 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-700 transition-colors"
                                >
                                    <div className="flex items-center gap-3 mb-2">
                                        <div className="w-8 h-8 rounded-lg bg-orange-100 dark:bg-orange-900/30 flex items-center justify-center">
                                            <span className="text-sm font-bold text-orange-600 dark:text-orange-400">
                                                {index + 1}
                                            </span>
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <p className="font-medium text-zinc-900 dark:text-white truncate text-sm">
                                                {product.name}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between text-sm">
                                        <span className="text-zinc-500">
                                            {product.sales?.total || 0} vendas
                                        </span>
                                        <span className="text-yellow-500">
                                            ★ {product.rating?.average?.toFixed(1) || '0.0'}
                                        </span>
                                    </div>
                                </Link>
                            ))}
                        </div>
                    )}
                </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                <CardHeader>
                    <CardTitle className="text-lg font-semibold text-zinc-900 dark:text-white">
                        Ações Rápidas
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <Link
                            href="/admin/products/new"
                            className="p-4 rounded-xl border-2 border-dashed border-zinc-200 dark:border-zinc-700 hover:border-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors group text-center"
                        >
                            <Package className="w-8 h-8 mx-auto mb-2 text-zinc-400 group-hover:text-orange-500" />
                            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 group-hover:text-orange-600">
                                Novo Produto
                            </p>
                        </Link>
                        <Link
                            href="/admin/categories"
                            className="p-4 rounded-xl border-2 border-dashed border-zinc-200 dark:border-zinc-700 hover:border-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors group text-center"
                        >
                            <Package className="w-8 h-8 mx-auto mb-2 text-zinc-400 group-hover:text-orange-500" />
                            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 group-hover:text-orange-600">
                                Categorias
                            </p>
                        </Link>
                        <Link
                            href="/admin/orders"
                            className="p-4 rounded-xl border-2 border-dashed border-zinc-200 dark:border-zinc-700 hover:border-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors group text-center"
                        >
                            <ShoppingCart className="w-8 h-8 mx-auto mb-2 text-zinc-400 group-hover:text-orange-500" />
                            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 group-hover:text-orange-600">
                                Ver Pedidos
                            </p>
                        </Link>
                        <Link
                            href="/"
                            className="p-4 rounded-xl border-2 border-dashed border-zinc-200 dark:border-zinc-700 hover:border-orange-500 hover:bg-orange-50 dark:hover:bg-orange-900/20 transition-colors group text-center"
                        >
                            <TrendingUp className="w-8 h-8 mx-auto mb-2 text-zinc-400 group-hover:text-orange-500" />
                            <p className="text-sm font-medium text-zinc-600 dark:text-zinc-400 group-hover:text-orange-600">
                                Ver Loja
                            </p>
                        </Link>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
