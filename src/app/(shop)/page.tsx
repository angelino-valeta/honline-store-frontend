'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
    ArrowRight,
    Truck,
    Shield,
    CreditCard,
    Headphones,
    ChevronRight,
    Star,
    Sparkles,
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
import { ProductCard } from '@/components/products/product-card';

// Mock data - replace with API calls
const heroSlides = [
    {
        id: 1,
        title: 'Nova Coleção 2026',
        subtitle: 'Performance Beyond Limits',
        description: 'Descubra os melhores equipamentos esportivos com até 40% de desconto',
        image: 'https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=1920',
        cta: 'Ver Coleção',
        href: '/products?collection=2026',
    },
    {
        id: 2,
        title: 'Running Premium',
        subtitle: 'Feel the Speed',
        description: 'Tênis de corrida com tecnologia de última geração',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1920',
        cta: 'Explorar',
        href: '/products?category=running',
    },
    {
        id: 3,
        title: 'Fitness & Gym',
        subtitle: 'Train Hard, Look Great',
        description: 'Roupas e acessórios para seu treino',
        image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1920',
        cta: 'Comprar',
        href: '/products?category=fitness',
    },
];

const categories = [
    { id: 1, name: 'Running', image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=400', count: 128 },
    { id: 2, name: 'Futebol', image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400', count: 96 },
    { id: 3, name: 'Basketball', image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=400', count: 84 },
    { id: 4, name: 'Fitness', image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=400', count: 156 },
    { id: 5, name: 'Natação', image: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=400', count: 72 },
    { id: 6, name: 'Tênis', image: 'https://images.unsplash.com/photo-1542144612-1b3641ec3459?w=400', count: 64 },
];

const featuredProducts = [
    {
        _id: '1',
        name: 'Nike Air Zoom Pegasus 41',
        slug: 'nike-air-zoom-pegasus-41',
        description: 'Tênis de corrida premium',
        sku: 'NAZ41-001',
        price: 799.90,
        originalPrice: 999.90,
        images: [{ url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', alt: 'Nike Pegasus', isPrimary: true }],
        rating: { average: 4.8, count: 256 },
        isFeatured: true,
        inStock: true,
        category: { _id: '1', name: 'Running', slug: 'running' },
    },
    {
        _id: '2',
        name: 'Adidas Ultraboost 23',
        slug: 'adidas-ultraboost-23',
        description: 'Máximo conforto e energia',
        sku: 'AUB23-001',
        price: 899.90,
        images: [{ url: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400', alt: 'Adidas Ultraboost', isPrimary: true }],
        rating: { average: 4.9, count: 189 },
        isFeatured: true,
        inStock: true,
        category: { _id: '1', name: 'Running', slug: 'running' },
    },
    {
        _id: '3',
        name: 'Camiseta Dry-Fit Pro',
        slug: 'camiseta-dry-fit-pro',
        description: 'Tecnologia de secagem rápida',
        sku: 'CDF-001',
        price: 149.90,
        originalPrice: 199.90,
        images: [{ url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', alt: 'Camiseta', isPrimary: true }],
        rating: { average: 4.6, count: 423 },
        isFeatured: false,
        inStock: true,
        category: { _id: '2', name: 'Fitness', slug: 'fitness' },
    },
    {
        _id: '4',
        name: 'Bola de Futebol Official',
        slug: 'bola-futebol-official',
        description: 'Bola oficial de competição',
        sku: 'BFO-001',
        price: 299.90,
        images: [{ url: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400', alt: 'Bola', isPrimary: true }],
        rating: { average: 4.7, count: 156 },
        isFeatured: true,
        inStock: true,
        category: { _id: '3', name: 'Futebol', slug: 'futebol' },
    },
];

const features = [
    { icon: Truck, title: 'Frete Grátis', description: 'Em compras acima de R$ 299' },
    { icon: Shield, title: 'Garantia', description: '30 dias para troca' },
    { icon: CreditCard, title: 'Parcelamento', description: 'Em até 12x sem juros' },
    { icon: Headphones, title: 'Suporte 24/7', description: 'Estamos aqui para ajudar' },
];

export default function HomePage() {
    return (
        <div className="min-h-screen">
            {/* Hero Section */}
            <section className="relative">
                <Carousel className="w-full">
                    <CarouselContent>
                        {heroSlides.map((slide, index) => (
                            <CarouselItem key={slide.id}>
                                <div className="relative h-[70vh] min-h-[500px] max-h-[800px] overflow-hidden">
                                    {/* Background Image */}
                                    <div className="absolute inset-0">
                                        <Image
                                            src={slide.image}
                                            alt={slide.title}
                                            fill
                                            className="object-cover"
                                            priority={index === 0}
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
                                    </div>

                                    {/* Content */}
                                    <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center">
                                        <motion.div
                                            initial={{ opacity: 0, x: -50 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.2 }}
                                            className="max-w-xl text-white"
                                        >
                                            <Badge className="mb-4 bg-violet-500/20 text-violet-300 border-violet-500/30">
                                                <Sparkles className="mr-1 h-3 w-3" />
                                                {slide.subtitle}
                                            </Badge>
                                            <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
                                                {slide.title}
                                            </h1>
                                            <p className="text-lg text-zinc-300 mb-8">
                                                {slide.description}
                                            </p>
                                            <div className="flex flex-wrap gap-4">
                                                <Button
                                                    size="lg"
                                                    className="bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white shadow-lg shadow-violet-500/25"
                                                    asChild
                                                >
                                                    <Link href={slide.href}>
                                                        {slide.cta}
                                                        <ArrowRight className="ml-2 h-5 w-5" />
                                                    </Link>
                                                </Button>
                                                <Button
                                                    size="lg"
                                                    variant="outline"
                                                    className="border-white/30 text-white hover:bg-white/10"
                                                    asChild
                                                >
                                                    <Link href="/products">Ver Todos</Link>
                                                </Button>
                                            </div>
                                        </motion.div>
                                    </div>
                                </div>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <CarouselPrevious className="left-4 bg-white/10 border-white/20 text-white hover:bg-white/20" />
                    <CarouselNext className="right-4 bg-white/10 border-white/20 text-white hover:bg-white/20" />
                </Carousel>
            </section>

            {/* Features Bar */}
            <section className="bg-zinc-50 dark:bg-zinc-900 border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="flex items-center space-x-3"
                            >
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500/10 to-purple-500/10 flex items-center justify-center shrink-0">
                                    <feature.icon className="h-5 w-5 text-violet-600" />
                                </div>
                                <div>
                                    <h4 className="font-semibold text-sm">{feature.title}</h4>
                                    <p className="text-xs text-muted-foreground">{feature.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Categories Section */}
            <section className="py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-2xl md:text-3xl font-bold">Categorias</h2>
                            <p className="text-muted-foreground mt-1">Encontre o que você precisa</p>
                        </div>
                        <Button variant="ghost" asChild>
                            <Link href="/categories">
                                Ver Todas
                                <ChevronRight className="ml-1 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                        {categories.map((category, index) => (
                            <motion.div
                                key={category.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.05 }}
                                viewport={{ once: true }}
                            >
                                <Link href={`/products?category=${category.name.toLowerCase()}`}>
                                    <Card className="group overflow-hidden hover:shadow-lg transition-all duration-300 border-0">
                                        <div className="relative aspect-square overflow-hidden">
                                            <Image
                                                src={category.image}
                                                alt={category.name}
                                                fill
                                                className="object-cover transition-transform duration-500 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                                            <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
                                                <h3 className="font-semibold">{category.name}</h3>
                                                <p className="text-sm text-zinc-300">{category.count} produtos</p>
                                            </div>
                                        </div>
                                    </Card>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Products Section */}
            <section className="py-16 bg-zinc-50 dark:bg-zinc-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="text-2xl md:text-3xl font-bold">Produtos em Destaque</h2>
                            <p className="text-muted-foreground mt-1">Os mais populares da semana</p>
                        </div>
                        <Button variant="ghost" asChild>
                            <Link href="/products?featured=true">
                                Ver Todos
                                <ChevronRight className="ml-1 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {featuredProducts.map((product, index) => (
                            <ProductCard
                                key={product._id}
                                product={product as any}
                                index={index}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Banner */}
            <section className="py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-600 to-purple-700 p-8 md:p-12"
                    >
                        {/* Background Pattern */}
                        <div className="absolute inset-0 opacity-10">
                            <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                            <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
                        </div>

                        <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
                            <div className="text-white text-center md:text-left">
                                <Badge className="mb-4 bg-white/10 border-white/20 text-white">
                                    <Star className="mr-1 h-3 w-3 fill-current" />
                                    Oferta Especial
                                </Badge>
                                <h2 className="text-3xl md:text-4xl font-bold mb-4">
                                    Ganhe 15% OFF na Primeira Compra
                                </h2>
                                <p className="text-violet-200 max-w-lg">
                                    Cadastre-se agora e receba um cupom exclusivo de desconto para usar em
                                    qualquer produto da loja.
                                </p>
                            </div>
                            <Button
                                size="lg"
                                className="bg-white text-violet-600 hover:bg-zinc-100 shadow-xl shrink-0"
                                asChild
                            >
                                <Link href="/register">
                                    Criar Conta Grátis
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-16 bg-zinc-50 dark:bg-zinc-900">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-2xl md:text-3xl font-bold">O que nossos clientes dizem</h2>
                        <p className="text-muted-foreground mt-2">Milhares de clientes satisfeitos</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { name: 'João Silva', role: 'Corredor de Maratona', text: 'Qualidade excepcional! Os tênis que comprei são os melhores que já usei.', rating: 5 },
                            { name: 'Maria Santos', role: 'Personal Trainer', text: 'Roupas com ótimo caimento e durabilidade. Recomendo para todos meus alunos.', rating: 5 },
                            { name: 'Pedro Costa', role: 'Jogador de Futebol', text: 'Entrega super rápida e atendimento excelente. Voltarei a comprar com certeza!', rating: 5 },
                        ].map((testimonial, index) => (
                            <motion.div
                                key={testimonial.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <Card className="h-full">
                                    <CardContent className="p-6">
                                        <div className="flex items-center space-x-1 mb-4">
                                            {Array.from({ length: testimonial.rating }).map((_, i) => (
                                                <Star key={i} className="h-4 w-4 fill-amber-400 text-amber-400" />
                                            ))}
                                        </div>
                                        <p className="text-muted-foreground mb-4">&quot;{testimonial.text}&quot;</p>
                                        <div className="flex items-center space-x-3">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white font-semibold">
                                                {testimonial.name.charAt(0)}
                                            </div>
                                            <div>
                                                <p className="font-semibold text-sm">{testimonial.name}</p>
                                                <p className="text-xs text-muted-foreground">{testimonial.role}</p>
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
