'use client';

import { useState, use } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
    ChevronLeft,
    ChevronRight,
    Heart,
    ShoppingCart,
    Star,
    Truck,
    Shield,
    RotateCcw,
    Check,
    Minus,
    Plus,
    Share2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card, CardContent } from '@/components/ui/card';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from '@/components/ui/carousel';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useCartStore } from '@/stores/cart-store';
import { formatCurrency, calculateDiscount } from '@/lib/utils';
import { ProductCard } from '@/components/products/product-card';
import { toast } from 'sonner';

// Mock product data - replace with API call
const mockProduct = {
    _id: '1',
    name: 'Nike Air Zoom Pegasus 41',
    slug: 'nike-air-zoom-pegasus-41',
    description: `O Nike Air Zoom Pegasus 41 continua a oferecer a resposta e durabilidade que tornaram o Pegasus um sucesso por quase 40 anos. Esta versão apresenta uma unidade Air Zoom recém-projetada e um sistema de amortecimento mais reativo.

Feito com pelo menos 20% de conteúdo reciclado por peso, este design mantém você correndo de forma sustentável sem sacrificar o desempenho.`,
    shortDescription: 'Tênis de corrida premium com tecnologia Air Zoom para máxima responsividade',
    sku: 'NAZ41-001',
    brand: 'Nike',
    price: 799.90,
    originalPrice: 999.90,
    images: [
        { url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800', alt: 'Vista frontal', isPrimary: true },
        { url: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800', alt: 'Vista lateral', isPrimary: false },
        { url: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800', alt: 'Vista superior', isPrimary: false },
        { url: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800', alt: 'Detalhe', isPrimary: false },
    ],
    variants: [
        { name: 'Tamanho', type: 'size', value: '38', stock: 5, price: 799.90 },
        { name: 'Tamanho', type: 'size', value: '39', stock: 8, price: 799.90 },
        { name: 'Tamanho', type: 'size', value: '40', stock: 12, price: 799.90 },
        { name: 'Tamanho', type: 'size', value: '41', stock: 6, price: 799.90 },
        { name: 'Tamanho', type: 'size', value: '42', stock: 10, price: 799.90 },
        { name: 'Tamanho', type: 'size', value: '43', stock: 3, price: 799.90 },
    ],
    stock: { quantity: 44, minStock: 5, maxStock: 100, trackStock: true },
    rating: { average: 4.8, count: 256 },
    isFeatured: true,
    inStock: true,
    category: { _id: '1', name: 'Running', slug: 'running' },
    attributes: [
        { name: 'Material', value: 'Mesh respirável' },
        { name: 'Solado', value: 'Borracha com Air Zoom' },
        { name: 'Peso', value: '283g' },
        { name: 'Drop', value: '10mm' },
    ],
    tags: ['running', 'corrida', 'nike', 'pegasus'],
};

const mockReviews = [
    { id: '1', user: { name: 'João S.' }, rating: 5, title: 'Excelente!', comment: 'Melhor tênis que já comprei para corrida.', date: '2026-01-15', isVerifiedPurchase: true },
    { id: '2', user: { name: 'Maria C.' }, rating: 4, title: 'Muito bom', comment: 'Confortável e leve, só achei um pouco caro.', date: '2026-01-10', isVerifiedPurchase: true },
    { id: '3', user: { name: 'Pedro L.' }, rating: 5, title: 'Vale cada centavo', comment: 'Já corri 3 maratonas com ele, perfeito!', date: '2026-01-05', isVerifiedPurchase: true },
];

const relatedProducts = [
    {
        _id: '2',
        name: 'Adidas Ultraboost 23',
        slug: 'adidas-ultraboost-23',
        price: 899.90,
        images: [{ url: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400', alt: 'Adidas Ultraboost', isPrimary: true }],
        rating: { average: 4.9, count: 189 },
        inStock: true,
        category: { _id: '1', name: 'Running', slug: 'running' },
    },
    {
        _id: '5',
        name: 'Short Running Performance',
        slug: 'short-running-performance',
        price: 129.90,
        images: [{ url: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400', alt: 'Short', isPrimary: true }],
        rating: { average: 4.5, count: 89 },
        inStock: true,
        category: { _id: '1', name: 'Running', slug: 'running' },
    },
];

type Props = {
    params: Promise<{ slug: string }>;
};

export default function ProductDetailPage({ params }: Props) {
    const { slug } = use(params);
    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedSize, setSelectedSize] = useState<string>('');
    const [quantity, setQuantity] = useState(1);
    const [isWishlisted, setIsWishlisted] = useState(false);
    const { addItemLocal } = useCartStore();

    const product = mockProduct; // Replace with API fetch using slug
    const discount = product.originalPrice
        ? calculateDiscount(product.originalPrice, product.price)
        : 0;

    const handleAddToCart = () => {
        if (!selectedSize) {
            toast.error('Por favor, selecione um tamanho');
            return;
        }
        addItemLocal(product as any, quantity, { name: 'Tamanho', value: selectedSize });
    };

    const handleBuyNow = () => {
        if (!selectedSize) {
            toast.error('Por favor, selecione um tamanho');
            return;
        }
        addItemLocal(product as any, quantity, { name: 'Tamanho', value: selectedSize });
        window.location.href = '/checkout';
    };

    return (
        <div className="min-h-screen bg-white dark:bg-zinc-950">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Breadcrumb */}
                <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-8">
                    <Link href="/" className="hover:text-violet-600">Início</Link>
                    <ChevronRight className="h-4 w-4" />
                    <Link href="/products" className="hover:text-violet-600">Produtos</Link>
                    <ChevronRight className="h-4 w-4" />
                    <Link href={`/products?category=${product.category.slug}`} className="hover:text-violet-600">
                        {product.category.name}
                    </Link>
                    <ChevronRight className="h-4 w-4" />
                    <span className="text-foreground font-medium">{product.name}</span>
                </nav>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                    {/* Product Images */}
                    <div className="space-y-4">
                        {/* Main Image */}
                        <motion.div
                            key={selectedImage}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="relative aspect-square rounded-2xl overflow-hidden bg-zinc-100 dark:bg-zinc-800"
                        >
                            <Image
                                src={product.images[selectedImage].url}
                                alt={product.images[selectedImage].alt || product.name}
                                fill
                                className="object-cover"
                                priority
                            />
                            {discount > 0 && (
                                <Badge className="absolute top-4 left-4 bg-gradient-to-r from-red-500 to-pink-500 border-0 text-white text-lg px-3 py-1">
                                    -{discount}%
                                </Badge>
                            )}
                            <Button
                                variant="secondary"
                                size="icon"
                                className="absolute top-4 right-4 rounded-full"
                                onClick={() => setIsWishlisted(!isWishlisted)}
                            >
                                <Heart className={`h-5 w-5 ${isWishlisted ? 'fill-red-500 text-red-500' : ''}`} />
                            </Button>
                        </motion.div>

                        {/* Thumbnails */}
                        <div className="flex gap-3 overflow-x-auto pb-2">
                            {product.images.map((image, index) => (
                                <button
                                    key={index}
                                    onClick={() => setSelectedImage(index)}
                                    className={`relative w-20 h-20 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${selectedImage === index
                                            ? 'border-violet-500 ring-2 ring-violet-500/20'
                                            : 'border-transparent hover:border-zinc-300'
                                        }`}
                                >
                                    <Image
                                        src={image.url}
                                        alt={image.alt || ''}
                                        fill
                                        className="object-cover"
                                    />
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div className="space-y-6">
                        {/* Title & Rating */}
                        <div>
                            <p className="text-sm text-violet-600 font-medium mb-1">{product.brand}</p>
                            <h1 className="text-3xl font-bold mb-3">{product.name}</h1>
                            <div className="flex items-center space-x-4">
                                <div className="flex items-center space-x-1">
                                    {Array.from({ length: 5 }).map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`h-5 w-5 ${i < Math.floor(product.rating.average)
                                                    ? 'fill-amber-400 text-amber-400'
                                                    : 'text-zinc-300'
                                                }`}
                                        />
                                    ))}
                                    <span className="ml-2 font-medium">{product.rating.average}</span>
                                </div>
                                <span className="text-muted-foreground">({product.rating.count} avaliações)</span>
                                <Button variant="ghost" size="sm">
                                    <Share2 className="h-4 w-4 mr-1" />
                                    Compartilhar
                                </Button>
                            </div>
                        </div>

                        {/* Price */}
                        <div className="flex items-baseline space-x-3">
                            <span className="text-4xl font-bold text-violet-600">
                                {formatCurrency(product.price)}
                            </span>
                            {product.originalPrice && product.originalPrice > product.price && (
                                <span className="text-xl text-muted-foreground line-through">
                                    {formatCurrency(product.originalPrice)}
                                </span>
                            )}
                        </div>

                        <p className="text-muted-foreground">{product.shortDescription}</p>

                        <Separator />

                        {/* Size Selection */}
                        <div>
                            <div className="flex items-center justify-between mb-3">
                                <Label className="text-base font-semibold">Tamanho</Label>
                                <Button variant="link" className="text-violet-600 p-0 h-auto">
                                    Guia de tamanhos
                                </Button>
                            </div>
                            <RadioGroup
                                value={selectedSize}
                                onValueChange={setSelectedSize}
                                className="flex flex-wrap gap-2"
                            >
                                {product.variants
                                    .filter((v) => v.type === 'size')
                                    .map((variant) => (
                                        <div key={variant.value}>
                                            <RadioGroupItem
                                                value={variant.value}
                                                id={`size-${variant.value}`}
                                                className="sr-only"
                                                disabled={variant.stock === 0}
                                            />
                                            <Label
                                                htmlFor={`size-${variant.value}`}
                                                className={`flex items-center justify-center w-14 h-14 rounded-lg border-2 cursor-pointer transition-all ${selectedSize === variant.value
                                                        ? 'border-violet-500 bg-violet-50 dark:bg-violet-950 text-violet-600'
                                                        : variant.stock === 0
                                                            ? 'border-zinc-200 bg-zinc-100 text-zinc-400 cursor-not-allowed'
                                                            : 'border-zinc-200 hover:border-violet-300'
                                                    }`}
                                            >
                                                {variant.value}
                                            </Label>
                                        </div>
                                    ))}
                            </RadioGroup>
                        </div>

                        {/* Quantity */}
                        <div>
                            <Label className="text-base font-semibold mb-3 block">Quantidade</Label>
                            <div className="flex items-center space-x-3">
                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                    disabled={quantity <= 1}
                                >
                                    <Minus className="h-4 w-4" />
                                </Button>
                                <span className="w-12 text-center text-lg font-medium">{quantity}</span>
                                <Button
                                    variant="outline"
                                    size="icon"
                                    onClick={() => setQuantity(quantity + 1)}
                                >
                                    <Plus className="h-4 w-4" />
                                </Button>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3">
                            <Button
                                size="lg"
                                className="flex-1 bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 h-14 text-lg"
                                onClick={handleAddToCart}
                            >
                                <ShoppingCart className="mr-2 h-5 w-5" />
                                Adicionar ao Carrinho
                            </Button>
                            <Button
                                size="lg"
                                variant="outline"
                                className="flex-1 h-14 text-lg border-violet-500 text-violet-600 hover:bg-violet-50"
                                onClick={handleBuyNow}
                            >
                                Comprar Agora
                            </Button>
                        </div>

                        {/* Features */}
                        <div className="grid grid-cols-3 gap-4 pt-4">
                            {[
                                { icon: Truck, text: 'Frete Grátis' },
                                { icon: Shield, text: 'Garantia 1 Ano' },
                                { icon: RotateCcw, text: 'Devolução 30 dias' },
                            ].map((feature) => (
                                <div
                                    key={feature.text}
                                    className="flex flex-col items-center text-center p-3 rounded-lg bg-zinc-50 dark:bg-zinc-900"
                                >
                                    <feature.icon className="h-6 w-6 text-violet-600 mb-2" />
                                    <span className="text-xs font-medium">{feature.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Tabs */}
                <Tabs defaultValue="description" className="mt-16">
                    <TabsList className="w-full justify-start border-b rounded-none h-auto p-0 bg-transparent">
                        {['description', 'specifications', 'reviews'].map((tab) => (
                            <TabsTrigger
                                key={tab}
                                value={tab}
                                className="rounded-none border-b-2 border-transparent data-[state=active]:border-violet-500 data-[state=active]:bg-transparent px-6 py-4"
                            >
                                {tab === 'description' && 'Descrição'}
                                {tab === 'specifications' && 'Especificações'}
                                {tab === 'reviews' && `Avaliações (${product.rating.count})`}
                            </TabsTrigger>
                        ))}
                    </TabsList>

                    <TabsContent value="description" className="mt-6">
                        <div className="prose dark:prose-invert max-w-none">
                            <p className="whitespace-pre-line text-muted-foreground leading-relaxed">
                                {product.description}
                            </p>
                        </div>
                    </TabsContent>

                    <TabsContent value="specifications" className="mt-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {product.attributes.map((attr) => (
                                <div
                                    key={attr.name}
                                    className="flex justify-between py-3 border-b"
                                >
                                    <span className="font-medium">{attr.name}</span>
                                    <span className="text-muted-foreground">{attr.value}</span>
                                </div>
                            ))}
                            <div className="flex justify-between py-3 border-b">
                                <span className="font-medium">SKU</span>
                                <span className="text-muted-foreground">{product.sku}</span>
                            </div>
                            <div className="flex justify-between py-3 border-b">
                                <span className="font-medium">Marca</span>
                                <span className="text-muted-foreground">{product.brand}</span>
                            </div>
                        </div>
                    </TabsContent>

                    <TabsContent value="reviews" className="mt-6">
                        <div className="space-y-6">
                            {/* Rating Summary */}
                            <div className="flex items-center space-x-8 p-6 bg-zinc-50 dark:bg-zinc-900 rounded-xl">
                                <div className="text-center">
                                    <div className="text-5xl font-bold text-violet-600">{product.rating.average}</div>
                                    <div className="flex items-center justify-center mt-2">
                                        {Array.from({ length: 5 }).map((_, i) => (
                                            <Star
                                                key={i}
                                                className={`h-5 w-5 ${i < Math.floor(product.rating.average)
                                                        ? 'fill-amber-400 text-amber-400'
                                                        : 'text-zinc-300'
                                                    }`}
                                            />
                                        ))}
                                    </div>
                                    <p className="text-sm text-muted-foreground mt-1">{product.rating.count} avaliações</p>
                                </div>
                                <div className="flex-1 space-y-2">
                                    {[5, 4, 3, 2, 1].map((stars) => (
                                        <div key={stars} className="flex items-center space-x-2">
                                            <span className="w-8 text-sm">{stars}★</span>
                                            <div className="flex-1 h-2 bg-zinc-200 dark:bg-zinc-700 rounded-full overflow-hidden">
                                                <div
                                                    className="h-full bg-amber-400 rounded-full"
                                                    style={{ width: `${stars === 5 ? 70 : stars === 4 ? 20 : 10}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Reviews List */}
                            <div className="space-y-4">
                                {mockReviews.map((review) => (
                                    <Card key={review.id}>
                                        <CardContent className="p-6">
                                            <div className="flex items-start justify-between">
                                                <div>
                                                    <div className="flex items-center space-x-2">
                                                        <span className="font-semibold">{review.user.name}</span>
                                                        {review.isVerifiedPurchase && (
                                                            <Badge variant="secondary" className="text-xs">
                                                                <Check className="h-3 w-3 mr-1" />
                                                                Compra verificada
                                                            </Badge>
                                                        )}
                                                    </div>
                                                    <div className="flex items-center mt-1">
                                                        {Array.from({ length: 5 }).map((_, i) => (
                                                            <Star
                                                                key={i}
                                                                className={`h-4 w-4 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-zinc-300'
                                                                    }`}
                                                            />
                                                        ))}
                                                        <span className="ml-2 text-sm text-muted-foreground">{review.date}</span>
                                                    </div>
                                                </div>
                                            </div>
                                            <h4 className="font-medium mt-3">{review.title}</h4>
                                            <p className="text-muted-foreground mt-1">{review.comment}</p>
                                        </CardContent>
                                    </Card>
                                ))}
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>

                {/* Related Products */}
                <section className="mt-16">
                    <h2 className="text-2xl font-bold mb-6">Produtos Relacionados</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {relatedProducts.map((product, index) => (
                            <ProductCard key={product._id} product={product as any} index={index} />
                        ))}
                    </div>
                </section>
            </div>
        </div>
    );
}
