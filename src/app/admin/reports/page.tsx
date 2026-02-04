'use client';

import { useState, useEffect } from 'react';
import {
    Calendar,
    TrendingUp,
    TrendingDown,
    DollarSign,
    ShoppingCart,
    Package,
    Users,
    Loader2,
    Download,
    BarChart3
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { formatCurrency } from '@/lib/utils';
import { adminService, SalesReportData } from '@/services/admin-service';
import { toast } from 'sonner';

export default function ReportsPage() {
    const [loading, setLoading] = useState(true);
    const [reportData, setReportData] = useState<SalesReportData | null>(null);
    const [period, setPeriod] = useState('month');
    const [groupBy, setGroupBy] = useState<'day' | 'week' | 'month'>('day');

    useEffect(() => {
        loadReport();
    }, [period, groupBy]);

    const loadReport = async () => {
        try {
            setLoading(true);

            // Calculate date range based on period
            const endDate = new Date();
            const startDate = new Date();

            switch (period) {
                case 'week':
                    startDate.setDate(endDate.getDate() - 7);
                    break;
                case 'month':
                    startDate.setMonth(endDate.getMonth() - 1);
                    break;
                case 'quarter':
                    startDate.setMonth(endDate.getMonth() - 3);
                    break;
                case 'year':
                    startDate.setFullYear(endDate.getFullYear() - 1);
                    break;
            }

            const data = await adminService.getSalesReport({
                startDate: startDate.toISOString().split('T')[0],
                endDate: endDate.toISOString().split('T')[0],
                groupBy
            });
            setReportData(data);
        } catch (error) {
            console.error('Erro ao carregar relatório:', error);
            toast.error('Erro ao carregar relatório');
        } finally {
            setLoading(false);
        }
    };

    // Calculate totals from report data
    const calculateTotals = () => {
        if (!reportData?.salesData) {
            return { totalRevenue: 0, totalOrders: 0, averageOrderValue: 0 };
        }
        return reportData.salesData.reduce((acc, item) => ({
            totalRevenue: acc.totalRevenue + (item.totalRevenue || 0),
            totalOrders: acc.totalOrders + (item.totalOrders || 0),
            averageOrderValue: 0
        }), { totalRevenue: 0, totalOrders: 0, averageOrderValue: 0 });
    };

    const totals = calculateTotals();
    if (totals.totalOrders > 0) {
        totals.averageOrderValue = totals.totalRevenue / totals.totalOrders;
    }

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('pt-AO', {
            day: '2-digit',
            month: 'short'
        });
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
                        Relatórios
                    </h1>
                    <p className="text-zinc-500 dark:text-zinc-400">
                        Análise de vendas e desempenho
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <Select value={period} onValueChange={setPeriod}>
                        <SelectTrigger className="w-[150px]">
                            <SelectValue placeholder="Período" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="week">Última Semana</SelectItem>
                            <SelectItem value="month">Último Mês</SelectItem>
                            <SelectItem value="quarter">Último Trimestre</SelectItem>
                            <SelectItem value="year">Último Ano</SelectItem>
                        </SelectContent>
                    </Select>
                    <Select value={groupBy} onValueChange={(v) => setGroupBy(v as 'day' | 'week' | 'month')}>
                        <SelectTrigger className="w-[130px]">
                            <SelectValue placeholder="Agrupar por" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="day">Por Dia</SelectItem>
                            <SelectItem value="week">Por Semana</SelectItem>
                            <SelectItem value="month">Por Mês</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
            </div>

            {loading ? (
                <div className="flex items-center justify-center h-64">
                    <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
                </div>
            ) : (
                <>
                    {/* Overview Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-zinc-500 dark:text-zinc-400">Receita Total</p>
                                        <p className="text-2xl font-bold text-zinc-900 dark:text-white mt-1">
                                            {formatCurrency(totals.totalRevenue)}
                                        </p>
                                    </div>
                                    <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-xl">
                                        <DollarSign className="w-6 h-6 text-green-600" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-zinc-500 dark:text-zinc-400">Total de Pedidos</p>
                                        <p className="text-2xl font-bold text-zinc-900 dark:text-white mt-1">
                                            {totals.totalOrders}
                                        </p>
                                    </div>
                                    <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
                                        <ShoppingCart className="w-6 h-6 text-blue-600" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                            <CardContent className="p-6">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm text-zinc-500 dark:text-zinc-400">Ticket Médio</p>
                                        <p className="text-2xl font-bold text-zinc-900 dark:text-white mt-1">
                                            {formatCurrency(totals.averageOrderValue)}
                                        </p>
                                    </div>
                                    <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl">
                                        <TrendingUp className="w-6 h-6 text-purple-600" />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>

                    {/* Sales Chart Placeholder */}
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <BarChart3 className="w-5 h-5" />
                                Vendas por Período
                            </CardTitle>
                            <CardDescription>
                                Evolução das vendas no período selecionado
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {reportData?.salesData && reportData.salesData.length > 0 ? (
                                <div className="space-y-4">
                                    {/* Simple bar representation */}
                                    <div className="space-y-3">
                                        {reportData.salesData.slice(0, 10).map((item, index) => {
                                            const maxRevenue = Math.max(...reportData.salesData.map(d => d.totalRevenue || 0));
                                            const percentage = maxRevenue > 0 ? ((item.totalRevenue || 0) / maxRevenue) * 100 : 0;
                                            return (
                                                <div key={index} className="flex items-center gap-4">
                                                    <span className="text-sm text-zinc-500 w-20 flex-shrink-0">
                                                        {formatDate(item._id)}
                                                    </span>
                                                    <div className="flex-1 h-8 bg-zinc-100 dark:bg-zinc-700 rounded-lg overflow-hidden">
                                                        <div
                                                            className="h-full bg-gradient-to-r from-orange-400 to-orange-600 rounded-lg transition-all duration-500"
                                                            style={{ width: `${percentage}%` }}
                                                        />
                                                    </div>
                                                    <span className="text-sm font-medium text-zinc-900 dark:text-white w-28 text-right">
                                                        {formatCurrency(item.totalRevenue || 0)}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center py-12 text-zinc-500">
                                    <BarChart3 className="w-16 h-16 text-zinc-300 dark:text-zinc-600 mb-4" />
                                    <p>Nenhum dado de vendas disponível para o período selecionado</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Top Products */}
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Package className="w-5 h-5" />
                                Produtos Mais Vendidos
                            </CardTitle>
                            <CardDescription>
                                Top 10 produtos por volume de vendas
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {reportData?.topProducts && reportData.topProducts.length > 0 ? (
                                <div className="overflow-x-auto">
                                    <table className="w-full">
                                        <thead>
                                            <tr className="border-b border-zinc-200 dark:border-zinc-700">
                                                <th className="text-left p-3 font-medium text-zinc-500">#</th>
                                                <th className="text-left p-3 font-medium text-zinc-500">Produto</th>
                                                <th className="text-right p-3 font-medium text-zinc-500">Vendidos</th>
                                                <th className="text-right p-3 font-medium text-zinc-500">Receita</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {reportData.topProducts.map((product, index) => (
                                                <tr key={product._id} className="border-b border-zinc-100 dark:border-zinc-700/50">
                                                    <td className="p-3 text-zinc-500">{index + 1}</td>
                                                    <td className="p-3 font-medium text-zinc-900 dark:text-white">
                                                        {product.productName}
                                                    </td>
                                                    <td className="p-3 text-right text-zinc-600 dark:text-zinc-400">
                                                        {product.totalSold}
                                                    </td>
                                                    <td className="p-3 text-right font-medium text-green-600">
                                                        {formatCurrency(product.totalRevenue)}
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            ) : (
                                <div className="flex flex-col items-center justify-center py-12 text-zinc-500">
                                    <Package className="w-16 h-16 text-zinc-300 dark:text-zinc-600 mb-4" />
                                    <p>Nenhum produto vendido no período selecionado</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </>
            )}
        </div>
    );
}
