'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import {
    Search,
    Loader2,
    Users,
    Eye,
    Mail,
    Phone,
    ShoppingBag,
    Calendar,
    Shield,
    Ban,
    CheckCircle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { formatCurrency } from '@/lib/utils';
import { adminService } from '@/services/admin-service';
import { User } from '@/types';
import { toast } from 'sonner';

export default function CustomersPage() {
    const [customers, setCustomers] = useState<User[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [roleFilter, setRoleFilter] = useState('all');
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 10,
        total: 0,
        pages: 0
    });
    const [selectedCustomer, setSelectedCustomer] = useState<User | null>(null);
    const [detailModal, setDetailModal] = useState(false);
    const [actionModal, setActionModal] = useState<{ open: boolean; action: 'activate' | 'deactivate' | null }>({
        open: false,
        action: null
    });
    const [actionLoading, setActionLoading] = useState(false);

    useEffect(() => {
        loadCustomers();
    }, [pagination.page, roleFilter]);

    const loadCustomers = async () => {
        try {
            setLoading(true);
            const data = await adminService.getUsers({
                page: pagination.page,
                limit: pagination.limit,
                role: roleFilter !== 'all' ? (roleFilter as 'user' | 'admin') : undefined
            });
            setCustomers(data.users);
            setPagination(prev => ({ ...prev, ...data.pagination }));
        } catch (error) {
            console.error('Erro ao carregar clientes:', error);
            toast.error('Erro ao carregar clientes');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setPagination(prev => ({ ...prev, page: 1 }));
        loadCustomers();
    };

    const handleToggleStatus = async () => {
        if (!selectedCustomer || !actionModal.action) return;

        try {
            setActionLoading(true);
            const isActive = actionModal.action === 'activate';
            await adminService.updateUser(selectedCustomer._id, { isActive });
            toast.success(`Cliente ${isActive ? 'ativado' : 'desativado'} com sucesso!`);
            setActionModal({ open: false, action: null });
            setDetailModal(false);
            loadCustomers();
        } catch (error) {
            console.error('Erro ao atualizar cliente:', error);
            toast.error('Erro ao atualizar cliente');
        } finally {
            setActionLoading(false);
        }
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('pt-AO', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    };

    const openDetailModal = (customer: User) => {
        setSelectedCustomer(customer);
        setDetailModal(true);
    };

    // Stats
    const stats = {
        total: pagination.total,
        admins: customers.filter(c => c.role === 'admin').length,
        active: customers.filter(c => c.isActive !== false).length
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
                    Clientes
                </h1>
                <p className="text-zinc-500 dark:text-zinc-400">
                    Gerencie os clientes da loja
                </p>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                    <CardContent className="p-4 flex items-center gap-4">
                        <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-xl">
                            <Users className="w-6 h-6 text-blue-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-zinc-900 dark:text-white">{stats.total}</p>
                            <p className="text-sm text-zinc-500">Total de Clientes</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                    <CardContent className="p-4 flex items-center gap-4">
                        <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-xl">
                            <CheckCircle className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-zinc-900 dark:text-white">{stats.active}</p>
                            <p className="text-sm text-zinc-500">Clientes Ativos</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                    <CardContent className="p-4 flex items-center gap-4">
                        <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-xl">
                            <Shield className="w-6 h-6 text-purple-600" />
                        </div>
                        <div>
                            <p className="text-2xl font-bold text-zinc-900 dark:text-white">{stats.admins}</p>
                            <p className="text-sm text-zinc-500">Administradores</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Filters */}
            <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                <CardContent className="p-4">
                    <div className="flex flex-col sm:flex-row gap-4">
                        <form onSubmit={handleSearch} className="relative flex-1">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                            <Input
                                placeholder="Buscar por nome ou email..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="pl-10"
                            />
                        </form>
                        <Select value={roleFilter} onValueChange={setRoleFilter}>
                            <SelectTrigger className="w-full sm:w-[180px]">
                                <SelectValue placeholder="Tipo" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Todos</SelectItem>
                                <SelectItem value="user">Clientes</SelectItem>
                                <SelectItem value="admin">Administradores</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            {/* Customers List */}
            {loading ? (
                <div className="flex items-center justify-center h-64">
                    <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
                </div>
            ) : customers.length === 0 ? (
                <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                    <CardContent className="flex flex-col items-center justify-center py-16">
                        <Users className="w-16 h-16 text-zinc-300 dark:text-zinc-600 mb-4" />
                        <h3 className="text-lg font-medium text-zinc-900 dark:text-white mb-2">
                            Nenhum cliente encontrado
                        </h3>
                        <p className="text-zinc-500 dark:text-zinc-400">
                            Os clientes aparecerão aqui quando se registrarem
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
                                        <th className="text-left p-4 font-medium text-zinc-500 dark:text-zinc-400">Cliente</th>
                                        <th className="text-left p-4 font-medium text-zinc-500 dark:text-zinc-400">Contato</th>
                                        <th className="text-left p-4 font-medium text-zinc-500 dark:text-zinc-400">Cadastro</th>
                                        <th className="text-left p-4 font-medium text-zinc-500 dark:text-zinc-400">Tipo</th>
                                        <th className="text-left p-4 font-medium text-zinc-500 dark:text-zinc-400">Status</th>
                                        <th className="text-right p-4 font-medium text-zinc-500 dark:text-zinc-400">Ações</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {customers.map((customer) => (
                                        <tr key={customer._id} className="border-b border-zinc-100 dark:border-zinc-700/50 hover:bg-zinc-50 dark:hover:bg-zinc-700/30">
                                            <td className="p-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-semibold">
                                                        {customer.name.charAt(0).toUpperCase()}
                                                    </div>
                                                    <div>
                                                        <p className="font-medium text-zinc-900 dark:text-white">
                                                            {customer.name}
                                                        </p>
                                                        <p className="text-sm text-zinc-500">
                                                            {customer.email}
                                                        </p>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="p-4">
                                                <div className="space-y-1">
                                                    <p className="text-sm text-zinc-600 dark:text-zinc-400 flex items-center gap-1">
                                                        <Mail className="w-3 h-3" />
                                                        {customer.email}
                                                    </p>
                                                    {customer.phone && (
                                                        <p className="text-sm text-zinc-600 dark:text-zinc-400 flex items-center gap-1">
                                                            <Phone className="w-3 h-3" />
                                                            {customer.phone}
                                                        </p>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="p-4 text-sm text-zinc-600 dark:text-zinc-400">
                                                {formatDate(customer.createdAt)}
                                            </td>
                                            <td className="p-4">
                                                <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${customer.role === 'admin'
                                                    ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                                                    : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                                    }`}>
                                                    {customer.role === 'admin' ? (
                                                        <>
                                                            <Shield className="w-3 h-3" />
                                                            Admin
                                                        </>
                                                    ) : (
                                                        <>
                                                            <Users className="w-3 h-3" />
                                                            Cliente
                                                        </>
                                                    )}
                                                </span>
                                            </td>
                                            <td className="p-4">
                                                <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${customer.isActive !== false
                                                    ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                                    : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                                    }`}>
                                                    {customer.isActive !== false ? 'Ativo' : 'Inativo'}
                                                </span>
                                            </td>
                                            <td className="p-4 text-right">
                                                <Button
                                                    variant="ghost"
                                                    size="sm"
                                                    onClick={() => openDetailModal(customer)}
                                                >
                                                    <Eye className="w-4 h-4 mr-1" />
                                                    Ver
                                                </Button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </Card>

                    {/* Mobile Cards */}
                    <div className="md:hidden space-y-4">
                        {customers.map((customer) => (
                            <Card key={customer._id} className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                                <CardContent className="p-4">
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
                                                {customer.name.charAt(0).toUpperCase()}
                                            </div>
                                            <div>
                                                <p className="font-medium text-zinc-900 dark:text-white">
                                                    {customer.name}
                                                </p>
                                                <p className="text-sm text-zinc-500">{customer.email}</p>
                                            </div>
                                        </div>
                                        <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${customer.isActive !== false
                                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                            : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                            }`}>
                                            {customer.isActive !== false ? 'Ativo' : 'Inativo'}
                                        </span>
                                    </div>
                                    <div className="flex items-center justify-between mt-4">
                                        <div className="flex items-center gap-2 text-sm text-zinc-500">
                                            <Calendar className="w-4 h-4" />
                                            {formatDate(customer.createdAt)}
                                        </div>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            onClick={() => openDetailModal(customer)}
                                        >
                                            <Eye className="w-4 h-4 mr-1" />
                                            Ver
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>

                    {/* Pagination */}
                    {pagination.pages > 1 && (
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-zinc-500">
                                Mostrando {((pagination.page - 1) * pagination.limit) + 1} a {Math.min(pagination.page * pagination.limit, pagination.total)} de {pagination.total} clientes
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

            {/* Customer Detail Modal */}
            <Dialog open={detailModal} onOpenChange={setDetailModal}>
                <DialogContent className="max-w-md">
                    <DialogHeader>
                        <DialogTitle>Detalhes do Cliente</DialogTitle>
                    </DialogHeader>
                    {selectedCustomer && (
                        <div className="space-y-4">
                            {/* Customer Card */}
                            <div className="flex items-center gap-4 p-4 bg-zinc-50 dark:bg-zinc-900 rounded-xl">
                                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-2xl">
                                    {selectedCustomer.name.charAt(0).toUpperCase()}
                                </div>
                                <div>
                                    <h3 className="font-semibold text-zinc-900 dark:text-white text-lg">
                                        {selectedCustomer.name}
                                    </h3>
                                    <div className="flex items-center gap-2 mt-1">
                                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${selectedCustomer.role === 'admin'
                                            ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400'
                                            : 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400'
                                            }`}>
                                            {selectedCustomer.role === 'admin' ? 'Administrador' : 'Cliente'}
                                        </span>
                                        <span className={`inline-flex px-2 py-0.5 rounded-full text-xs font-medium ${selectedCustomer.isActive !== false
                                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                            : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                            }`}>
                                            {selectedCustomer.isActive !== false ? 'Ativo' : 'Inativo'}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Contact Info */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-sm">
                                    <Mail className="w-4 h-4 text-zinc-400" />
                                    <span className="text-zinc-600 dark:text-zinc-400">{selectedCustomer.email}</span>
                                </div>
                                {selectedCustomer.phone && (
                                    <div className="flex items-center gap-3 text-sm">
                                        <Phone className="w-4 h-4 text-zinc-400" />
                                        <span className="text-zinc-600 dark:text-zinc-400">{selectedCustomer.phone}</span>
                                    </div>
                                )}
                                <div className="flex items-center gap-3 text-sm">
                                    <Calendar className="w-4 h-4 text-zinc-400" />
                                    <span className="text-zinc-600 dark:text-zinc-400">
                                        Cadastrado em {formatDate(selectedCustomer.createdAt)}
                                    </span>
                                </div>
                            </div>

                            {/* Actions */}
                            <div className="flex gap-2 pt-4 border-t border-zinc-200 dark:border-zinc-700">
                                {selectedCustomer.isActive !== false ? (
                                    <Button
                                        variant="outline"
                                        className="flex-1 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                                        onClick={() => setActionModal({ open: true, action: 'deactivate' })}
                                    >
                                        <Ban className="w-4 h-4 mr-2" />
                                        Desativar Conta
                                    </Button>
                                ) : (
                                    <Button
                                        variant="outline"
                                        className="flex-1 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20"
                                        onClick={() => setActionModal({ open: true, action: 'activate' })}
                                    >
                                        <CheckCircle className="w-4 h-4 mr-2" />
                                        Ativar Conta
                                    </Button>
                                )}
                            </div>
                        </div>
                    )}
                </DialogContent>
            </Dialog>

            {/* Action Confirmation Modal */}
            <Dialog open={actionModal.open} onOpenChange={(open) => setActionModal({ open, action: null })}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>
                            {actionModal.action === 'activate' ? 'Ativar' : 'Desativar'} Conta
                        </DialogTitle>
                        <DialogDescription>
                            {actionModal.action === 'activate'
                                ? `Tem certeza que deseja reativar a conta de ${selectedCustomer?.name}?`
                                : `Tem certeza que deseja desativar a conta de ${selectedCustomer?.name}? O cliente não poderá fazer login.`
                            }
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setActionModal({ open: false, action: null })}>
                            Cancelar
                        </Button>
                        <Button
                            variant={actionModal.action === 'activate' ? 'default' : 'destructive'}
                            onClick={handleToggleStatus}
                            disabled={actionLoading}
                            className={actionModal.action === 'activate' ? 'bg-green-600 hover:bg-green-700' : ''}
                        >
                            {actionLoading && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
                            {actionModal.action === 'activate' ? 'Ativar' : 'Desativar'}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
