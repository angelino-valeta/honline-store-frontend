'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Product } from '@/types';
import { formatCurrency, calculateDiscount } from '@/lib/utils';
import { useCartStore } from '@/stores/cart-store';

interface ProductCardProps {
    product: Product;
    index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
    const { addItemLocal } = useCartStore();

    const primaryImage = product.primaryImage || product.images?.[0]?.url;
    const discount = product.originalPrice
        ? calculateDiscount(product.originalPrice, product.price)
        : 0;

    const handleAddToCart = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        addItemLocal(product, 1);
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
        >
            <Card className="group relative overflow-hidden border-0 bg-white dark:bg-zinc-900 shadow-md hover:shadow-xl transition-all duration-300">
                {/* Badges */}
                <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
                    {discount > 0 && (
                        <Badge className="bg-gradient-to-r from-red-500 to-pink-500 border-0 text-white">
                            -{discount}%
                        </Badge>
                    )}
                    {product.isFeatured && (
                        <Badge className="bg-gradient-to-r from-amber-500 to-orange-500 border-0 text-white">
                            Destaque
                        </Badge>
                    )}
                    {!product.inStock && (
                        <Badge variant="secondary">Esgotado</Badge>
                    )}
                </div>

                {/* Quick Actions */}
                <div className="absolute top-3 right-3 z-10 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                        <Button
                            variant="secondary"
                            size="icon"
                            className="h-9 w-9 rounded-full bg-white/90 dark:bg-zinc-800/90 backdrop-blur shadow-lg"
                        >
                            <Heart className="h-4 w-4" />
                        </Button>
                    </motion.div>
                    <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                        <Button
                            variant="secondary"
                            size="icon"
                            className="h-9 w-9 rounded-full bg-white/90 dark:bg-zinc-800/90 backdrop-blur shadow-lg"
                            asChild
                        >
                            <Link href={`/products/${product.slug}`}>
                                <Eye className="h-4 w-4" />
                            </Link>
                        </Button>
                    </motion.div>
                </div>

                {/* Image */}
                <Link href={`/products/${product.slug}`}>
                    <div className="relative aspect-square overflow-hidden bg-zinc-100 dark:bg-zinc-800">
                        {primaryImage ? (
                            <Image
                                src={primaryImage}
                                alt={product.name}
                                fill
                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center">
                                <ShoppingCart className="h-16 w-16 text-zinc-300" />
                            </div>
                        )}

                        {/* Overlay on hover */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                </Link>

                <CardContent className="p-4">
                    {/* Category */}
                    {product.category && (
                        <p className="text-xs text-violet-600 dark:text-violet-400 font-medium mb-1">
                            {typeof product.category === 'object' ? product.category.name : ''}
                        </p>
                    )}

                    {/* Name */}
                    <Link href={`/products/${product.slug}`}>
                        <h3 className="font-semibold text-sm line-clamp-2 hover:text-violet-600 transition-colors mb-2">
                            {product.name}
                        </h3>
                    </Link>

                    {/* Rating */}
                    {product.rating && product.rating.count > 0 && (
                        <div className="flex items-center space-x-1 mb-2">
                            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                            <span className="text-sm font-medium">{product.rating.average.toFixed(1)}</span>
                            <span className="text-xs text-muted-foreground">({product.rating.count})</span>
                        </div>
                    )}

                    {/* Price */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <span className="text-lg font-bold text-violet-600">
                                {formatCurrency(product.price)}
                            </span>
                            {product.originalPrice && product.originalPrice > product.price && (
                                <span className="text-sm text-muted-foreground line-through">
                                    {formatCurrency(product.originalPrice)}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Add to Cart Button */}
                    <Button
                        onClick={handleAddToCart}
                        disabled={!product.inStock}
                        className="w-full mt-3 bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                        <ShoppingCart className="mr-2 h-4 w-4" />
                        Adicionar
                    </Button>
                </CardContent>
            </Card>
        </motion.div>
    );
}
