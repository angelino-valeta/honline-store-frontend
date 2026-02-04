'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import {
    ArrowLeft,
    Loader2,
    Package,
    Truck,
    CheckCircle,
    XCircle,
    Clock,
    User,
    MapPin,
    CreditCard,
    Calendar,
    Phone,
    Mail
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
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
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { formatCurrency } from '@/lib/utils';
import { adminService } from '@/services/admin-service';
import { Order } from '@/types';
import { toast } from 'sonner';

const ORDER_STATUSES = [
    { value: 'pending', label: 'Pendente', icon: Clock, color: 'text-yellow-500 bg-yellow-100 dark:bg-yellow-900/30', description: 'Aguardando confirmação de pagamento' },
    { value: 'processing', label: 'Processando', icon: Package, color: 'text-blue-500 bg-blue-100 dark:bg-blue-900/30', description: 'Preparando pedido para envio' },
    { value: 'shipped', label: 'Enviado', icon: Truck, color: 'text-purple-500 bg-purple-100 dark:bg-purple-900/30', description: 'Em trânsito para entrega' },
    { value: 'delivered', label: 'Entregue', icon: CheckCircle, color: 'text-green-500 bg-green-100 dark:bg-green-900/30', description: 'Pedido entregue com sucesso' },
    { value: 'cancelled', label: 'Cancelado', icon: XCircle, color: 'text-red-500 bg-red-100 dark:bg-red-900/30', description: 'Pedido cancelado' },
];

export default function OrderDetailPage() {
    const params = useParams();
    const router = useRouter();
    const orderId = params.id as string;

    const [order, setOrder] = useState<Order | null>(null);
    const [loading, setLoading] = useState(true);
    const [updating, setUpdating] = useState(false);
    const [statusModal, setStatusModal] = useState(false);
    const [newStatus, setNewStatus] = useState('');
    const [statusNotes, setStatusNotes] = useState('');

    useEffect(() => {
        loadOrder();
    }, [orderId]);

    const loadOrder = async () => {
        try {
            setLoading(true);
            const data = await adminService.getOrder(orderId);
            setOrder(data);
            setNewStatus(data.status);
        } catch (error) {
            console.error('Erro ao carregar pedido:', error);
            toast.error('Erro ao carregar pedido');
            router.push('/admin/orders');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async () => {
        if (!order || !newStatus) return;

        try {
            setUpdating(true);
            await adminService.updateOrderStatus(orderId, newStatus, statusNotes);
            toast.success('Status atualizado com sucesso!');
            setStatusModal(false);
            setStatusNotes('');
            loadOrder();
        } catch (error) {
            console.error('Erro ao atualizar status:', error);
            toast.error('Erro ao atualizar status');
        } finally {
            setUpdating(false);
        }
    };

    const getStatusConfig = (status: string) => {
        return ORDER_STATUSES.find(s => s.value === status) || ORDER_STATUSES[0];
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('pt-AO', {
            day: '2-digit',
            month: 'long',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
            </div>
        );
    }

    if (!order) {
        return null;
    }

    const statusConfig = getStatusConfig(order.status);
    const StatusIcon = statusConfig.icon;
    const user = typeof order.user === 'object' ? order.user : null;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center gap-4">
                    <Link href="/admin/orders">
                        <Button variant="ghost" size="sm">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Voltar
                        </Button>
                    </Link>
                    <div>
                        <div className="flex items-center gap-3">
                            <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
                                Pedido #{order.orderNumber}
                            </h1>
                            <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium ${statusConfig.color}`}>
                                <StatusIcon className="w-4 h-4" />
                                {statusConfig.label}
                            </span>
                        </div>
                        <p className="text-zinc-500 dark:text-zinc-400">
                            {formatDate(order.createdAt)}
                        </p>
                    </div>
                </div>
                <Button
                    className="bg-orange-500 hover:bg-orange-600"
                    onClick={() => setStatusModal(true)}
                >
                    Atualizar Status
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Order Items */}
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle>Itens do Pedido</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                {order.items?.map((item, index) => (
                                    <div
                                        key={index}
                                        className="flex gap-4 pb-4 border-b border-zinc-100 dark:border-zinc-700 last:border-0 last:pb-0"
                                    >
                                        <div className="w-16 h-16 bg-zinc-100 dark:bg-zinc-700 rounded-lg overflow-hidden relative flex-shrink-0">
                                            {item.image ? (
                                                <Image
                                                    src={item.image}
                                                    alt={item.name}
                                                    fill
                                                    className="object-cover"
                                                />
                                            ) : (
                                                <Package className="w-6 h-6 text-zinc-400 absolute inset-0 m-auto" />
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <h4 className="font-medium text-zinc-900 dark:text-white truncate">
                                                {item.name}
                                            </h4>
                                            <p className="text-sm text-zinc-500">
                                                Qtd: {item.quantity}
                                                {item.variant?.name && ` • ${item.variant.name}: ${item.variant.value}`}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-semibold text-zinc-900 dark:text-white">
                                                {formatCurrency(item.price * item.quantity)}
                                            </p>
                                            <p className="text-sm text-zinc-500">
                                                {formatCurrency(item.price)} cada
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Order Summary */}
                            <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-700 space-y-2">
                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-500">Subtotal</span>
                                    <span className="text-zinc-900 dark:text-white">
                                        {formatCurrency(order.subtotal || order.total)}
                                    </span>
                                </div>
                                {order.shipping && (
                                    <div className="flex justify-between text-sm">
                                        <span className="text-zinc-500">Frete</span>
                                        <span className="text-zinc-900 dark:text-white">
                                            {order.shipping.cost > 0 ? formatCurrency(order.shipping.cost) : 'Grátis'}
                                        </span>
                                    </div>
                                )}
                                {order.discount && order.discount.amount > 0 && (
                                    <div className="flex justify-between text-sm">
                                        <span className="text-zinc-500">Desconto</span>
                                        <span className="text-green-600">-{formatCurrency(order.discount.amount)}</span>
                                    </div>
                                )}
                                <div className="flex justify-between text-lg font-bold pt-2 border-t border-zinc-200 dark:border-zinc-700">
                                    <span className="text-zinc-900 dark:text-white">Total</span>
                                    <span className="text-orange-600">{formatCurrency(order.total)}</span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Timeline */}
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle>Histórico</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="relative">
                                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-zinc-200 dark:bg-zinc-700" />
                                <div className="space-y-6">
                                    {(order.statusHistory && order.statusHistory.length > 0) ? order.statusHistory.map((history, index) => {
                                        const config = getStatusConfig(history.status);
                                        const HistoryIcon = config.icon;
                                        return (
                                            <div key={index} className="relative flex gap-4 pl-10">
                                                <div className={`absolute left-2 w-5 h-5 rounded-full flex items-center justify-center ${config.color}`}>
                                                    <HistoryIcon className="w-3 h-3" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="font-medium text-zinc-900 dark:text-white">
                                                        {config.label}
                                                    </p>
                                                    {history.note && (
                                                        <p className="text-sm text-zinc-500 mt-1">
                                                            {history.note}
                                                        </p>
                                                    )}
                                                    <p className="text-xs text-zinc-400 mt-1">
                                                        {formatDate(history.date)}
                                                    </p>
                                                </div>
                                            </div>
                                        );
                                    }) : (
                                        <div className="relative flex gap-4 pl-10">
                                            <div className={`absolute left-2 w-5 h-5 rounded-full flex items-center justify-center ${statusConfig.color}`}>
                                                <StatusIcon className="w-3 h-3" />
                                            </div>
                                            <div className="flex-1">
                                                <p className="font-medium text-zinc-900 dark:text-white">
                                                    Pedido criado
                                                </p>
                                                <p className="text-xs text-zinc-400 mt-1">
                                                    {formatDate(order.createdAt)}
                                                </p>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Customer Info */}
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <User className="w-4 h-4" />
                                Cliente
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                            {user ? (
                                <>
                                    <div>
                                        <p className="font-medium text-zinc-900 dark:text-white">
                                            {user.name}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-zinc-500">
                                        <Mail className="w-4 h-4" />
                                        {user.email}
                                    </div>
                                    {user.phone && (
                                        <div className="flex items-center gap-2 text-sm text-zinc-500">
                                            <Phone className="w-4 h-4" />
                                            {user.phone}
                                        </div>
                                    )}
                                </>
                            ) : (
                                <p className="text-zinc-500">Informações não disponíveis</p>
                            )}
                        </CardContent>
                    </Card>

                    {/* Shipping Address */}
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                Endereço de Entrega
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {order.shippingAddress ? (
                                <div className="text-sm text-zinc-600 dark:text-zinc-400 space-y-1">
                                    <p className="font-medium text-zinc-900 dark:text-white">
                                        {order.shippingAddress.name}
                                    </p>
                                    <p>{order.shippingAddress.street}, {order.shippingAddress.number}</p>
                                    {order.shippingAddress.complement && (
                                        <p>{order.shippingAddress.complement}</p>
                                    )}
                                    <p>{order.shippingAddress.neighborhood}</p>
                                    <p>{order.shippingAddress.city}, {order.shippingAddress.province}</p>
                                    {order.shippingAddress.phone && (
                                        <p className="flex items-center gap-1 mt-2">
                                            <Phone className="w-3 h-3" />
                                            {order.shippingAddress.phone}
                                        </p>
                                    )}
                                </div>
                            ) : (
                                <p className="text-zinc-500 text-sm">Endereço não disponível</p>
                            )}
                        </CardContent>
                    </Card>

                    {/* Payment Info */}
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <CreditCard className="w-4 h-4" />
                                Pagamento
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            {order.paymentDetails ? (
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-sm text-zinc-500">Método</span>
                                        <span className="text-sm font-medium text-zinc-900 dark:text-white capitalize">
                                            {order.paymentMethod?.replace('_', ' ') || 'N/A'}
                                        </span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-sm text-zinc-500">Status</span>
                                        <span className={`text-sm font-medium ${order.paymentStatus === 'paid'
                                            ? 'text-green-600'
                                            : order.paymentStatus === 'pending'
                                                ? 'text-yellow-600'
                                                : 'text-red-600'
                                            }`}>
                                            {order.paymentStatus === 'paid' ? 'Pago' :
                                                order.paymentStatus === 'pending' ? 'Pendente' : 'Falhou'}
                                        </span>
                                    </div>
                                </div>
                            ) : (
                                <p className="text-zinc-500 text-sm">Informações de pagamento não disponíveis</p>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Status Update Modal */}
            <Dialog open={statusModal} onOpenChange={setStatusModal}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Atualizar Status do Pedido</DialogTitle>
                        <DialogDescription>
                            Altere o status do pedido #{order.orderNumber}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                        <div>
                            <Label>Novo Status</Label>
                            <Select value={newStatus} onValueChange={setNewStatus}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    {ORDER_STATUSES.map((status) => {
                                        const Icon = status.icon;
                                        return (
                                            <SelectItem key={status.value} value={status.value}>
                                                <div className="flex items-center gap-2">
                                                    <Icon className="w-4 h-4" />
                                                    {status.label}
                                                </div>
                                            </SelectItem>
                                        );
                                    })}
                                </SelectContent>
                            </Select>
                            <p className="text-xs text-zinc-500 mt-1">
                                {ORDER_STATUSES.find(s => s.value === newStatus)?.description}
                            </p>
                        </div>
                        <div>
                            <Label>Notas (opcional)</Label>
                            <Textarea
                                value={statusNotes}
                                onChange={(e) => setStatusNotes(e.target.value)}
                                placeholder="Adicione notas sobre esta atualização..."
                                rows={3}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setStatusModal(false)}>
                            Cancelar
                        </Button>
                        <Button
                            className="bg-orange-500 hover:bg-orange-600"
                            onClick={handleUpdateStatus}
                            disabled={updating || newStatus === order.status}
                        >
                            {updating && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
                            Atualizar
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
