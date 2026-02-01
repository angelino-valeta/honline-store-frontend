'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useCartStore } from '@/stores/cart-store';
import { formatCurrency } from '@/lib/utils';

export function CartSheet() {
    const { cart, isOpen, closeCart, updateQuantity, removeItem, isLoading } = useCartStore();

    const items = cart?.items || [];
    const subtotal = cart?.subtotal || 0;
    const itemCount = cart?.totalItems || 0;

    return (
        <Sheet open={isOpen} onOpenChange={(open) => !open && closeCart()}>
            <SheetContent className="w-full sm:max-w-lg flex flex-col p-0">
                <SheetHeader className="px-6 py-4 border-b">
                    <div className="flex items-center justify-between">
                        <SheetTitle className="flex items-center space-x-2">
                            <ShoppingBag className="h-5 w-5" />
                            <span>Carrinho</span>
                            {itemCount > 0 && (
                                <span className="text-sm text-muted-foreground">({itemCount} itens)</span>
                            )}
                        </SheetTitle>
                        <Button variant="ghost" size="icon" onClick={closeCart}>
                            <X className="h-5 w-5" />
                        </Button>
                    </div>
                </SheetHeader>

                {items.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
                        <motion.div
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="w-24 h-24 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center mb-4"
                        >
                            <ShoppingBag className="h-12 w-12 text-zinc-400" />
                        </motion.div>
                        <h3 className="text-lg font-semibold mb-2">Seu carrinho está vazio</h3>
                        <p className="text-sm text-muted-foreground mb-6">
                            Adicione produtos para começar suas compras
                        </p>
                        <Button
                            onClick={closeCart}
                            asChild
                            className="bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700"
                        >
                            <Link href="/products">
                                Explorar Produtos
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                ) : (
                    <>
                        <ScrollArea className="flex-1">
                            <div className="p-6 space-y-4">
                                <AnimatePresence mode="popLayout">
                                    {items.map((item) => (
                                        <motion.div
                                            key={item._id}
                                            layout
                                            initial={{ opacity: 0, x: 20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            exit={{ opacity: 0, x: -20 }}
                                            className="flex space-x-4 p-4 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl"
                                        >
                                            {/* Product Image */}
                                            <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-zinc-100 dark:bg-zinc-700 shrink-0">
                                                {item.product.primaryImage || item.product.images?.[0]?.url ? (
                                                    <Image
                                                        src={item.product.primaryImage || item.product.images[0].url}
                                                        alt={item.product.name}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center">
                                                        <ShoppingBag className="h-8 w-8 text-zinc-400" />
                                                    </div>
                                                )}
                                            </div>

                                            {/* Product Info */}
                                            <div className="flex-1 min-w-0">
                                                <Link
                                                    href={`/products/${item.product.slug}`}
                                                    onClick={closeCart}
                                                    className="font-medium text-sm hover:text-violet-600 line-clamp-2"
                                                >
                                                    {item.product.name}
                                                </Link>
                                                {item.variant && (
                                                    <p className="text-xs text-muted-foreground mt-1">
                                                        {item.variant.name}: {item.variant.value}
                                                    </p>
                                                )}
                                                <div className="flex items-center justify-between mt-2">
                                                    <span className="font-semibold text-violet-600">
                                                        {formatCurrency(item.price)}
                                                    </span>

                                                    {/* Quantity Controls */}
                                                    <div className="flex items-center space-x-2">
                                                        <Button
                                                            variant="outline"
                                                            size="icon"
                                                            className="h-7 w-7"
                                                            disabled={isLoading || item.quantity <= 1}
                                                            onClick={() =>
                                                                updateQuantity(item.product._id, item.quantity - 1, item.variant)
                                                            }
                                                        >
                                                            <Minus className="h-3 w-3" />
                                                        </Button>
                                                        <span className="text-sm font-medium w-6 text-center">
                                                            {item.quantity}
                                                        </span>
                                                        <Button
                                                            variant="outline"
                                                            size="icon"
                                                            className="h-7 w-7"
                                                            disabled={isLoading}
                                                            onClick={() =>
                                                                updateQuantity(item.product._id, item.quantity + 1, item.variant)
                                                            }
                                                        >
                                                            <Plus className="h-3 w-3" />
                                                        </Button>
                                                        <Button
                                                            variant="ghost"
                                                            size="icon"
                                                            className="h-7 w-7 text-red-500 hover:text-red-600 hover:bg-red-50"
                                                            disabled={isLoading}
                                                            onClick={() => removeItem(item.product._id, item.variant)}
                                                        >
                                                            <Trash2 className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        </ScrollArea>

                        {/* Footer */}
                        <div className="border-t p-6 space-y-4">
                            <div className="space-y-2">
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Subtotal</span>
                                    <span className="font-medium">{formatCurrency(subtotal)}</span>
                                </div>
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-muted-foreground">Frete</span>
                                    <span className="text-emerald-600 font-medium">Calcular no checkout</span>
                                </div>
                                <Separator />
                                <div className="flex items-center justify-between">
                                    <span className="font-semibold">Total</span>
                                    <span className="text-xl font-bold text-violet-600">
                                        {formatCurrency(subtotal)}
                                    </span>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Button
                                    className="w-full bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 h-12 text-base"
                                    onClick={closeCart}
                                    asChild
                                >
                                    <Link href="/checkout">
                                        Finalizar Compra
                                        <ArrowRight className="ml-2 h-5 w-5" />
                                    </Link>
                                </Button>
                                <Button
                                    variant="outline"
                                    className="w-full"
                                    onClick={closeCart}
                                    asChild
                                >
                                    <Link href="/cart">Ver Carrinho Completo</Link>
                                </Button>
                            </div>
                        </div>
                    </>
                )}
            </SheetContent>
        </Sheet>
    );
}
