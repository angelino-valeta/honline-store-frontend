'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ShoppingCart,
    Trash2,
    Plus,
    Minus,
    ArrowRight,
    ArrowLeft,
    Tag,
    ShieldCheck,
    Truck,
    Package
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { useCartStore } from '@/stores/cart-store';
import { formatCurrency, calculateShipping, cn } from '@/lib/utils';
import { CartItem } from '@/types';
import { toast } from 'sonner';

export default function CartPage() {
    const {
        cart,
        updateQuantity,
        removeItem,
        isOpen,
        closeCart,
        getSubtotal,
        getItemCount
    } = useCartStore();

    const items = cart?.items || [];
    const subtotal = getSubtotal();
    const totalItems = getItemCount();

    const [couponCode, setCouponCode] = useState('');
    const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discount: number } | null>(null);
    const [isUpdating, setIsUpdating] = useState<string | null>(null);

    // Close cart sheet when on this page
    useEffect(() => {
        if (isOpen) closeCart();
    }, [isOpen, closeCart]);

    // Calculate totals (default to Luanda zone)
    const shipping = calculateShipping('LUA', subtotal);
    const discount = appliedCoupon?.discount || 0;
    const total = subtotal + shipping.cost - discount;

    const handleQuantityChange = async (productId: string, newQuantity: number) => {
        if (newQuantity < 1) return;
        setIsUpdating(productId);
        try {
            await updateQuantity(productId, newQuantity);
        } catch (error) {
            toast.error('Erro ao actualizar quantidade');
        } finally {
            setIsUpdating(null);
        }
    };

    const handleRemoveItem = async (productId: string) => {
        try {
            await removeItem(productId);
            toast.success('Produto removido do carrinho');
        } catch (error) {
            toast.error('Erro ao remover produto');
        }
    };

    const handleApplyCoupon = () => {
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

    if (items.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center py-16">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-center"
                >
                    <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-muted flex items-center justify-center">
                        <ShoppingCart className="w-12 h-12 text-muted-foreground" />
                    </div>
                    <h1 className="text-2xl font-bold mb-2">O seu carrinho está vazio</h1>
                    <p className="text-muted-foreground mb-6">
                        Adicione produtos para começar a comprar
                    </p>
                    <Button asChild>
                        <Link href="/products">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Continuar a Comprar
                        </Link>
                    </Button>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-background to-muted/30 pt-28 py-8">
            <div className="container max-w-6xl mx-auto px-4">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold mb-2">
                        <ShoppingCart className="w-8 h-8 inline-block mr-2" />
                        Carrinho de Compras
                    </h1>
                    <p className="text-muted-foreground">
                        {totalItems} {totalItems === 1 ? 'item' : 'itens'} no carrinho
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {/* Cart Items */}
                    <div className="lg:col-span-2 space-y-4">
                        <AnimatePresence mode="popLayout">
                            {items.map((item) => (
                                <motion.div
                                    key={item.product._id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, x: -100 }}
                                    className="group"
                                >
                                    <Card className={cn(
                                        'overflow-hidden transition-shadow',
                                        isUpdating === item.product._id && 'opacity-60'
                                    )}>
                                        <CardContent className="p-4">
                                            <div className="flex gap-4">
                                                {/* Product Image */}
                                                <Link
                                                    href={`/products/${item.product.slug}`}
                                                    className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-lg overflow-hidden bg-muted flex-shrink-0"
                                                >
                                                    {item.product.primaryImage ? (
                                                        <Image
                                                            src={item.product.primaryImage}
                                                            alt={item.product.name}
                                                            fill
                                                            className="object-cover"
                                                        />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center">
                                                            <Package className="w-8 h-8 text-muted-foreground" />
                                                        </div>
                                                    )}
                                                    {item.product.originalPrice && item.product.originalPrice > item.product.price && (
                                                        <Badge className="absolute top-2 left-2 bg-red-500">
                                                            -{Math.round(((item.product.originalPrice - item.product.price) / item.product.originalPrice) * 100)}%
                                                        </Badge>
                                                    )}
                                                </Link>

                                                {/* Product Info */}
                                                <div className="flex-1 min-w-0">
                                                    <Link
                                                        href={`/products/${item.product.slug}`}
                                                        className="hover:text-primary transition-colors"
                                                    >
                                                        <h3 className="font-semibold text-lg truncate">
                                                            {item.product.name}
                                                        </h3>
                                                    </Link>

                                                    {item.variant && (
                                                        <p className="text-sm text-muted-foreground">
                                                            {item.variant.name}: {item.variant.value}
                                                        </p>
                                                    )}

                                                    <div className="flex items-center gap-2 mt-1">
                                                        <span className="font-bold text-lg">
                                                            {formatCurrency(item.price)}
                                                        </span>
                                                        {item.product.originalPrice && item.product.originalPrice > item.price && (
                                                            <span className="text-sm text-muted-foreground line-through">
                                                                {formatCurrency(item.product.originalPrice)}
                                                            </span>
                                                        )}
                                                    </div>

                                                    {/* Mobile quantity controls */}
                                                    <div className="flex items-center justify-between mt-4 sm:hidden">
                                                        <div className="flex items-center gap-2">
                                                            <Button
                                                                variant="outline"
                                                                size="icon"
                                                                className="h-8 w-8"
                                                                onClick={() => handleQuantityChange(item.product._id, item.quantity - 1)}
                                                                disabled={item.quantity <= 1 || isUpdating === item.product._id}
                                                            >
                                                                <Minus className="w-3 h-3" />
                                                            </Button>
                                                            <span className="w-8 text-center font-medium">
                                                                {item.quantity}
                                                            </span>
                                                            <Button
                                                                variant="outline"
                                                                size="icon"
                                                                className="h-8 w-8"
                                                                onClick={() => handleQuantityChange(item.product._id, item.quantity + 1)}
                                                                disabled={isUpdating === item.product._id}
                                                            >
                                                                <Plus className="w-3 h-3" />
                                                            </Button>
                                                        </div>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            className="h-8 w-8 text-destructive hover:text-destructive"
                                                            onClick={() => handleRemoveItem(item.product._id)}
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </Button>
                                                    </div>
                                                </div>

                                                {/* Desktop quantity controls */}
                                                <div className="hidden sm:flex flex-col items-end justify-between">
                                                    <Button
                                                        variant="ghost"
                                                        size="icon"
                                                        className="h-8 w-8 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                                                        onClick={() => handleRemoveItem(item._id)}
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </Button>

                                                    <div className="flex items-center gap-2">
                                                        <Button
                                                            variant="outline"
                                                            size="icon"
                                                            className="h-8 w-8"
                                                            onClick={() => handleQuantityChange(item._id, item.quantity - 1)}
                                                            disabled={item.quantity <= 1 || isUpdating === item._id}
                                                        >
                                                            <Minus className="w-3 h-3" />
                                                        </Button>
                                                        <span className="w-8 text-center font-medium">
                                                            {item.quantity}
                                                        </span>
                                                        <Button
                                                            variant="outline"
                                                            size="icon"
                                                            className="h-8 w-8"
                                                            onClick={() => handleQuantityChange(item._id, item.quantity + 1)}
                                                            disabled={isUpdating === item._id}
                                                        >
                                                            <Plus className="w-3 h-3" />
                                                        </Button>
                                                    </div>

                                                    <p className="font-bold text-lg">
                                                        {formatCurrency(item.price * item.quantity)}
                                                    </p>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </AnimatePresence>

                        {/* Continue Shopping */}
                        <Button variant="outline" asChild className="w-full sm:w-auto">
                            <Link href="/products">
                                <ArrowLeft className="w-4 h-4 mr-2" />
                                Continuar a Comprar
                            </Link>
                        </Button>
                    </div>

                    {/* Order Summary */}
                    <div className="lg:col-span-1">
                        <Card className="sticky top-24">
                            <CardHeader>
                                <CardTitle>Resumo do Pedido</CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                {/* Coupon */}
                                {!appliedCoupon ? (
                                    <div className="flex gap-2">
                                        <div className="relative flex-1">
                                            <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                                            <Input
                                                placeholder="Cupão de desconto"
                                                value={couponCode}
                                                onChange={(e) => setCouponCode(e.target.value)}
                                                className="pl-10"
                                            />
                                        </div>
                                        <Button variant="outline" onClick={handleApplyCoupon}>
                                            Aplicar
                                        </Button>
                                    </div>
                                ) : (
                                    <div className="flex items-center justify-between p-3 rounded-lg bg-green-500/10 border border-green-500/20">
                                        <div className="flex items-center gap-2">
                                            <Tag className="w-4 h-4 text-green-500" />
                                            <span className="font-medium text-green-500">{appliedCoupon.code}</span>
                                        </div>
                                        <Button
                                            variant="ghost"
                                            size="sm"
                                            onClick={() => {
                                                setAppliedCoupon(null);
                                                setCouponCode('');
                                            }}
                                            className="text-muted-foreground hover:text-destructive"
                                        >
                                            Remover
                                        </Button>
                                    </div>
                                )}

                                <Separator />

                                {/* Totals */}
                                <div className="space-y-2">
                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Subtotal</span>
                                        <span>{formatCurrency(subtotal)}</span>
                                    </div>

                                    <div className="flex justify-between">
                                        <span className="text-muted-foreground">Frete estimado</span>
                                        {shipping.freeShipping ? (
                                            <span className="text-green-500">Grátis</span>
                                        ) : (
                                            <span>{formatCurrency(shipping.cost)}</span>
                                        )}
                                    </div>

                                    {appliedCoupon && (
                                        <div className="flex justify-between text-green-500">
                                            <span>Desconto</span>
                                            <span>-{formatCurrency(appliedCoupon.discount)}</span>
                                        </div>
                                    )}
                                </div>

                                <Separator />

                                <div className="flex justify-between text-xl font-bold">
                                    <span>Total</span>
                                    <span>{formatCurrency(total)}</span>
                                </div>

                                <Button asChild className="w-full bg-gradient-to-r from-primary to-primary/80" size="lg">
                                    <Link href="/checkout">
                                        Finalizar Compra
                                        <ArrowRight className="w-4 h-4 ml-2" />
                                    </Link>
                                </Button>

                                {/* Trust badges */}
                                <div className="pt-4 space-y-3">
                                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                        <ShieldCheck className="w-5 h-5 text-green-500" />
                                        <span>Compra 100% segura</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                        <Truck className="w-5 h-5 text-blue-500" />
                                        <span>Entrega em todo Angola</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                                        <Tag className="w-5 h-5 text-amber-500" />
                                        <span>Frete grátis acima de {formatCurrency(50000)}</span>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
