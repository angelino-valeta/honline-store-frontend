'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Calendar, User, ArrowRight, Tag, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useStoreSettings } from '@/stores/store-settings-store';

const blogPosts = [
    {
        id: 1,
        title: 'Como Escolher o Ténis de Corrida Ideal',
        excerpt: 'Guia completo para encontrar o calçado perfeito para o seu tipo de pisada e objetivos.',
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
        date: '28 Jan 2026',
        author: 'João Silva',
        category: 'Dicas',
    },
    {
        id: 2,
        title: 'Os Benefícios do Desporto para a Saúde Mental',
        excerpt: 'Descubra como a atividade física regular pode melhorar o seu bem-estar emocional.',
        image: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=800',
        date: '25 Jan 2026',
        author: 'Maria Santos',
        category: 'Saúde',
    },
    {
        id: 3,
        title: 'Tendências de Moda Desportiva para 2026',
        excerpt: 'As cores, estilos e materiais que vão dominar o mundo fitness este ano.',
        image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=800',
        date: '20 Jan 2026',
        author: 'Ana Costa',
        category: 'Moda',
    },
    {
        id: 4,
        title: 'Preparação para a Maratona de Luanda',
        excerpt: 'Plano de treino de 12 semanas para chegar pronto ao grande dia.',
        image: 'https://images.unsplash.com/photo-1476480862126-209bfaa8edc8?w=800',
        date: '15 Jan 2026',
        author: 'Pedro Lopes',
        category: 'Treino',
    },
];

const categories = ['Todos', 'Dicas', 'Saúde', 'Moda', 'Treino', 'Notícias'];

export default function BlogPage() {
    const { settings } = useStoreSettings();
    const storeName = settings.identity?.name || 'Minha Loja';

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-28 pt-28 py-12">
            <div className="max-w-6xl mx-auto px-4">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <Badge className="mb-4 bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400">
                        Blog {storeName}
                    </Badge>
                    <h1 className="text-4xl font-bold mb-4">Artigos e Novidades</h1>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Dicas, tendências e tudo sobre o mundo do desporto em Angola
                    </p>
                </motion.div>

                {/* Search & Categories */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8"
                >
                    <div className="relative w-full md:w-80">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                        <Input placeholder="Pesquisar artigos..." className="pl-10" />
                    </div>
                    <div className="flex flex-wrap gap-2 justify-center">
                        {categories.map((cat) => (
                            <Button key={cat} variant={cat === 'Todos' ? 'default' : 'outline'} size="sm">
                                {cat}
                            </Button>
                        ))}
                    </div>
                </motion.div>

                {/* Blog Grid */}
                <div className="grid gap-8 md:grid-cols-2">
                    {blogPosts.map((post, i) => (
                        <motion.div
                            key={post.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                        >
                            <Card className="group overflow-hidden border-0 shadow-lg hover:shadow-xl transition-all">
                                <div className="relative aspect-video overflow-hidden">
                                    <Image
                                        src={post.image}
                                        alt={post.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                    <Badge className="absolute top-4 left-4 bg-violet-600">
                                        {post.category}
                                    </Badge>
                                </div>
                                <CardContent className="p-6">
                                    <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
                                        <span className="flex items-center gap-1">
                                            <Calendar className="h-4 w-4" /> {post.date}
                                        </span>
                                        <span className="flex items-center gap-1">
                                            <User className="h-4 w-4" /> {post.author}
                                        </span>
                                    </div>
                                    <h2 className="text-xl font-bold mb-2 group-hover:text-violet-600 transition-colors">
                                        {post.title}
                                    </h2>
                                    <p className="text-muted-foreground mb-4">{post.excerpt}</p>
                                    <Button variant="ghost" className="group/btn p-0 h-auto text-violet-600">
                                        Ler mais
                                        <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                                    </Button>
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {/* Load More */}
                <div className="text-center mt-12">
                    <Button variant="outline" size="lg">
                        Carregar Mais Artigos
                    </Button>
                </div>
            </div>
        </div>
    );
}
