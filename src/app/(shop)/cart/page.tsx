'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Minus, Plus, Trash2, ArrowRight, ArrowLeft, Tag, Truck, Shield, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCartStore } from '@/stores/cart-store';
import { formatCurrency } from '@/lib/utils';

export default function CartPage() {
    const { cart, updateQuantity, removeItem, isLoading } = useCartStore();
    const [couponCode, setCouponCode] = useState('');
    const [couponApplied, setCouponApplied] = useState(false);

    const items = cart?.items || [];
    const subtotal = cart?.subtotal || 0;
    const shipping = subtotal >= 299 ? 0 : 29.90;
    const discount = couponApplied ? subtotal * 0.1 : 0;
    const total = subtotal + shipping - discount;

    const handleApplyCoupon = () => {
        if (couponCode.toLowerCase() === 'primeira10') setCouponApplied(true);
    };

    if (items.length === 0) {
        return (
            <div className="min-h-[60vh] flex flex-col items-center justify-center p-8 text-center">
                <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="w-32 h-32 rounded-full bg-zinc-100 flex items-center justify-center mb-6">
                    <ShoppingBag className="h-16 w-16 text-zinc-400" />
                </motion.div>
                <h1 className="text-2xl font-bold mb-2">Seu carrinho está vazio</h1>
                <p className="text-muted-foreground mb-8">Explore nossa loja e encontre produtos incríveis!</p>
                <Button size="lg" className="bg-gradient-to-r from-violet-500 to-purple-600" asChild>
                    <Link href="/products">Explorar Produtos<ArrowRight className="ml-2 h-5 w-5" /></Link>
                </Button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
            <div className="max-w-7xl mx-auto px-4 py-8">
                <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-8">
                    <Link href="/" className="hover:text-violet-600">Início</Link>
                    <ChevronRight className="h-4 w-4" />
                    <span className="text-foreground font-medium">Carrinho</span>
                </nav>
                <h1 className="text-3xl font-bold mb-8">Carrinho de Compras</h1>
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2 space-y-4">
                        <AnimatePresence mode="popLayout">
                            {items.map((item) => (
                                <motion.div key={item._id} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, x: -100 }}>
                                    <Card>
                                        <CardContent className="p-6">
                                            <div className="flex space-x-6">
                                                <div className="relative w-28 h-28 rounded-xl overflow-hidden bg-zinc-100 shrink-0">
                                                    {item.product.primaryImage || item.product.images?.[0]?.url ? (
                                                        <Image src={item.product.primaryImage || item.product.images[0].url} alt={item.product.name} fill className="object-cover" />
                                                    ) : (
                                                        <div className="w-full h-full flex items-center justify-center"><ShoppingBag className="h-10 w-10 text-zinc-400" /></div>
                                                    )}
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <div className="flex justify-between">
                                                        <div>
                                                            <Link href={`/products/${item.product.slug}`} className="font-semibold hover:text-violet-600">{item.product.name}</Link>
                                                            {item.variant && <p className="text-sm text-muted-foreground mt-1">{item.variant.name}: {item.variant.value}</p>}
                                                        </div>
                                                        <Button variant="ghost" size="icon" className="text-red-500 hover:text-red-600" onClick={() => removeItem(item.product._id, item.variant)} disabled={isLoading}><Trash2 className="h-5 w-5" /></Button>
                                                    </div>
                                                    <div className="flex items-center justify-between mt-4">
                                                        <div className="flex items-center space-x-3">
                                                            <Button variant="outline" size="icon" className="h-9 w-9" disabled={isLoading || item.quantity <= 1} onClick={() => updateQuantity(item.product._id, item.quantity - 1, item.variant)}><Minus className="h-4 w-4" /></Button>
                                                            <span className="w-8 text-center font-medium">{item.quantity}</span>
                                                            <Button variant="outline" size="icon" className="h-9 w-9" disabled={isLoading} onClick={() => updateQuantity(item.product._id, item.quantity + 1, item.variant)}><Plus className="h-4 w-4" /></Button>
                                                        </div>
                                                        <div className="text-right">
                                                            <span className="text-lg font-bold text-violet-600">{formatCurrency(item.price * item.quantity)}</span>
                                                            {item.quantity > 1 && <p className="text-sm text-muted-foreground">{formatCurrency(item.price)} cada</p>}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        <Button variant="ghost" asChild className="mt-4"><Link href="/products"><ArrowLeft className="mr-2 h-4 w-4" />Continuar Comprando</Link></Button>
                    </div>
                    <div className="space-y-4">
                        <Card className="sticky top-24">
                            <CardHeader><CardTitle>Resumo do Pedido</CardTitle></CardHeader>
                            <CardContent className="space-y-4">
                                <div>
                                    <label className="text-sm font-medium mb-2 block">Cupom de Desconto</label>
                                    <div className="flex space-x-2">
                                        <div className="relative flex-1"><Tag className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" /><Input placeholder="Digite o cupom" value={couponCode} onChange={(e) => setCouponCode(e.target.value)} className="pl-10" disabled={couponApplied} /></div>
                                        <Button variant="outline" onClick={handleApplyCoupon} disabled={couponApplied || !couponCode}>Aplicar</Button>
                                    </div>
                                    {couponApplied && <p className="text-sm text-emerald-600 mt-2">🎉 Cupom aplicado! 10% de desconto</p>}
                                </div>
                                <Separator />
                                <div className="space-y-3">
                                    <div className="flex justify-between text-sm"><span className="text-muted-foreground">Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
                                    <div className="flex justify-between text-sm"><span className="text-muted-foreground">Frete</span>{shipping === 0 ? <span className="text-emerald-600 font-medium">Grátis</span> : <span>{formatCurrency(shipping)}</span>}</div>
                                    {discount > 0 && <div className="flex justify-between text-sm"><span className="text-muted-foreground">Desconto</span><span className="text-emerald-600">-{formatCurrency(discount)}</span></div>}
                                    <Separator />
                                    <div className="flex justify-between"><span className="font-semibold">Total</span><span className="text-2xl font-bold text-violet-600">{formatCurrency(total)}</span></div>
                                </div>
                                <Button size="lg" className="w-full bg-gradient-to-r from-violet-500 to-purple-600 h-14 text-lg" asChild><Link href="/checkout">Finalizar Compra<ArrowRight className="ml-2 h-5 w-5" /></Link></Button>
                                <div className="space-y-3 pt-4">
                                    <div className="flex items-center space-x-3 text-sm text-muted-foreground"><Truck className="h-5 w-5 text-violet-500" /><span>Frete grátis acima de R$ 299</span></div>
                                    <div className="flex items-center space-x-3 text-sm text-muted-foreground"><Shield className="h-5 w-5 text-violet-500" /><span>Compra segura e protegida</span></div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
