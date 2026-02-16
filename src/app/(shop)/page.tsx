'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import {
    ArrowRight,
    Truck,
    Shield,
    CreditCard,
    Headphones,
    ChevronRight,
    Star,
    Sparkles,
    Zap,
    Trophy,
    Package,
    MapPin,
    Loader2
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from '@/components/ui/carousel';
import { Skeleton } from '@/components/ui/skeleton';
import { ProductCard } from '@/components/products/product-card';
import { formatCurrency } from '@/lib/utils';
import { categoryService } from '@/services/category-service';
import { productService } from '@/services/product-service';
import { settingsService, HeroBanner } from '@/services/settings-service';
import { Category, Product } from '@/types';

// Category icon mapping based on category name
const categoryEmojis: Record<string, string> = {
    'running': '🏃', 'futebol': '⚽', 'basquetebol': '🏀', 'fitness': '💪',
    'natação': '🏊', 'ténis': '🎾', 'desporto': '🏅', 'acessórios': '🎒',
    'roupas': '👕', 'calçados': '👟', 'equipamento': '⚙️',
};

function getCategoryEmoji(name: string): string {
    const key = name.toLowerCase();
    return categoryEmojis[key] || '🏷️';
}

const features = [
    { icon: Truck, title: 'Entrega em Angola', description: 'Para todas as províncias', color: 'from-blue-500 to-cyan-500' },
    { icon: Shield, title: 'Garantia de 7 dias', description: 'Devolução garantida', color: 'from-green-500 to-emerald-500' },
    { icon: CreditCard, title: 'Pagamentos Locais', description: 'Multicaixa & Mobile Money', color: 'from-violet-500 to-purple-500' },
    { icon: Headphones, title: 'Suporte 24/7', description: '+244 923 456 789', color: 'from-orange-500 to-red-500' },
];

const stats = [
    { value: 5000, suffix: '+', label: 'Clientes Satisfeitos' },
    { value: 18, suffix: '', label: 'Províncias de Angola' },
    { value: 10000, suffix: '+', label: 'Produtos Disponíveis' },
    { value: 99, suffix: '%', label: 'Entregas no Prazo' },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
    const count = useMotionValue(0);
    const rounded = useTransform(count, Math.round);
    const [displayValue, setDisplayValue] = useState(0);

    useEffect(() => {
        const animation = animate(count, value, { duration: 2 });
        const unsubscribe = rounded.on('change', (v) => setDisplayValue(v));
        return () => {
            animation.stop();
            unsubscribe();
        };
    }, [value, count, rounded]);

    return (
        <span className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
            {displayValue.toLocaleString()}{suffix}
        </span>
    );
}

export default function HomePage() {
    // Fetch hero banners from API settings
    const { data: heroSlides = [], isLoading: loadingBanners } = useQuery({
        queryKey: ['settings', 'banners'],
        queryFn: () => settingsService.getBanners(),
    });

    // Fetch categories from API
    const { data: categories, isLoading: loadingCategories } = useQuery({
        queryKey: ['categories', 'main'],
        queryFn: () => categoryService.getMainCategories(),
    });

    // Fetch featured products from API
    const { data: featuredProducts, isLoading: loadingProducts } = useQuery({
        queryKey: ['products', 'featured'],
        queryFn: () => productService.getFeaturedProducts(8),
    });

    return (
        <div className="min-h-screen overflow-hidden">
            {/* Hero Section with Modern Glassmorphism */}
            <section className="relative">
                {loadingBanners ? (
                    <div className="relative h-screen min-h-[700px] max-h-[1000px] overflow-hidden bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600 animate-pulse">
                        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
                            <div className="max-w-2xl space-y-6">
                                <Skeleton className="h-8 w-48 bg-white/20" />
                                <Skeleton className="h-16 w-96 bg-white/20" />
                                <Skeleton className="h-6 w-80 bg-white/20" />
                                <div className="flex gap-4 pt-4">
                                    <Skeleton className="h-14 w-40 bg-white/20 rounded-lg" />
                                    <Skeleton className="h-14 w-36 bg-white/20 rounded-lg" />
                                </div>
                            </div>
                        </div>
                    </div>
                ) : heroSlides.length === 0 ? (
                    <div className="relative h-[60vh] min-h-[500px] overflow-hidden bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
                            <div className="text-white">
                                <Badge className="mb-6 px-4 py-2 text-sm bg-white/10 backdrop-blur-md text-white border-white/20">
                                    <Sparkles className="mr-2 h-4 w-4" />
                                    Bem-vindo
                                </Badge>
                                <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-[1.1] tracking-tight">
                                    Honline Store
                                </h1>
                                <p className="text-lg md:text-xl text-white/80 mb-10 max-w-lg">
                                    Descubra os melhores produtos desportivos com entrega em toda Angola.
                                </p>
                                <Button size="lg" className="group bg-white text-zinc-900 hover:bg-white/90 shadow-2xl text-lg px-8 py-6" asChild>
                                    <Link href="/products">
                                        Ver Produtos
                                        <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </div>
                ) : (
                    <Carousel className="w-full" opts={{ loop: true }}>
                        <CarouselContent>
                            {heroSlides.map((slide, index) => (
                                <CarouselItem key={slide._id || index}>
                                    <div className="relative h-screen min-h-[700px] max-h-[1000px] overflow-hidden">
                                        {/* Background Image with Parallax Effect */}
                                        <motion.div
                                            className="absolute inset-0"
                                            initial={{ scale: 1.1 }}
                                            animate={{ scale: 1 }}
                                            transition={{ duration: 10, repeat: Infinity, repeatType: 'reverse' }}
                                        >
                                            <Image
                                                src={slide.image}
                                                alt={slide.title}
                                                fill
                                                className="object-cover"
                                                priority={index === 0}
                                            />
                                        </motion.div>

                                        {/* Gradient Overlay with Glassmorphism */}
                                        <div className={`absolute inset-0 bg-gradient-to-r ${slide.gradient}`} />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

                                        {/* Floating Orbs */}
                                        <div className="absolute inset-0 overflow-hidden pointer-events-none">
                                            <motion.div
                                                className="absolute w-96 h-96 rounded-full bg-white/10 blur-3xl"
                                                animate={{
                                                    x: [0, 100, 0],
                                                    y: [0, -50, 0],
                                                }}
                                                transition={{ duration: 8, repeat: Infinity }}
                                                style={{ top: '20%', left: '60%' }}
                                            />
                                            <motion.div
                                                className="absolute w-64 h-64 rounded-full bg-fuchsia-500/20 blur-3xl"
                                                animate={{
                                                    x: [0, -80, 0],
                                                    y: [0, 80, 0],
                                                }}
                                                transition={{ duration: 10, repeat: Infinity }}
                                                style={{ bottom: '30%', left: '10%' }}
                                            />
                                        </div>

                                        {/* Content */}
                                        <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
                                            <motion.div
                                                initial={{ opacity: 0, y: 50 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                transition={{ delay: 0.3, duration: 0.8 }}
                                                className="max-w-2xl text-white"
                                            >
                                                <motion.div
                                                    initial={{ opacity: 0, x: -30 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    transition={{ delay: 0.5 }}
                                                >
                                                    <Badge className="mb-6 px-4 py-2 text-sm bg-white/10 backdrop-blur-md text-white border-white/20 hover:bg-white/20">
                                                        <Sparkles className="mr-2 h-4 w-4" />
                                                        {slide.subtitle}
                                                    </Badge>
                                                </motion.div>

                                                <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-[1.1] tracking-tight">
                                                    {slide.title}
                                                </h1>

                                                <p className="text-lg md:text-xl text-white/80 mb-10 max-w-lg">
                                                    {slide.description}
                                                </p>

                                                <div className="flex flex-wrap gap-4">
                                                    <Button
                                                        size="lg"
                                                        className="group bg-white text-zinc-900 hover:bg-white/90 shadow-2xl shadow-white/20 text-lg px-8 py-6"
                                                        asChild
                                                    >
                                                        <Link href={slide.ctaLink}>
                                                            {slide.ctaText}
                                                            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                                        </Link>
                                                    </Button>
                                                    {slide.secondaryCtaText && slide.secondaryCtaLink && (
                                                        <Button
                                                            size="lg"
                                                            variant="outline"
                                                            className="border-2 border-white/40 bg-white/10 text-white hover:bg-white/20 hover:border-white/60 backdrop-blur-sm text-lg px-8 py-6"
                                                            asChild
                                                        >
                                                            <Link href={slide.secondaryCtaLink}>{slide.secondaryCtaText}</Link>
                                                        </Button>
                                                    )}
                                                </div>
                                            </motion.div>
                                        </div>
                                    </div>
                                </CarouselItem>
                            ))}
                        </CarouselContent>
                        <CarouselPrevious className="left-6 h-12 w-12 bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20" />
                        <CarouselNext className="right-6 h-12 w-12 bg-white/10 backdrop-blur-md border-white/20 text-white hover:bg-white/20" />
                    </Carousel>
                )}
            </section>

            {/* Features Bar - Modern Glassmorphism */}
            <section className="relative -mt-16 z-10 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl rounded-3xl shadow-2xl shadow-zinc-900/10 border border-white/20 p-6 md:p-8"
                    >
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={feature.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    viewport={{ once: true }}
                                    className="flex items-center gap-4 group"
                                >
                                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                                        <feature.icon className="h-6 w-6 text-white" />
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-sm">{feature.title}</h4>
                                        <p className="text-xs text-muted-foreground">{feature.description}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Categories Section - Modern Grid */}
            <section className="py-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex items-end justify-between mb-12"
                    >
                        <div>
                            <Badge variant="outline" className="mb-4 border-violet-500/30 text-violet-600">
                                <Zap className="mr-1 h-3 w-3" />
                                Categorias
                            </Badge>
                            <h2 className="text-3xl md:text-4xl font-bold">Explore por Categoria</h2>
                            <p className="text-muted-foreground mt-2">Encontre exactamente o que precisa</p>
                        </div>
                        <Button variant="ghost" className="hidden sm:flex" asChild>
                            <Link href="/categories">
                                Ver Todas
                                <ChevronRight className="ml-1 h-4 w-4" />
                            </Link>
                        </Button>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {loadingCategories ? (
                            // Skeleton loading state
                            Array.from({ length: 6 }).map((_, index) => (
                                <div key={index} className="animate-pulse">
                                    <Card className="border-0 bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                                        <div className="relative aspect-square">
                                            <Skeleton className="w-full h-full" />
                                        </div>
                                    </Card>
                                </div>
                            ))
                        ) : categories && categories.length > 0 ? (
                            categories.map((category: Category, index: number) => (
                                <motion.div
                                    key={category._id}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    whileInView={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.05 }}
                                    viewport={{ once: true }}
                                    whileHover={{ y: -8 }}
                                >
                                    <Link href={`/products?category=${category.slug}`}>
                                        <Card className="group relative overflow-hidden border-0 bg-gradient-to-br from-zinc-100 to-zinc-50 dark:from-zinc-800 dark:to-zinc-900 hover:shadow-2xl transition-all duration-500">
                                            <div className="relative aspect-square overflow-hidden">
                                                {category.image ? (
                                                    <Image
                                                        src={category.image}
                                                        alt={category.name}
                                                        fill
                                                        className="object-cover transition-transform duration-700 group-hover:scale-125"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-violet-100 to-fuchsia-100 dark:from-violet-900/30 dark:to-fuchsia-900/30">
                                                        <span className="text-5xl">{getCategoryEmoji(category.name)}</span>
                                                    </div>
                                                )}
                                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                                                {/* Hover Overlay */}
                                                <div className="absolute inset-0 bg-violet-600/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                                <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                                                    <span className="text-2xl mb-1 block">{getCategoryEmoji(category.name)}</span>
                                                    <h3 className="font-bold text-lg">{category.name}</h3>
                                                    <p className="text-sm text-white/70">{category.productCount || 0} produtos</p>
                                                </div>
                                            </div>
                                        </Card>
                                    </Link>
                                </motion.div>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-12 text-muted-foreground">
                                <p>Nenhuma categoria encontrada</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Featured Products Section */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-zinc-50 to-white dark:from-zinc-900 dark:to-zinc-950">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="flex items-end justify-between mb-12"
                    >
                        <div>
                            <Badge variant="outline" className="mb-4 border-amber-500/30 text-amber-600">
                                <Trophy className="mr-1 h-3 w-3" />
                                Mais Vendidos
                            </Badge>
                            <h2 className="text-3xl md:text-4xl font-bold">Produtos em Destaque</h2>
                            <p className="text-muted-foreground mt-2">Os favoritos dos nossos clientes em Angola</p>
                        </div>
                        <Button variant="ghost" className="hidden sm:flex" asChild>
                            <Link href="/products?featured=true">
                                Ver Todos
                                <ChevronRight className="ml-1 h-4 w-4" />
                            </Link>
                        </Button>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {loadingProducts ? (
                            // Skeleton loading state
                            Array.from({ length: 4 }).map((_, index) => (
                                <div key={index} className="animate-pulse">
                                    <Card className="border-0 bg-white dark:bg-zinc-900 shadow-md overflow-hidden">
                                        <Skeleton className="aspect-square w-full" />
                                        <CardContent className="p-4 space-y-3">
                                            <Skeleton className="h-3 w-16" />
                                            <Skeleton className="h-4 w-full" />
                                            <Skeleton className="h-4 w-3/4" />
                                            <Skeleton className="h-5 w-24" />
                                        </CardContent>
                                    </Card>
                                </div>
                            ))
                        ) : featuredProducts && featuredProducts.length > 0 ? (
                            featuredProducts.map((product: Product, index: number) => (
                                <ProductCard key={product._id} product={product} index={index} />
                            ))
                        ) : (
                            <div className="col-span-full text-center py-12 text-muted-foreground">
                                <p>Nenhum produto encontrado</p>
                            </div>
                        )}
                    </div>
                </div>
            </section>

            {/* Stats Section - Modern Design */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
                {/* Background */}
                <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-purple-600 to-fuchsia-600" />
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIgMS44LTQgNC00czQgMS44IDQgNC0xLjggNC00IDQtNC0xLjgtNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />

                <div className="max-w-7xl mx-auto relative">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">
                            Números que Falam por Si
                        </h2>
                        <p className="text-white/70 text-lg max-w-2xl mx-auto">
                            A confiança de milhares de clientes em toda Angola
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="text-center"
                            >
                                <div className="bg-white/10 backdrop-blur-md rounded-3xl p-8 border border-white/20">
                                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                                    <p className="text-white/80 mt-3 text-sm font-medium">{stat.label}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Banner - Premium Design */}
            <section className="py-24 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative overflow-hidden rounded-[2.5rem] bg-zinc-900 p-10 md:p-16"
                    >
                        {/* Decorative Elements */}
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gradient-to-bl from-violet-500/30 to-transparent rounded-full blur-3xl" />
                        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-fuchsia-500/20 to-transparent rounded-full blur-3xl" />

                        <div className="relative flex flex-col lg:flex-row items-center justify-between gap-10">
                            <div className="text-white text-center lg:text-left max-w-xl">
                                <Badge className="mb-6 bg-gradient-to-r from-violet-500 to-fuchsia-500 border-0 text-white px-4 py-1.5">
                                    <Star className="mr-2 h-4 w-4 fill-current" />
                                    Oferta Especial
                                </Badge>
                                <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                                    Ganhe{' '}
                                    <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                                        15% OFF
                                    </span>
                                    {' '}na Primeira Compra
                                </h2>
                                <p className="text-zinc-400 text-lg mb-8">
                                    Crie a sua conta agora e receba um cupão exclusivo de desconto válido para qualquer produto. Válido em toda Angola!
                                </p>
                                <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                                    <Button
                                        size="lg"
                                        className="bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 text-white shadow-xl shadow-violet-500/25 text-lg px-8 py-6"
                                        asChild
                                    >
                                        <Link href="/register">
                                            Criar Conta Grátis
                                            <ArrowRight className="ml-2 h-5 w-5" />
                                        </Link>
                                    </Button>
                                </div>
                            </div>

                            {/* Floating Cards */}
                            <div className="relative hidden lg:block w-80 h-80">
                                <motion.div
                                    animate={{ y: [0, -15, 0] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    className="absolute top-0 right-0 w-56 h-72 bg-gradient-to-br from-violet-500 to-fuchsia-600 rounded-3xl shadow-2xl p-6 text-white"
                                >
                                    <Package className="w-10 h-10 mb-4" />
                                    <p className="text-2xl font-bold">Kz 5,000</p>
                                    <p className="text-white/70 text-sm">Desconto disponível</p>
                                </motion.div>
                                <motion.div
                                    animate={{ y: [0, 15, 0] }}
                                    transition={{ duration: 3.5, repeat: Infinity }}
                                    className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 p-5 text-white"
                                >
                                    <MapPin className="w-8 h-8 mb-3 text-violet-400" />
                                    <p className="font-bold">18 Províncias</p>
                                    <p className="text-white/60 text-sm">Entrega em toda Angola</p>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Testimonials - Modern Cards */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-white to-zinc-50 dark:from-zinc-950 dark:to-zinc-900">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <Badge variant="outline" className="mb-4 border-green-500/30 text-green-600">
                            <Star className="mr-1 h-3 w-3 fill-current" />
                            Testemunhos
                        </Badge>
                        <h2 className="text-3xl md:text-4xl font-bold">O que dizem os nossos clientes</h2>
                        <p className="text-muted-foreground mt-2">Milhares de clientes satisfeitos em Angola</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { name: 'João Sebastião', location: 'Luanda', text: 'Qualidade excepcional! Os ténis que comprei são os melhores que já usei. Entrega super rápida em Luanda.', rating: 5, avatar: 'JS' },
                            { name: 'Maria Santos', location: 'Benguela', text: 'Roupas com óptimo caimento e durabilidade. Pagamento por Multicaixa foi muito fácil!', rating: 5, avatar: 'MS' },
                            { name: 'Pedro Afonso', location: 'Huambo', text: 'Entrega chegou bem embalada até ao Huambo. O suporte ao cliente é excelente. Voltarei a comprar!', rating: 5, avatar: 'PA' },
                        ].map((testimonial, index) => (
                            <motion.div
                                key={testimonial.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <Card className="h-full border-0 bg-white dark:bg-zinc-900 shadow-xl hover:shadow-2xl transition-shadow">
                                    <CardContent className="p-8">
                                        <div className="flex items-center space-x-1 mb-6">
                                            {Array.from({ length: testimonial.rating }).map((_, i) => (
                                                <Star key={i} className="h-5 w-5 fill-amber-400 text-amber-400" />
                                            ))}
                                        </div>
                                        <p className="text-muted-foreground mb-8 text-lg leading-relaxed">&quot;{testimonial.text}&quot;</p>
                                        <div className="flex items-center gap-4">
                                            <div className="w-14 h-14 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-600 flex items-center justify-center text-white font-bold text-lg">
                                                {testimonial.avatar}
                                            </div>
                                            <div>
                                                <p className="font-bold">{testimonial.name}</p>
                                                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                                                    <MapPin className="w-3 h-3" />
                                                    {testimonial.location}, Angola
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
