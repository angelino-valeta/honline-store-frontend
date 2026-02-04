'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Heart,
    ShoppingCart,
    Trash2,
    ArrowLeft,
    Share2,
    Grid3X3,
    LayoutList,
    SortAsc,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useCartStore } from '@/stores/cart-store';
import { formatCurrency } from '@/lib/utils';
import { toast } from 'sonner';

const wishlistItems = [
    {
        id: '1',
        name: 'Nike Air Zoom Pegasus 41',
        slug: 'nike-air-zoom-pegasus-41',
        price: 45000,
        originalPrice: 55000,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
        inStock: true,
        addedAt: '2026-01-28',
    },
    {
        id: '2',
        name: 'Adidas Ultraboost 23',
        slug: 'adidas-ultraboost-23',
        price: 52000,
        image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400',
        inStock: true,
        addedAt: '2026-01-25',
    },
    {
        id: '3',
        name: 'Ténis Basquetebol Air Max',
        slug: 'tenis-basquetebol-air-max',
        price: 42000,
        image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400',
        inStock: false,
        addedAt: '2026-01-20',
    },
    {
        id: '4',
        name: 'Camisola Dry-Fit Pro',
        slug: 'camisola-dry-fit-pro',
        price: 8500,
        originalPrice: 12000,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
        inStock: true,
        addedAt: '2026-01-18',
    },
];

export default function WishlistPage() {
    const [items, setItems] = useState(wishlistItems);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [sortBy, setSortBy] = useState('recent');
    const { addItemLocal } = useCartStore();

    const removeItem = (id: string) => {
        setItems(items.filter(item => item.id !== id));
        toast.success('Removido da lista de desejos');
    };

    const addToCart = (item: typeof wishlistItems[0]) => {
        addItemLocal(item as any, 1);
        toast.success('Adicionado ao carrinho!');
    };

    const sortedItems = [...items].sort((a, b) => {
        switch (sortBy) {
            case 'price-low':
                return a.price - b.price;
            case 'price-high':
                return b.price - a.price;
            case 'recent':
            default:
                return new Date(b.addedAt).getTime() - new Date(a.addedAt).getTime();
        }
    });

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-28 pt-28 py-8 px-4 sm:px-6 lg:px-8">
            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <Link href="/account" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-4">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Voltar à Conta
                    </Link>
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold flex items-center gap-3">
                                <Heart className="h-8 w-8 text-red-500 fill-red-500" />
                                Lista de Desejos
                            </h1>
                            <p className="text-muted-foreground">{items.length} produtos guardados</p>
                        </div>
                        <Button variant="outline" className="hidden sm:flex">
                            <Share2 className="h-4 w-4 mr-2" />
                            Partilhar Lista
                        </Button>
                    </div>
                </motion.div>

                {/* Controls */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="flex items-center justify-between mb-6 bg-white dark:bg-zinc-900 rounded-xl p-4 shadow-sm"
                >
                    <Select value={sortBy} onValueChange={setSortBy}>
                        <SelectTrigger className="w-48">
                            <SortAsc className="h-4 w-4 mr-2" />
                            <SelectValue placeholder="Ordenar por" />
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="recent">Mais Recentes</SelectItem>
                            <SelectItem value="price-low">Menor Preço</SelectItem>
                            <SelectItem value="price-high">Maior Preço</SelectItem>
                        </SelectContent>
                    </Select>

                    <div className="flex items-center border rounded-lg p-1">
                        <Button
                            variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setViewMode('grid')}
                        >
                            <Grid3X3 className="h-4 w-4" />
                        </Button>
                        <Button
                            variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                            size="icon"
                            className="h-8 w-8"
                            onClick={() => setViewMode('list')}
                        >
                            <LayoutList className="h-4 w-4" />
                        </Button>
                    </div>
                </motion.div>

                {/* Items Grid/List */}
                {items.length > 0 ? (
                    <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6' : 'space-y-4'}>
                        <AnimatePresence>
                            {sortedItems.map((item, index) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9 }}
                                    transition={{ delay: index * 0.05 }}
                                >
                                    {viewMode === 'grid' ? (
                                        <Card className="group border-0 shadow-lg hover:shadow-xl transition-all overflow-hidden">
                                            <div className="relative aspect-square overflow-hidden bg-zinc-100">
                                                <Image
                                                    src={item.image}
                                                    alt={item.name}
                                                    fill
                                                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                                                />
                                                {!item.inStock && (
                                                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                                        <Badge variant="secondary">Esgotado</Badge>
                                                    </div>
                                                )}
                                                {item.originalPrice && (
                                                    <Badge className="absolute top-3 left-3 bg-red-500 border-0">
                                                        -{Math.round((1 - item.price / item.originalPrice) * 100)}%
                                                    </Badge>
                                                )}
                                                <button
                                                    onClick={() => removeItem(item.id)}
                                                    className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 flex items-center justify-center hover:bg-red-100 transition-colors"
                                                >
                                                    <Trash2 className="h-4 w-4 text-red-500" />
                                                </button>
                                            </div>
                                            <CardContent className="p-4">
                                                <Link href={`/products/${item.slug}`}>
                                                    <h3 className="font-semibold hover:text-violet-600 transition-colors line-clamp-2 mb-2">
                                                        {item.name}
                                                    </h3>
                                                </Link>
                                                <div className="flex items-center gap-2 mb-4">
                                                    <span className="text-lg font-bold text-violet-600">
                                                        {formatCurrency(item.price)}
                                                    </span>
                                                    {item.originalPrice && (
                                                        <span className="text-sm text-muted-foreground line-through">
                                                            {formatCurrency(item.originalPrice)}
                                                        </span>
                                                    )}
                                                </div>
                                                <Button
                                                    onClick={() => addToCart(item)}
                                                    disabled={!item.inStock}
                                                    className="w-full bg-violet-600 hover:bg-violet-700"
                                                >
                                                    <ShoppingCart className="h-4 w-4 mr-2" />
                                                    Adicionar ao Carrinho
                                                </Button>
                                            </CardContent>
                                        </Card>
                                    ) : (
                                        <Card className="border-0 shadow-lg">
                                            <CardContent className="flex items-center gap-4 p-4">
                                                <div className="w-24 h-24 rounded-xl overflow-hidden bg-zinc-100 shrink-0">
                                                    <Image
                                                        src={item.image}
                                                        alt={item.name}
                                                        width={96}
                                                        height={96}
                                                        className="w-full h-full object-cover"
                                                    />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <Link href={`/products/${item.slug}`}>
                                                        <h3 className="font-semibold hover:text-violet-600 transition-colors">
                                                            {item.name}
                                                        </h3>
                                                    </Link>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <span className="font-bold text-violet-600">
                                                            {formatCurrency(item.price)}
                                                        </span>
                                                        {item.originalPrice && (
                                                            <span className="text-sm text-muted-foreground line-through">
                                                                {formatCurrency(item.originalPrice)}
                                                            </span>
                                                        )}
                                                    </div>
                                                    {!item.inStock && (
                                                        <Badge variant="secondary" className="mt-2">Esgotado</Badge>
                                                    )}
                                                </div>
                                                <div className="flex items-center gap-2">
                                                    <Button
                                                        onClick={() => addToCart(item)}
                                                        disabled={!item.inStock}
                                                        size="sm"
                                                        className="bg-violet-600 hover:bg-violet-700"
                                                    >
                                                        <ShoppingCart className="h-4 w-4" />
                                                    </Button>
                                                    <Button
                                                        variant="outline"
                                                        size="sm"
                                                        onClick={() => removeItem(item.id)}
                                                        className="text-red-500 hover:text-red-600 hover:bg-red-50"
                                                    >
                                                        <Trash2 className="h-4 w-4" />
                                                    </Button>
                                                </div>
                                            </CardContent>
                                        </Card>
                                    )}
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                ) : (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-16"
                    >
                        <Heart className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-xl font-semibold mb-2">A sua lista está vazia</h3>
                        <p className="text-muted-foreground mb-6">
                            Adicione produtos à sua lista de desejos para encontrá-los facilmente depois
                        </p>
                        <Button asChild>
                            <Link href="/products">Explorar Produtos</Link>
                        </Button>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
