'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Search, Package, CreditCard, Truck, RotateCcw, MessageCircle, HelpCircle, ArrowRight } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const helpCategories = [
    {
        icon: Package,
        title: 'Pedidos',
        description: 'Acompanhe, modifique ou cancele pedidos',
        href: '/track-order',
        color: 'from-blue-500 to-cyan-500',
    },
    {
        icon: Truck,
        title: 'Entrega',
        description: 'Prazos, zonas e custos de envio',
        href: '/shipping',
        color: 'from-green-500 to-emerald-500',
    },
    {
        icon: CreditCard,
        title: 'Pagamentos',
        description: 'Métodos de pagamento aceites',
        href: '/payment-methods',
        color: 'from-violet-500 to-purple-500',
    },
    {
        icon: RotateCcw,
        title: 'Devoluções',
        description: 'Política de devolução e reembolsos',
        href: '/returns',
        color: 'from-orange-500 to-red-500',
    },
];

const popularQuestions = [
    { question: 'Como acompanho o meu pedido?', href: '/faq#tracking' },
    { question: 'Qual o prazo de entrega em Luanda?', href: '/faq#delivery' },
    { question: 'Como faço para devolver um produto?', href: '/faq#returns' },
    { question: 'Quais métodos de pagamento disponíveis?', href: '/faq#payment' },
    { question: 'Como posso alterar meu pedido?', href: '/faq#orders' },
];

export default function HelpPage() {
    const [searchQuery, setSearchQuery] = useState('');

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
            {/* Hero */}
            <section className="bg-gradient-to-br from-violet-600 to-purple-700 pt-28 py-16">
                <div className="max-w-3xl mx-auto px-4 text-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <Badge className="mb-4 bg-white/10 backdrop-blur-md text-white border-white/20">
                            <HelpCircle className="h-4 w-4 mr-2" />
                            Central de Ajuda
                        </Badge>
                        <h1 className="text-4xl font-bold text-white mb-4">Como podemos ajudar?</h1>
                        <p className="text-violet-200 mb-8">
                            Encontre respostas para as suas questões ou contacte a nossa equipa
                        </p>
                        <div className="relative max-w-xl mx-auto">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Pesquisar na central de ajuda..."
                                className="pl-12 h-12 bg-white/90 backdrop-blur-md border-0"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Categories */}
            <section className="py-12">
                <div className="max-w-6xl mx-auto px-4">
                    <h2 className="text-2xl font-bold mb-8 text-center">Escolha uma categoria</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {helpCategories.map((cat, i) => (
                            <motion.div
                                key={cat.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Link href={cat.href}>
                                    <Card className="group h-full border-0 shadow-lg hover:shadow-xl transition-all cursor-pointer">
                                        <CardContent className="p-6 text-center">
                                            <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${cat.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                                                <cat.icon className="h-8 w-8 text-white" />
                                            </div>
                                            <h3 className="font-semibold text-lg mb-2">{cat.title}</h3>
                                            <p className="text-sm text-muted-foreground">{cat.description}</p>
                                        </CardContent>
                                    </Card>
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Popular Questions */}
            <section className="py-12 bg-white dark:bg-zinc-900">
                <div className="max-w-3xl mx-auto px-4">
                    <h2 className="text-2xl font-bold mb-8 text-center">Questões Frequentes</h2>
                    <div className="space-y-3">
                        {popularQuestions.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                            >
                                <Link
                                    href={item.href}
                                    className="flex items-center justify-between p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors group"
                                >
                                    <span className="font-medium">{item.question}</span>
                                    <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-violet-600 transition-colors" />
                                </Link>
                            </motion.div>
                        ))}
                    </div>
                    <div className="text-center mt-8">
                        <Button asChild variant="outline">
                            <Link href="/faq">Ver Todas as FAQ</Link>
                        </Button>
                    </div>
                </div>
            </section>

            {/* Contact */}
            <section className="py-12">
                <div className="max-w-6xl mx-auto px-4">
                    <Card className="border-0 shadow-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white">
                        <CardContent className="p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-center gap-4">
                                <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center">
                                    <MessageCircle className="h-8 w-8" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold">Não encontrou a resposta?</h3>
                                    <p className="text-violet-200">A nossa equipa está pronta para ajudar</p>
                                </div>
                            </div>
                            <Button asChild size="lg" className="bg-white text-violet-600 hover:bg-violet-50">
                                <Link href="/contact">Falar Connosco</Link>
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </section>
        </div>
    );
}
