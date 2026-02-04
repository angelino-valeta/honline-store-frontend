'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronRight, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const categories = [
    {
        id: 1,
        name: 'Running',
        slug: 'running',
        description: 'Ténis e equipamento para corrida de alta performance',
        image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=600',
        productCount: 128,
        featured: true,
        gradient: 'from-blue-600 to-cyan-500',
    },
    {
        id: 2,
        name: 'Futebol',
        slug: 'futebol',
        description: 'Bolas, chuteiras e equipamento oficial',
        image: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=600',
        productCount: 96,
        featured: true,
        gradient: 'from-emerald-600 to-green-500',
    },
    {
        id: 3,
        name: 'Basquetebol',
        slug: 'basquetebol',
        description: 'Ténis e acessórios para as quadras',
        image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=600',
        productCount: 84,
        featured: true,
        gradient: 'from-orange-600 to-amber-500',
    },
    {
        id: 4,
        name: 'Fitness',
        slug: 'fitness',
        description: 'Roupas e equipamento para o ginásio',
        image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600',
        productCount: 156,
        featured: false,
        gradient: 'from-violet-600 to-purple-500',
    },
    {
        id: 5,
        name: 'Natação',
        slug: 'natacao',
        description: 'Fatos de banho, óculos e acessórios',
        image: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600',
        productCount: 72,
        featured: false,
        gradient: 'from-sky-600 to-blue-500',
    },
    {
        id: 6,
        name: 'Ténis',
        slug: 'tenis',
        description: 'Raquetes, bolas e roupa técnica',
        image: 'https://images.unsplash.com/photo-1542144612-1b3641ec3459?w=600',
        productCount: 64,
        featured: false,
        gradient: 'from-lime-600 to-green-500',
    },
    {
        id: 7,
        name: 'Ciclismo',
        slug: 'ciclismo',
        description: 'Roupa e acessórios para ciclistas',
        image: 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?w=600',
        productCount: 58,
        featured: false,
        gradient: 'from-red-600 to-rose-500',
    },
    {
        id: 8,
        name: 'Acessórios',
        slug: 'acessorios',
        description: 'Mochilas, garrafas, relógios e mais',
        image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
        productCount: 210,
        featured: false,
        gradient: 'from-zinc-600 to-zinc-500',
    },
];

export default function CategoriesPage() {
    const featuredCategories = categories.filter(c => c.featured);
    const otherCategories = categories.filter(c => !c.featured);

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
            {/* Hero Section */}
            <section className="relative pt-28 py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 overflow-hidden">
                <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzRjMC0yLjIgMS44LTQgNC00czQgMS44IDQgNC0xLjggNC00IDQtNC0xLjgtNC00eiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
                <div className="max-w-7xl mx-auto relative">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center text-white"
                    >
                        <Badge className="mb-4 bg-white/10 border-white/20 text-white">
                            {categories.reduce((acc, c) => acc + c.productCount, 0)}+ Produtos
                        </Badge>
                        <h1 className="text-4xl md:text-6xl font-bold mb-4">Categorias</h1>
                        <p className="text-xl text-white/80 max-w-2xl mx-auto">
                            Explore as nossas categorias e encontre o equipamento perfeito para o seu desporto
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Featured Categories */}
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-10"
                    >
                        <h2 className="text-2xl md:text-3xl font-bold">Categorias em Destaque</h2>
                        <p className="text-muted-foreground">As mais populares entre os nossos clientes</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {featuredCategories.map((category, index) => (
                            <motion.div
                                key={category.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <Link href={`/products?category=${category.slug}`}>
                                    <Card className="group relative h-80 overflow-hidden border-0 shadow-xl hover:shadow-2xl transition-all">
                                        <Image
                                            src={category.image}
                                            alt={category.name}
                                            fill
                                            className="object-cover transition-transform duration-700 group-hover:scale-110"
                                        />
                                        <div className={`absolute inset-0 bg-gradient-to-t ${category.gradient} opacity-60 group-hover:opacity-70 transition-opacity`} />
                                        <div className="absolute inset-0 p-6 flex flex-col justify-end text-white">
                                            <Badge className="w-fit mb-3 bg-white/20 border-0 backdrop-blur-sm">
                                                {category.productCount} produtos
                                            </Badge>
                                            <h3 className="text-2xl font-bold mb-2">{category.name}</h3>
                                            <p className="text-white/80 mb-4">{category.description}</p>
                                            <div className="flex items-center gap-2 text-sm font-medium group-hover:gap-3 transition-all">
                                                Explorar
                                                <ArrowRight className="h-4 w-4" />
                                            </div>
                                        </div>
                                    </Card>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* All Categories Grid */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-zinc-900">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="mb-10"
                    >
                        <h2 className="text-2xl md:text-3xl font-bold">Todas as Categorias</h2>
                        <p className="text-muted-foreground">Encontre tudo o que precisa</p>
                    </motion.div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {categories.map((category, index) => (
                            <motion.div
                                key={category.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                transition={{ delay: index * 0.05 }}
                                viewport={{ once: true }}
                            >
                                <Link href={`/products?category=${category.slug}`}>
                                    <Card className="group relative h-48 overflow-hidden border-0 shadow-md hover:shadow-xl transition-all">
                                        <Image
                                            src={category.image}
                                            alt={category.name}
                                            fill
                                            className="object-cover transition-transform duration-500 group-hover:scale-110"
                                        />
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                                        <div className="absolute inset-0 p-4 flex flex-col justify-end text-white">
                                            <h3 className="font-bold text-lg">{category.name}</h3>
                                            <p className="text-sm text-white/70">{category.productCount} produtos</p>
                                        </div>
                                        <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                            <ChevronRight className="h-4 w-4 text-white" />
                                        </div>
                                    </Card>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold mb-4">Não encontrou o que procura?</h2>
                        <p className="text-muted-foreground mb-8">
                            Use a nossa pesquisa avançada ou contacte-nos para ajuda personalizada
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button size="lg" asChild>
                                <Link href="/products">
                                    Ver Todos os Produtos
                                    <ArrowRight className="ml-2 h-5 w-5" />
                                </Link>
                            </Button>
                            <Button size="lg" variant="outline" asChild>
                                <Link href="/contact">Contactar Suporte</Link>
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
