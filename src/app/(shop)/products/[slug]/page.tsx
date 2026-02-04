'use client';

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ShoppingCart,
    Heart,
    Share2,
    Star,
    Minus,
    Plus,
    Truck,
    ShieldCheck,
    RotateCcw,
    Package,
    ChevronLeft,
    ChevronRight,
    Loader2,
    ZoomIn
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useCartStore } from '@/stores/cart-store';
import { formatCurrency, cn } from '@/lib/utils';
import { Product, ProductVariant } from '@/types';
import { toast } from 'sonner';
import api from '@/lib/api';

export default function ProductDetailPage() {
    const params = useParams();
    const slug = params.slug as string;

    const [product, setProduct] = useState<Product | null>(null);
    const [loading, setLoading] = useState(true);
    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedVariant, setSelectedVariant] = useState<ProductVariant | null>(null);
    const [quantity, setQuantity] = useState(1);
    const [isAddingToCart, setIsAddingToCart] = useState(false);
    const [isWishlisted, setIsWishlisted] = useState(false);
    const [zoomedImage, setZoomedImage] = useState(false);

    const { addItem, openCart } = useCartStore();

    useEffect(() => {
        const fetchProduct = async () => {
            setLoading(true);
            try {
                const response = await api.get(`/products/${slug}`);
                setProduct(response.data.data.product);

                if (response.data.data.product?.variants?.length > 0) {
                    setSelectedVariant(response.data.data.product.variants[0]);
                }
            } catch (error) {
                console.error('Error fetching product:', error);
                toast.error('Erro ao carregar produto');
            } finally {
                setLoading(false);
            }
        };

        if (slug) {
            fetchProduct();
        }
    }, [slug]);

    const handleAddToCart = async () => {
        if (!product) return;

        setIsAddingToCart(true);
        try {
            await addItem(
                product._id,
                quantity,
                selectedVariant ? {
                    name: selectedVariant.name,
                    value: selectedVariant.value
                } : undefined
            );
            toast.success('Adicionado ao carrinho!');
            openCart();
        } catch (error) {
            toast.error('Erro ao adicionar ao carrinho');
        } finally {
            setIsAddingToCart(false);
        }
    };

    const handleShare = async () => {
        if (navigator.share) {
            try {
                await navigator.share({
                    title: product?.name,
                    text: product?.shortDescription,
                    url: window.location.href
                });
            } catch (error) {
                console.log('Error sharing:', error);
            }
        } else {
            await navigator.clipboard.writeText(window.location.href);
            toast.success('Link copiado!');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin" />
            </div>
        );
    }

    if (!product) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center">
                <Package className="w-16 h-16 text-muted-foreground mb-4" />
                <h1 className="text-2xl font-bold mb-2">Produto não encontrado</h1>
                <p className="text-muted-foreground mb-4">
                    O produto que procura não existe ou foi removido.
                </p>
                <Button asChild>
                    <Link href="/products">Ver Produtos</Link>
                </Button>
            </div>
        );
    }

    const images = product.images.length > 0
        ? product.images
        : [{ url: '/placeholder.jpg', alt: product.name, isPrimary: true }];

    const currentPrice = selectedVariant?.price || product.price;
    const originalPrice = product.originalPrice;
    const hasDiscount = originalPrice && originalPrice > currentPrice;
    const discountPercentage = hasDiscount
        ? Math.round(((originalPrice - currentPrice) / originalPrice) * 100)
        : 0;

    const isOutOfStock = product.stock?.trackStock && product.stock.quantity === 0;
    const isLowStock = product.stock?.trackStock &&
        product.stock.quantity > 0 &&
        product.stock.quantity <= product.stock.minStock;

    return (
        <div className="min-h-screen bg-background pt-28">
            {/* Breadcrumb */}
            <div className="border-b">
                <div className="container max-w-6xl mx-auto px-4 py-3">
                    <nav className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Link href="/" className="hover:text-foreground">Início</Link>
                        <span>/</span>
                        <Link href="/products" className="hover:text-foreground">Produtos</Link>
                        <span>/</span>
                        <span className="text-foreground truncate">{product.name}</span>
                    </nav>
                </div>
            </div>

            <div className="container max-w-6xl mx-auto px-4 py-8">
                <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
                    {/* Image Gallery */}
                    <div className="space-y-4">
                        <div
                            className="relative aspect-square rounded-2xl overflow-hidden bg-muted cursor-zoom-in group"
                            onClick={() => setZoomedImage(true)}
                        >
                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={selectedImage}
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute inset-0"
                                >
                                    {images[selectedImage]?.url ? (
                                        <Image
                                            src={images[selectedImage].url}
                                            alt={images[selectedImage].alt || product.name}
                                            fill
                                            className="object-cover"
                                            priority
                                        />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <Package className="w-24 h-24 text-muted-foreground" />
                                        </div>
                                    )}
                                </motion.div>
                            </AnimatePresence>

                            <div className="absolute top-4 left-4 flex flex-col gap-2">
                                {hasDiscount && (
                                    <Badge className="bg-red-500">{discountPercentage}% OFF</Badge>
                                )}
                                {product.isFeatured && (
                                    <Badge className="bg-amber-500">Destaque</Badge>
                                )}
                                {isOutOfStock && (
                                    <Badge variant="secondary">Esgotado</Badge>
                                )}
                                {isLowStock && (
                                    <Badge className="bg-amber-500/80">Últimas unidades</Badge>
                                )}
                            </div>

                            <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                                <div className="p-2 rounded-full bg-background/80 backdrop-blur-sm">
                                    <ZoomIn className="w-5 h-5" />
                                </div>
                            </div>

                            {images.length > 1 && (
                                <>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="absolute left-2 top-1/2 -translate-y-1/2 bg-background/80"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedImage(prev => prev === 0 ? images.length - 1 : prev - 1);
                                        }}
                                    >
                                        <ChevronLeft className="w-5 h-5" />
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="absolute right-2 top-1/2 -translate-y-1/2 bg-background/80"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            setSelectedImage(prev => prev === images.length - 1 ? 0 : prev + 1);
                                        }}
                                    >
                                        <ChevronRight className="w-5 h-5" />
                                    </Button>
                                </>
                            )}
                        </div>

                        {images.length > 1 && (
                            <div className="flex gap-2 overflow-x-auto pb-2">
                                {images.map((image, index) => (
                                    <button
                                        key={index}
                                        onClick={() => setSelectedImage(index)}
                                        className={cn(
                                            'relative w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all',
                                            selectedImage === index
                                                ? 'border-primary'
                                                : 'border-transparent hover:border-primary/50'
                                        )}
                                    >
                                        {image.url ? (
                                            <Image
                                                src={image.url}
                                                alt={`${product.name} - ${index + 1}`}
                                                fill
                                                className="object-cover"
                                            />
                                        ) : (
                                            <div className="w-full h-full bg-muted flex items-center justify-center">
                                                <Package className="w-6 h-6 text-muted-foreground" />
                                            </div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Product Info */}
                    <div className="space-y-6">
                        <div>
                            {product.brand && (
                                <p className="text-sm text-muted-foreground mb-1">{product.brand}</p>
                            )}
                            <h1 className="text-3xl font-bold">{product.name}</h1>

                            {product.rating.count > 0 && (
                                <div className="flex items-center gap-2 mt-2">
                                    <div className="flex items-center gap-1">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                className={cn(
                                                    'w-4 h-4',
                                                    i < Math.round(product.rating.average)
                                                        ? 'text-amber-500 fill-amber-500'
                                                        : 'text-muted'
                                                )}
                                            />
                                        ))}
                                    </div>
                                    <span className="text-sm text-muted-foreground">
                                        ({product.rating.count} avaliações)
                                    </span>
                                </div>
                            )}
                        </div>

                        <div className="space-y-1">
                            <div className="flex items-center gap-3">
                                <span className="text-4xl font-bold text-primary">
                                    {formatCurrency(currentPrice)}
                                </span>
                                {hasDiscount && (
                                    <span className="text-xl text-muted-foreground line-through">
                                        {formatCurrency(originalPrice)}
                                    </span>
                                )}
                            </div>
                            <p className="text-sm text-muted-foreground">
                                ou até 12x de {formatCurrency(currentPrice / 12)} via Stripe
                            </p>
                        </div>

                        <Separator />

                        {product.shortDescription && (
                            <p className="text-muted-foreground">{product.shortDescription}</p>
                        )}

                        {product.variants.length > 0 && (
                            <div className="space-y-3">
                                <h3 className="font-medium">Opção</h3>
                                <div className="flex flex-wrap gap-2">
                                    {product.variants.map((variant) => {
                                        const isSelected = selectedVariant?.value === variant.value;
                                        const isAvailable = variant.stock > 0;

                                        return (
                                            <button
                                                key={variant.value}
                                                onClick={() => isAvailable && setSelectedVariant(variant)}
                                                disabled={!isAvailable}
                                                className={cn(
                                                    'px-4 py-2 rounded-lg border-2 font-medium transition-all',
                                                    isSelected && 'border-primary bg-primary/10',
                                                    !isSelected && isAvailable && 'border-border hover:border-primary/50',
                                                    !isAvailable && 'border-border opacity-50 cursor-not-allowed line-through'
                                                )}
                                            >
                                                {variant.value}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        <div className="space-y-3">
                            <h3 className="font-medium">Quantidade</h3>
                            <div className="flex items-center gap-4">
                                <div className="flex items-center border rounded-lg">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => setQuantity(q => Math.max(1, q - 1))}
                                        disabled={quantity <= 1}
                                    >
                                        <Minus className="w-4 h-4" />
                                    </Button>
                                    <span className="w-12 text-center font-medium">{quantity}</span>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => setQuantity(q => q + 1)}
                                        disabled={isOutOfStock}
                                    >
                                        <Plus className="w-4 h-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <Button
                                className="flex-1 bg-gradient-to-r from-primary to-primary/80"
                                size="lg"
                                onClick={handleAddToCart}
                                disabled={isOutOfStock || isAddingToCart}
                            >
                                {isAddingToCart ? (
                                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                                ) : (
                                    <ShoppingCart className="w-5 h-5 mr-2" />
                                )}
                                {isOutOfStock ? 'Esgotado' : 'Adicionar ao Carrinho'}
                            </Button>
                            <Button
                                variant="outline"
                                size="lg"
                                onClick={() => {
                                    setIsWishlisted(!isWishlisted);
                                    toast.success(isWishlisted ? 'Removido dos favoritos' : 'Adicionado aos favoritos');
                                }}
                            >
                                <Heart className={cn('w-5 h-5', isWishlisted && 'fill-red-500 text-red-500')} />
                            </Button>
                            <Button variant="outline" size="lg" onClick={handleShare}>
                                <Share2 className="w-5 h-5" />
                            </Button>
                        </div>

                        <div className="grid grid-cols-3 gap-4 pt-4">
                            <div className="text-center p-4 rounded-xl bg-muted/50">
                                <Truck className="w-6 h-6 mx-auto mb-2 text-primary" />
                                <p className="text-xs font-medium">Entrega em todo Angola</p>
                            </div>
                            <div className="text-center p-4 rounded-xl bg-muted/50">
                                <ShieldCheck className="w-6 h-6 mx-auto mb-2 text-primary" />
                                <p className="text-xs font-medium">Compra Segura</p>
                            </div>
                            <div className="text-center p-4 rounded-xl bg-muted/50">
                                <RotateCcw className="w-6 h-6 mx-auto mb-2 text-primary" />
                                <p className="text-xs font-medium">7 dias para troca</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <div className="mt-12">
                    <Tabs defaultValue="description" className="w-full">
                        <TabsList className="w-full justify-start">
                            <TabsTrigger value="description">Descrição</TabsTrigger>
                            <TabsTrigger value="specs">Especificações</TabsTrigger>
                            <TabsTrigger value="reviews">Avaliações ({product.rating.count})</TabsTrigger>
                        </TabsList>

                        <TabsContent value="description" className="mt-6">
                            <p>{product.description || 'Sem descrição disponível.'}</p>
                        </TabsContent>

                        <TabsContent value="specs" className="mt-6">
                            <div className="grid sm:grid-cols-2 gap-4">
                                {product.attributes.length > 0 ? (
                                    product.attributes.map((attr, index) => (
                                        <div key={index} className="flex justify-between p-4 rounded-lg bg-muted/50">
                                            <span className="text-muted-foreground">{attr.name}</span>
                                            <span className="font-medium">{attr.value}</span>
                                        </div>
                                    ))
                                ) : (
                                    <p className="text-muted-foreground">Sem especificações disponíveis.</p>
                                )}
                            </div>
                        </TabsContent>

                        <TabsContent value="reviews" className="mt-6">
                            <div className="text-center py-12">
                                <Star className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
                                <p className="text-muted-foreground">Este produto ainda não tem avaliações.</p>
                            </div>
                        </TabsContent>
                    </Tabs>
                </div>
            </div>

            {/* Zoomed Image Modal */}
            <AnimatePresence>
                {zoomedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm flex items-center justify-center p-4"
                        onClick={() => setZoomedImage(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9 }}
                            animate={{ scale: 1 }}
                            exit={{ scale: 0.9 }}
                            className="relative max-w-4xl max-h-[90vh] w-full aspect-square"
                        >
                            {images[selectedImage]?.url && (
                                <Image
                                    src={images[selectedImage].url}
                                    alt={product.name}
                                    fill
                                    className="object-contain"
                                />
                            )}
                            <Button
                                variant="ghost"
                                size="icon"
                                className="absolute top-4 right-4"
                                onClick={() => setZoomedImage(false)}
                            >
                                ✕
                            </Button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
