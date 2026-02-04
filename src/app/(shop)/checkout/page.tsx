'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
    MapPin,
    Truck,
    CreditCard,
    ShoppingBag,
    ChevronRight,
    ChevronLeft,
    Check,
    AlertCircle,
    Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useCartStore } from '@/stores/cart-store';
import { useAuthStore } from '@/stores/auth-store';
import { PaymentMethodSelector } from '@/components/checkout/payment-methods';
import { MulticaixaPayment } from '@/components/checkout/multicaixa-payment';
import { MobileMoneyPayment } from '@/components/checkout/mobile-money-payment';
import { BankTransferPayment } from '@/components/checkout/bank-transfer-payment';
import {
    formatCurrency,
    calculateShipping,
    cn,
    formatAngolanPhone,
    validateAngolanPhone
} from '@/lib/utils';
import { toast } from 'sonner';
import {
    PaymentMethod,
    ShippingAddress,
    ANGOLAN_PROVINCES,
    SHIPPING_ZONES
} from '@/types';
import api from '@/lib/api';

const steps = [
    { id: 'address', title: 'Endereço', icon: MapPin },
    { id: 'shipping', title: 'Entrega', icon: Truck },
    { id: 'payment', title: 'Pagamento', icon: CreditCard },
    { id: 'review', title: 'Revisão', icon: ShoppingBag }
];

export default function CheckoutPage() {
    const router = useRouter();
    const { cart, clearCart, getSubtotal, getItemCount } = useCartStore();
    const { user, isAuthenticated } = useAuthStore();

    const items = cart?.items || [];
    const subtotal = getSubtotal();
    const totalItems = getItemCount();

    const [currentStep, setCurrentStep] = useState(0);
    const [isProcessing, setIsProcessing] = useState(false);
    const [orderId, setOrderId] = useState<string | null>(null);
    const [paymentData, setPaymentData] = useState<{
        reference?: string;
        ussdCode?: string;
        instructions?: string[];
        bankDetails?: any;
        expiresAt?: string;
        clientSecret?: string;
    } | null>(null);

    // Form state
    const [shippingAddress, setShippingAddress] = useState<ShippingAddress>({
        name: user?.name || '',
        street: '',
        number: '',
        complement: '',
        neighborhood: '',
        city: '',
        province: 'LUA',
        country: 'Angola',
        phone: user?.phone || ''
    });
    const [shippingMethod, setShippingMethod] = useState<'standard' | 'express'>('standard');
    const [paymentMethod, setPaymentMethod] = useState<PaymentMethod | null>(null);
    const [notes, setNotes] = useState('');
    const [couponCode, setCouponCode] = useState('');
    const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);

    // Calculate totals
    const shipping = calculateShipping(shippingAddress.province, subtotal);
    const shippingCost = shippingMethod === 'express' ? shipping.cost * 1.5 : shipping.cost;
    const discount = appliedCoupon?.discount || 0;
    const total = subtotal + shippingCost - discount;

    // Redirect if cart is empty
    useEffect(() => {
        if (items.length === 0 && !orderId) {
            router.push('/cart');
        }
    }, [items, router, orderId]);

    // Redirect to login if not authenticated
    useEffect(() => {
        if (!isAuthenticated) {
            toast.error('Faça login para continuar');
            router.push('/login?redirect=/checkout');
        }
    }, [isAuthenticated, router]);

    const handleAddressChange = (field: keyof ShippingAddress, value: string) => {
        setShippingAddress(prev => ({ ...prev, [field]: value }));
    };

    const validateAddress = (): boolean => {
        const required = ['name', 'street', 'number', 'neighborhood', 'city', 'province'] as const;
        for (const field of required) {
            if (!shippingAddress[field]) {
                toast.error(`Por favor preencha o campo ${field}`);
                return false;
            }
        }
        if (shippingAddress.phone && !validateAngolanPhone(shippingAddress.phone)) {
            toast.error('Número de telefone inválido');
            return false;
        }
        return true;
    };

    const handleApplyCoupon = async () => {
        if (!couponCode) return;

        // Simulate coupon validation
        const validCoupons: Record<string, number> = {
            'BEMVINDO10': subtotal * 0.10,
            'DESCONTO20': 10000,
            'CASSILO15': subtotal * 0.15
        };

        const discountAmount = validCoupons[couponCode.toUpperCase()];
        if (discountAmount) {
            setAppliedCoupon({ code: couponCode.toUpperCase(), discount: discountAmount });
            toast.success('Cupão aplicado com sucesso!');
        } else {
            toast.error('Cupão inválido ou expirado');
        }
    };

    const handleNextStep = () => {
        if (currentStep === 0 && !validateAddress()) return;
        if (currentStep === 2 && !paymentMethod) {
            toast.error('Seleccione um método de pagamento');
            return;
        }
        setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));
    };

    const handlePrevStep = () => {
        setCurrentStep(prev => Math.max(prev - 1, 0));
    };

    const handleCreateOrder = async () => {
        if (!paymentMethod) {
            toast.error('Seleccione um método de pagamento');
            return;
        }

        setIsProcessing(true);

        try {
            // Create order
            const orderResponse = await api.post('/orders', {
                items: items.map(item => ({
                    product: item.product._id,
                    quantity: item.quantity,
                    variant: item.variant
                })),
                shippingAddress,
                paymentMethod,
                notes,
                couponCode: appliedCoupon?.code
            });

            const order = orderResponse.data.data.order;
            setOrderId(order._id);

            // Create payment based on method
            let paymentResponse;

            switch (paymentMethod) {
                case 'multicaixa':
                    paymentResponse = await api.post('/payments/multicaixa/create', {
                        orderId: order._id,
                        phone: shippingAddress.phone
                    });
                    setPaymentData(paymentResponse.data.data);
                    break;

                case 'unitel_money':
                case 'africell_money':
                    paymentResponse = await api.post('/payments/mobile-money/create', {
                        orderId: order._id,
                        phone: shippingAddress.phone,
                        provider: paymentMethod === 'unitel_money' ? 'UNITEL' : 'AFRICELL'
                    });
                    setPaymentData({
                        ...paymentResponse.data.data,
                        instructions: paymentResponse.data.data.instructions
                    });
                    break;

                case 'bank_transfer':
                    paymentResponse = await api.post('/payments/bank-transfer/create', {
                        orderId: order._id
                    });
                    setPaymentData(paymentResponse.data.data);
                    break;

                case 'stripe':
                    paymentResponse = await api.post('/payments/stripe/create-intent', {
                        orderId: order._id,
                        currency: 'USD'
                    });
                    setPaymentData({
                        clientSecret: paymentResponse.data.data.clientSecret
                    });
                    break;
            }

            // Move to payment step
            setCurrentStep(4); // Payment processing step
            toast.success('Pedido criado! Complete o pagamento.');

        } catch (error: any) {
            console.error('Error creating order:', error);
            toast.error(error.response?.data?.error || 'Erro ao criar pedido');
        } finally {
            setIsProcessing(false);
        }
    };

    const handlePaymentConfirmed = () => {
        clearCart();
        toast.success('Pagamento confirmado! Obrigado pela sua compra.');
        router.push(`/orders/${orderId}/success`);
    };

    const handlePaymentExpired = () => {
        toast.error('O tempo para pagamento expirou. Por favor tente novamente.');
        setOrderId(null);
        setPaymentData(null);
        setCurrentStep(2);
    };

    if (!isAuthenticated || items.length === 0 && !orderId) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin" />
            </div>
        );
    }

    // Payment processing step
    if (currentStep === 4 && paymentData) {
        return (
            <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 pt-28 pb-8">
                <div className="container max-w-xl mx-auto px-4">
                    <Card>
                        <CardHeader>
                            <CardTitle className="text-center">Complete o Pagamento</CardTitle>
                        </CardHeader>
                        <CardContent>
                            {paymentMethod === 'multicaixa' && paymentData.reference && (
                                <MulticaixaPayment
                                    reference={paymentData.reference}
                                    amount={total}
                                    ussdCode={paymentData.ussdCode || ''}
                                    expiresAt={paymentData.expiresAt || ''}
                                    onPaymentConfirmed={handlePaymentConfirmed}
                                    onExpired={handlePaymentExpired}
                                />
                            )}

                            {(paymentMethod === 'unitel_money' || paymentMethod === 'africell_money') && paymentData.reference && (
                                <MobileMoneyPayment
                                    reference={paymentData.reference}
                                    amount={total}
                                    provider={paymentMethod === 'unitel_money' ? 'Unitel' : 'Africell'}
                                    instructions={paymentData.instructions || []}
                                    expiresAt={paymentData.expiresAt || ''}
                                    onPaymentConfirmed={handlePaymentConfirmed}
                                    onExpired={handlePaymentExpired}
                                />
                            )}

                            {paymentMethod === 'bank_transfer' && paymentData.reference && paymentData.bankDetails && (
                                <BankTransferPayment
                                    reference={paymentData.reference}
                                    amount={total}
                                    bankDetails={paymentData.bankDetails}
                                    expiresAt={paymentData.expiresAt || ''}
                                />
                            )}

                            {paymentMethod === 'stripe' && paymentData.clientSecret && (
                                <div className="text-center py-8">
                                    <p className="text-muted-foreground">
                                        Redirecionando para pagamento com cartão...
                                    </p>
                                    {/* In production, integrate with Stripe Elements */}
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 pt-28 pb-8">
            <div className="container max-w-6xl mx-auto px-4">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold mb-2">Finalizar Compra</h1>
                    <p className="text-muted-foreground">
                        Complete os passos abaixo para finalizar o seu pedido
                    </p>
                </div>

                {/* Progress Steps */}
                <div className="mb-8">
                    <div className="flex items-center justify-between">
                        {steps.map((step, index) => {
                            const Icon = step.icon;
                            const isCompleted = index < currentStep;
                            const isCurrent = index === currentStep;

                            return (
                                <div key={step.id} className="flex items-center">
                                    <div className="flex flex-col items-center">
                                        <div
                                            className={cn(
                                                'w-10 h-10 rounded-full flex items-center justify-center transition-colors',
                                                isCompleted && 'bg-primary text-primary-foreground',
                                                isCurrent && 'bg-primary/20 text-primary border-2 border-primary',
                                                !isCompleted && !isCurrent && 'bg-muted text-muted-foreground'
                                            )}
                                        >
                                            {isCompleted ? (
                                                <Check className="w-5 h-5" />
                                            ) : (
                                                <Icon className="w-5 h-5" />
                                            )}
                                        </div>
                                        <span className={cn(
                                            'text-sm mt-2 hidden sm:block',
                                            isCurrent ? 'font-medium' : 'text-muted-foreground'
                                        )}>
                                            {step.title}
                                        </span>
                                    </div>
                                    {index < steps.length - 1 && (
                                        <div className={cn(
                                            'w-12 sm:w-24 h-0.5 mx-2',
                                            isCompleted ? 'bg-primary' : 'bg-muted'
                                        )} />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2">
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={currentStep}
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                transition={{ duration: 0.3 }}
                            >
                                {/* Step 1: Address */}
                                {currentStep === 0 && (
                                    <Card>
                                        <CardHeader>
                                            <CardTitle>Endereço de Entrega</CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <div className="grid sm:grid-cols-2 gap-4">
                                                <div className="sm:col-span-2">
                                                    <Label htmlFor="name">Nome Completo *</Label>
                                                    <Input
                                                        id="name"
                                                        value={shippingAddress.name}
                                                        onChange={(e) => handleAddressChange('name', e.target.value)}
                                                        placeholder="O seu nome completo"
                                                    />
                                                </div>

                                                <div className="sm:col-span-2">
                                                    <Label htmlFor="street">Rua/Avenida *</Label>
                                                    <Input
                                                        id="street"
                                                        value={shippingAddress.street}
                                                        onChange={(e) => handleAddressChange('street', e.target.value)}
                                                        placeholder="Nome da rua ou avenida"
                                                    />
                                                </div>

                                                <div>
                                                    <Label htmlFor="number">Número *</Label>
                                                    <Input
                                                        id="number"
                                                        value={shippingAddress.number}
                                                        onChange={(e) => handleAddressChange('number', e.target.value)}
                                                        placeholder="Nº"
                                                    />
                                                </div>

                                                <div>
                                                    <Label htmlFor="complement">Complemento</Label>
                                                    <Input
                                                        id="complement"
                                                        value={shippingAddress.complement}
                                                        onChange={(e) => handleAddressChange('complement', e.target.value)}
                                                        placeholder="Apt, Andar, etc."
                                                    />
                                                </div>

                                                <div>
                                                    <Label htmlFor="neighborhood">Bairro *</Label>
                                                    <Input
                                                        id="neighborhood"
                                                        value={shippingAddress.neighborhood}
                                                        onChange={(e) => handleAddressChange('neighborhood', e.target.value)}
                                                        placeholder="Nome do bairro"
                                                    />
                                                </div>

                                                <div>
                                                    <Label htmlFor="city">Cidade *</Label>
                                                    <Input
                                                        id="city"
                                                        value={shippingAddress.city}
                                                        onChange={(e) => handleAddressChange('city', e.target.value)}
                                                        placeholder="Cidade"
                                                    />
                                                </div>

                                                <div>
                                                    <Label htmlFor="province">Província *</Label>
                                                    <Select
                                                        value={shippingAddress.province}
                                                        onValueChange={(value) => handleAddressChange('province', value)}
                                                    >
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Seleccione a província" />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            {ANGOLAN_PROVINCES.map((province) => (
                                                                <SelectItem key={province.code} value={province.code}>
                                                                    {province.name}
                                                                </SelectItem>
                                                            ))}
                                                        </SelectContent>
                                                    </Select>
                                                </div>

                                                <div>
                                                    <Label htmlFor="phone">Telefone</Label>
                                                    <Input
                                                        id="phone"
                                                        type="tel"
                                                        value={shippingAddress.phone}
                                                        onChange={(e) => handleAddressChange('phone', e.target.value)}
                                                        placeholder="+244 9XX XXX XXX"
                                                    />
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                )}

                                {/* Step 2: Shipping */}
                                {currentStep === 1 && (
                                    <Card>
                                        <CardHeader>
                                            <CardTitle>Método de Entrega</CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-4">
                                            <div
                                                onClick={() => setShippingMethod('standard')}
                                                className={cn(
                                                    'p-4 rounded-xl border-2 cursor-pointer transition-all',
                                                    shippingMethod === 'standard'
                                                        ? 'border-primary bg-primary/5'
                                                        : 'border-border hover:border-primary/50'
                                                )}
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <p className="font-medium">Entrega Padrão</p>
                                                        <p className="text-sm text-muted-foreground">
                                                            {shipping.zone?.estimatedDays || '5-7 dias'}
                                                        </p>
                                                    </div>
                                                    <div className="text-right">
                                                        {shipping.freeShipping ? (
                                                            <Badge variant="secondary" className="bg-green-500/10 text-green-500">
                                                                Grátis
                                                            </Badge>
                                                        ) : (
                                                            <p className="font-medium">{formatCurrency(shipping.cost)}</p>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <div
                                                onClick={() => setShippingMethod('express')}
                                                className={cn(
                                                    'p-4 rounded-xl border-2 cursor-pointer transition-all',
                                                    shippingMethod === 'express'
                                                        ? 'border-primary bg-primary/5'
                                                        : 'border-border hover:border-primary/50'
                                                )}
                                            >
                                                <div className="flex items-center justify-between">
                                                    <div>
                                                        <p className="font-medium">Entrega Expresso</p>
                                                        <p className="text-sm text-muted-foreground">1-3 dias</p>
                                                    </div>
                                                    <p className="font-medium">{formatCurrency(shipping.cost * 1.5)}</p>
                                                </div>
                                            </div>

                                            {shipping.zone && (
                                                <div className="p-4 rounded-lg bg-muted/50 text-sm">
                                                    <p className="font-medium mb-1">{shipping.zone.name}</p>
                                                    <p className="text-muted-foreground">
                                                        Frete grátis em compras acima de {formatCurrency(shipping.zone.freeAbove)}
                                                    </p>
                                                </div>
                                            )}
                                        </CardContent>
                                    </Card>
                                )}

                                {/* Step 3: Payment */}
                                {currentStep === 2 && (
                                    <Card>
                                        <CardHeader>
                                            <CardTitle>Método de Pagamento</CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <PaymentMethodSelector
                                                selectedMethod={paymentMethod}
                                                onSelect={setPaymentMethod}
                                                currency="AOA"
                                            />
                                        </CardContent>
                                    </Card>
                                )}

                                {/* Step 4: Review */}
                                {currentStep === 3 && (
                                    <Card>
                                        <CardHeader>
                                            <CardTitle>Revisão do Pedido</CardTitle>
                                        </CardHeader>
                                        <CardContent className="space-y-6">
                                            {/* Items */}
                                            <div>
                                                <h4 className="font-medium mb-3">Itens ({totalItems})</h4>
                                                <div className="space-y-3">
                                                    {items.map((item) => (
                                                        <div key={item._id} className="flex gap-4">
                                                            <div className="w-16 h-16 rounded-lg bg-muted" />
                                                            <div className="flex-1">
                                                                <p className="font-medium">{item.product.name}</p>
                                                                <p className="text-sm text-muted-foreground">
                                                                    Qtd: {item.quantity}
                                                                </p>
                                                            </div>
                                                            <p className="font-medium">
                                                                {formatCurrency(item.price * item.quantity)}
                                                            </p>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>

                                            <Separator />

                                            {/* Address */}
                                            <div>
                                                <h4 className="font-medium mb-2">Endereço de Entrega</h4>
                                                <p className="text-sm text-muted-foreground">
                                                    {shippingAddress.name}<br />
                                                    {shippingAddress.street}, {shippingAddress.number}
                                                    {shippingAddress.complement && `, ${shippingAddress.complement}`}<br />
                                                    {shippingAddress.neighborhood}, {shippingAddress.city}<br />
                                                    {ANGOLAN_PROVINCES.find(p => p.code === shippingAddress.province)?.name}, Angola
                                                </p>
                                            </div>

                                            <Separator />

                                            {/* Payment */}
                                            <div>
                                                <h4 className="font-medium mb-2">Pagamento</h4>
                                                <p className="text-sm text-muted-foreground">
                                                    {paymentMethod === 'multicaixa' && 'Multicaixa Express'}
                                                    {paymentMethod === 'unitel_money' && 'Unitel Money'}
                                                    {paymentMethod === 'africell_money' && 'Africell Money'}
                                                    {paymentMethod === 'bank_transfer' && 'Transferência Bancária'}
                                                    {paymentMethod === 'stripe' && 'Cartão Internacional'}
                                                </p>
                                            </div>

                                            {/* Notes */}
                                            <div>
                                                <Label htmlFor="notes">Observações (opcional)</Label>
                                                <Textarea
                                                    id="notes"
                                                    value={notes}
                                                    onChange={(e) => setNotes(e.target.value)}
                                                    placeholder="Instruções especiais para entrega..."
                                                    className="mt-1"
                                                />
                                            </div>
                                        </CardContent>
                                    </Card>
                                )}
                            </motion.div>
                        </AnimatePresence>

                        {/* Navigation */}
                        <div className="flex justify-between mt-6">
                            <Button
                                variant="outline"
                                onClick={handlePrevStep}
                                disabled={currentStep === 0}
                            >
                                <ChevronLeft className="w-4 h-4 mr-2" />
                                Voltar
                            </Button>

                            {currentStep < 3 ? (
                                <Button onClick={handleNextStep}>
                                    Continuar
                                    <ChevronRight className="w-4 h-4 ml-2" />
                                </Button>
                            ) : (
                                <Button
                                    onClick={handleCreateOrder}
                                    disabled={isProcessing}
                                    className="bg-gradient-to-r from-primary to-primary/80"
                                >
                                    {isProcessing ? (
                                        <>
                                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                            A processar...
                                        </>
                                    ) : (
                                        <>
                                            Confirmar Pedido
                                            <ChevronRight className="w-4 h-4 ml-2" />
                                        </>
                                    )}
                                </Button>
                            )}
                        </div>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <Card className="sticky top-24">
                            <CardHeader>
                                <CardTitle>Resumo do Pedido</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Subtotal ({totalItems} itens)</span>
                                    <span>{formatCurrency(subtotal)}</span>
                                </div>

                                <div className="flex justify-between">
                                    <span className="text-muted-foreground">Frete</span>
                                    {shipping.freeShipping ? (
                                        <span className="text-green-500">Grátis</span>
                                    ) : (
                                        <span>{formatCurrency(shippingCost)}</span>
                                    )}
                                </div>

                                {appliedCoupon && (
                                    <div className="flex justify-between text-green-500">
                                        <span>Desconto ({appliedCoupon.code})</span>
                                        <span>-{formatCurrency(appliedCoupon.discount)}</span>
                                    </div>
                                )}

                                <Separator />

                                <div className="flex justify-between text-lg font-bold">
                                    <span>Total</span>
                                    <span>{formatCurrency(total)}</span>
                                </div>

                                {/* Coupon */}
                                {!appliedCoupon && (
                                    <div className="flex gap-2">
                                        <Input
                                            placeholder="Cupão de desconto"
                                            value={couponCode}
                                            onChange={(e) => setCouponCode(e.target.value)}
                                        />
                                        <Button variant="outline" onClick={handleApplyCoupon}>
                                            Aplicar
                                        </Button>
                                    </div>
                                )}

                                {/* Security Badge */}
                                <div className="flex items-center gap-2 p-3 rounded-lg bg-green-500/10 text-green-600 text-sm">
                                    <Check className="w-4 h-4" />
                                    <span>Compra 100% segura</span>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
