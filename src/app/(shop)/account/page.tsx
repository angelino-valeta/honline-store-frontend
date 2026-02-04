'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    User,
    Package,
    Heart,
    MapPin,
    Settings,
    CreditCard,
    LogOut,
    ChevronRight,
    Edit2,
    ShoppingBag,
    Clock,
    CheckCircle,
    Truck,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useAuthStore } from '@/stores/auth-store';
import { formatCurrency } from '@/lib/utils';

const menuItems = [
    { icon: Package, label: 'Meus Pedidos', href: '/account/orders', count: 5 },
    { icon: Heart, label: 'Lista de Desejos', href: '/wishlist', count: 12 },
    { icon: MapPin, label: 'Endereços', href: '/account/addresses', count: 2 },
    { icon: CreditCard, label: 'Pagamentos', href: '/account/payments' },
    { icon: Settings, label: 'Configurações', href: '/account/settings' },
];

const recentOrders = [
    {
        id: 'ORD-2026-001',
        date: '30 Jan 2026',
        total: 85500,
        status: 'delivered',
        items: 3,
    },
    {
        id: 'ORD-2026-002',
        date: '25 Jan 2026',
        total: 45000,
        status: 'shipping',
        items: 1,
    },
    {
        id: 'ORD-2026-003',
        date: '20 Jan 2026',
        total: 127500,
        status: 'processing',
        items: 4,
    },
];

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
    pending: { label: 'Pendente', color: 'bg-yellow-500', icon: Clock },
    processing: { label: 'Em Processamento', color: 'bg-blue-500', icon: ShoppingBag },
    shipping: { label: 'Em Trânsito', color: 'bg-violet-500', icon: Truck },
    delivered: { label: 'Entregue', color: 'bg-emerald-500', icon: CheckCircle },
};

export default function AccountPage() {
    const { user, logout } = useAuthStore();
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    // Mock user data for demo
    const userData = {
        name: user?.name || 'João Sebastião',
        email: user?.email || 'joao.sebastiao@email.ao',
        phone: '+244 923 456 789',
        avatar: null,
        memberSince: 'Janeiro 2024',
        totalOrders: 15,
        totalSpent: 875000,
    };

    if (!mounted) return null;

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-28 pt-28 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <h1 className="text-3xl font-bold">A Minha Conta</h1>
                    <p className="text-muted-foreground">Gerencie a sua conta e pedidos</p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Sidebar */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-1"
                    >
                        {/* Profile Card */}
                        <Card className="mb-6 border-0 shadow-lg overflow-hidden">
                            <div className="h-24 bg-gradient-to-r from-violet-500 to-purple-600" />
                            <CardContent className="relative pt-12 pb-6">
                                <Avatar className="absolute -top-10 left-6 h-20 w-20 border-4 border-white shadow-lg">
                                    <AvatarImage src={userData.avatar || undefined} />
                                    <AvatarFallback className="text-2xl bg-gradient-to-br from-violet-500 to-purple-600 text-white">
                                        {userData.name.split(' ').map(n => n[0]).join('')}
                                    </AvatarFallback>
                                </Avatar>
                                <Button
                                    variant="ghost"
                                    size="icon"
                                    className="absolute top-4 right-4"
                                    asChild
                                >
                                    <Link href="/account/settings">
                                        <Edit2 className="h-4 w-4" />
                                    </Link>
                                </Button>
                                <div className="mt-2">
                                    <h2 className="text-xl font-bold">{userData.name}</h2>
                                    <p className="text-muted-foreground text-sm">{userData.email}</p>
                                    <p className="text-muted-foreground text-sm">{userData.phone}</p>
                                </div>
                                <Separator className="my-4" />
                                <div className="grid grid-cols-2 gap-4 text-center">
                                    <div>
                                        <p className="text-2xl font-bold text-violet-600">{userData.totalOrders}</p>
                                        <p className="text-xs text-muted-foreground">Pedidos</p>
                                    </div>
                                    <div>
                                        <p className="text-2xl font-bold text-violet-600">{formatCurrency(userData.totalSpent)}</p>
                                        <p className="text-xs text-muted-foreground">Total Gasto</p>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        {/* Menu */}
                        <Card className="border-0 shadow-lg">
                            <CardContent className="p-4">
                                <nav className="space-y-1">
                                    {menuItems.map((item) => (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            className="flex items-center justify-between p-3 rounded-xl hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors group"
                                        >
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center">
                                                    <item.icon className="h-5 w-5 text-violet-600" />
                                                </div>
                                                <span className="font-medium">{item.label}</span>
                                            </div>
                                            <div className="flex items-center gap-2">
                                                {item.count && (
                                                    <Badge variant="secondary" className="rounded-full">
                                                        {item.count}
                                                    </Badge>
                                                )}
                                                <ChevronRight className="h-4 w-4 text-muted-foreground group-hover:translate-x-1 transition-transform" />
                                            </div>
                                        </Link>
                                    ))}
                                    <Separator className="my-2" />
                                    <button
                                        onClick={() => logout()}
                                        className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 transition-colors"
                                    >
                                        <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                                            <LogOut className="h-5 w-5" />
                                        </div>
                                        <span className="font-medium">Terminar Sessão</span>
                                    </button>
                                </nav>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Main Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="lg:col-span-2 space-y-6"
                    >
                        {/* Recent Orders */}
                        <Card className="border-0 shadow-lg">
                            <CardHeader className="flex flex-row items-center justify-between">
                                <CardTitle className="text-lg">Pedidos Recentes</CardTitle>
                                <Button variant="ghost" size="sm" asChild>
                                    <Link href="/account/orders">
                                        Ver Todos
                                        <ChevronRight className="ml-1 h-4 w-4" />
                                    </Link>
                                </Button>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {recentOrders.map((order) => {
                                        const status = statusConfig[order.status];
                                        const StatusIcon = status.icon;
                                        return (
                                            <Link
                                                key={order.id}
                                                href={`/account/orders/${order.id}`}
                                                className="flex items-center justify-between p-4 rounded-xl border hover:border-violet-500/50 hover:shadow-md transition-all group"
                                            >
                                                <div className="flex items-center gap-4">
                                                    <div className={`w-12 h-12 rounded-xl ${status.color} bg-opacity-10 flex items-center justify-center`}>
                                                        <StatusIcon className={`h-6 w-6 ${status.color.replace('bg-', 'text-')}`} />
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold group-hover:text-violet-600 transition-colors">
                                                            {order.id}
                                                        </p>
                                                        <p className="text-sm text-muted-foreground">
                                                            {order.date} • {order.items} {order.items === 1 ? 'item' : 'itens'}
                                                        </p>
                                                    </div>
                                                </div>
                                                <div className="text-right">
                                                    <p className="font-bold">{formatCurrency(order.total)}</p>
                                                    <Badge variant="secondary" className="mt-1 text-xs">
                                                        {status.label}
                                                    </Badge>
                                                </div>
                                            </Link>
                                        );
                                    })}
                                </div>
                            </CardContent>
                        </Card>

                        {/* Quick Stats */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            <Card className="border-0 shadow-lg bg-gradient-to-br from-violet-500 to-purple-600 text-white">
                                <CardContent className="p-6">
                                    <Package className="h-8 w-8 mb-4 opacity-80" />
                                    <p className="text-3xl font-bold">{recentOrders.filter(o => o.status === 'shipping').length}</p>
                                    <p className="text-violet-200">Em Trânsito</p>
                                </CardContent>
                            </Card>
                            <Card className="border-0 shadow-lg bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
                                <CardContent className="p-6">
                                    <CheckCircle className="h-8 w-8 mb-4 opacity-80" />
                                    <p className="text-3xl font-bold">{recentOrders.filter(o => o.status === 'delivered').length}</p>
                                    <p className="text-emerald-200">Entregues</p>
                                </CardContent>
                            </Card>
                            <Card className="border-0 shadow-lg bg-gradient-to-br from-amber-500 to-orange-600 text-white">
                                <CardContent className="p-6">
                                    <Heart className="h-8 w-8 mb-4 opacity-80" />
                                    <p className="text-3xl font-bold">12</p>
                                    <p className="text-amber-200">Na Lista de Desejos</p>
                                </CardContent>
                            </Card>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}
