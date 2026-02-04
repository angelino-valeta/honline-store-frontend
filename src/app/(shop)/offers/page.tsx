'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Tag, Percent, Gift, Clock, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatCurrency } from '@/lib/utils';

const offerProducts = [
    {
        id: '1',
        name: 'Nike Air Zoom Pegasus 41',
        slug: 'nike-air-zoom-pegasus-41',
        price: 45000,
        originalPrice: 55000,
        discount: 18,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
    },
    {
        id: '2',
        name: 'Adidas Ultraboost 23',
        slug: 'adidas-ultraboost-23',
        price: 48000,
        originalPrice: 60000,
        discount: 20,
        image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400',
    },
    {
        id: '3',
        name: 'Camisola Dry-Fit Pro',
        slug: 'camisola-dry-fit-pro',
        price: 8500,
        originalPrice: 12000,
        discount: 29,
        image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
    },
    {
        id: '4',
        name: 'Bola de Futebol Official',
        slug: 'bola-futebol-official',
        price: 15000,
        originalPrice: 18500,
        discount: 19,
        image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400',
    },
];

export default function OffersPage() {
    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 pt-28 py-20">
                <div className="absolute inset-0 overflow-hidden">
                    <motion.div
                        className="absolute w-96 h-96 rounded-full bg-white/10 blur-3xl"
                        animate={{ x: [0, 50, 0], y: [0, -30, 0] }}
                        transition={{ duration: 8, repeat: Infinity }}
                        style={{ top: '10%', right: '10%' }}
                    />
                </div>
                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        <Badge className="mb-4 bg-white/10 backdrop-blur-md text-white border-white/20">
                            <Sparkles className="h-4 w-4 mr-2" />
                            Ofertas Exclusivas
                        </Badge>
                        <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
                            Promoções Imperdíveis
                        </h1>
                        <p className="text-xl text-violet-200 max-w-2xl mx-auto">
                            Aproveite descontos especiais em produtos selecionados. Ofertas por tempo limitado!
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Features */}
            <section className="py-8 border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {[
                            { icon: Tag, title: 'Até 40% OFF', desc: 'Em produtos selecionados' },
                            { icon: Gift, title: 'Frete Grátis', desc: 'Acima de 50.000 Kz' },
                            { icon: Clock, title: 'Ofertas Limitadas', desc: 'Enquanto durar o stock' },
                        ].map((item, i) => (
                            <motion.div
                                key={item.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="flex items-center gap-4 p-4 bg-white dark:bg-zinc-900 rounded-xl shadow-sm"
                            >
                                <div className="w-12 h-12 rounded-full bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center">
                                    <item.icon className="h-6 w-6 text-violet-600" />
                                </div>
                                <div>
                                    <h3 className="font-semibold">{item.title}</h3>
                                    <p className="text-sm text-muted-foreground">{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Offer Products */}
            <section className="py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h2 className="text-2xl font-bold mb-8">Produtos em Promoção</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {offerProducts.map((product, i) => (
                            <motion.div
                                key={product.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all">
                                    <div className="relative aspect-square overflow-hidden">
                                        <Image
                                            src={product.image}
                                            alt={product.name}
                                            fill
                                            className="object-cover group-hover:scale-110 transition-transform duration-500"
                                        />
                                        <Badge className="absolute top-3 left-3 bg-red-500 border-0">
                                            -{product.discount}%
                                        </Badge>
                                    </div>
                                    <CardContent className="p-4">
                                        <Link href={`/products/${product.slug}`}>
                                            <h3 className="font-semibold hover:text-violet-600 transition-colors line-clamp-2 mb-2">
                                                {product.name}
                                            </h3>
                                        </Link>
                                        <div className="flex items-center gap-2">
                                            <span className="text-lg font-bold text-violet-600">
                                                {formatCurrency(product.price)}
                                            </span>
                                            <span className="text-sm text-muted-foreground line-through">
                                                {formatCurrency(product.originalPrice)}
                                            </span>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Button asChild size="lg" className="bg-violet-600 hover:bg-violet-700">
                            <Link href="/products?sort=discount">
                                Ver Todas as Ofertas
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </Link>
                        </Button>
                    </div>
                </div>
            </section>
        </div>
    );
}
