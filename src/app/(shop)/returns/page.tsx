'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { RotateCcw, ArrowLeft, Package, Clock, CheckCircle, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';

const returnSteps = [
    {
        step: 1,
        title: 'Inicie o Pedido',
        description: 'Contacte o nosso suporte via WhatsApp ou email indicando o número do pedido e motivo da devolução.',
        icon: Package,
    },
    {
        step: 2,
        title: 'Aprovação',
        description: 'A nossa equipa analisará o pedido em até 24 horas e enviará instruções de envio.',
        icon: CheckCircle,
    },
    {
        step: 3,
        title: 'Envio do Produto',
        description: 'Embale o produto na embalagem original e envie para o endereço indicado ou aguarde a recolha.',
        icon: RotateCcw,
    },
    {
        step: 4,
        title: 'Reembolso',
        description: 'Após verificação, o reembolso é processado em até 5 dias úteis para o método de pagamento original.',
        icon: Clock,
    },
];

const faqItems = [
    {
        question: 'Qual é o prazo para devoluções?',
        answer: 'Tem 7 dias após a entrega para solicitar a devolução de qualquer produto. O prazo começa a contar a partir da data de receção confirmada.',
    },
    {
        question: 'Quais produtos podem ser devolvidos?',
        answer: 'Todos os produtos podem ser devolvidos desde que estejam em perfeitas condições, não utilizados, com etiquetas originais e embalagem intacta. Excepções: roupa interior, artigos de higiene pessoal e produtos personalizados.',
    },
    {
        question: 'Quem paga os custos de envio da devolução?',
        answer: 'Se a devolução for por defeito ou erro nosso, cobrimos todos os custos. Para outras situações (mudança de ideias, tamanho errado), os custos de envio são da responsabilidade do cliente.',
    },
    {
        question: 'Posso trocar por outro tamanho ou cor?',
        answer: 'Sim! Trocas de tamanho ou cor do mesmo produto são gratuitas, sujeitas à disponibilidade. Contacte-nos e tratamos de tudo.',
    },
    {
        question: 'Como recebo o reembolso?',
        answer: 'O reembolso é feito pelo mesmo método de pagamento original. Multicaixa Express: até 24h. Transferência bancária: 2-5 dias úteis. Cartão: até 10 dias úteis (depende do banco).',
    },
    {
        question: 'Recebi um produto danificado, o que faço?',
        answer: 'Lamentamos o ocorrido! Tire fotos do produto e embalagem, e contacte-nos imediatamente. Enviaremos um novo produto ou processamos o reembolso total, sem custos para si.',
    },
];

export default function ReturnsPage() {
    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
            {/* Hero Section */}
            <section className="relative pt-28 py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-10 left-20 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-10 right-20 w-80 h-80 bg-fuchsia-500/20 rounded-full blur-3xl" />
                </div>
                <div className="max-w-4xl mx-auto relative">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center text-white"
                    >
                        <Badge className="mb-4 bg-white/10 border-white/20 text-white">
                            <RotateCcw className="h-3 w-3 mr-1" />
                            Garantia de Satisfação
                        </Badge>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">Devoluções e Reembolsos</h1>
                        <p className="text-xl text-white/80 max-w-2xl mx-auto">
                            A sua satisfação é a nossa prioridade. Devoluções fáceis em até 7 dias.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* How It Works */}
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl font-bold mb-4">Como Funciona</h2>
                        <p className="text-muted-foreground">Processo simples em 4 passos</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {returnSteps.map((item, index) => (
                            <motion.div
                                key={item.step}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <Card className="h-full border-0 shadow-lg text-center relative overflow-hidden group hover:shadow-xl transition-shadow">
                                    <CardContent className="p-6">
                                        <div className="absolute -right-4 -top-4 text-8xl font-bold text-violet-100 dark:text-violet-900/30">
                                            {item.step}
                                        </div>
                                        <div className="relative">
                                            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
                                                <item.icon className="h-7 w-7 text-white" />
                                            </div>
                                            <h3 className="font-bold text-lg mb-2">{item.title}</h3>
                                            <p className="text-sm text-muted-foreground">{item.description}</p>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Important Notice */}
            <section className="py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <Card className="border-0 shadow-lg bg-amber-50 dark:bg-amber-900/20 border-l-4 border-l-amber-500">
                            <CardContent className="p-6 flex gap-4">
                                <AlertCircle className="h-6 w-6 text-amber-600 flex-shrink-0 mt-0.5" />
                                <div>
                                    <h3 className="font-bold text-lg mb-2">Importante</h3>
                                    <ul className="text-sm text-muted-foreground space-y-1">
                                        <li>• O produto deve estar em condições originais, sem uso</li>
                                        <li>• Etiquetas e embalagem original devem estar intactas</li>
                                        <li>• É necessário apresentar comprovativo de compra</li>
                                        <li>• Produtos personalizados não são elegíveis para devolução</li>
                                    </ul>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-zinc-900">
                <div className="max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-10"
                    >
                        <h2 className="text-3xl font-bold mb-4">Perguntas Frequentes</h2>
                        <p className="text-muted-foreground">Respostas às dúvidas mais comuns sobre devoluções</p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <Card className="border-0 shadow-lg">
                            <CardContent className="p-0">
                                <Accordion type="single" collapsible>
                                    {faqItems.map((item, index) => (
                                        <AccordionItem key={index} value={`item-${index}`} className="border-b last:border-b-0">
                                            <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-zinc-50 dark:hover:bg-zinc-800/30">
                                                <span className="text-left font-medium">{item.question}</span>
                                            </AccordionTrigger>
                                            <AccordionContent className="px-6 pb-4 text-muted-foreground">
                                                {item.answer}
                                            </AccordionContent>
                                        </AccordionItem>
                                    ))}
                                </Accordion>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </section>

            {/* Contact CTA */}
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <Card className="border-0 shadow-xl bg-gradient-to-br from-violet-600 to-purple-700 text-white overflow-hidden">
                            <CardContent className="p-8 text-center relative">
                                <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
                                <div className="relative">
                                    <h3 className="text-2xl font-bold mb-4">Precisa de Ajuda?</h3>
                                    <p className="text-white/80 mb-6 max-w-md mx-auto">
                                        A nossa equipa está disponível para ajudar com qualquer questão sobre devoluções ou reembolsos.
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                        <Button size="lg" variant="secondary" asChild>
                                            <Link href="/contact">Contactar Suporte</Link>
                                        </Button>
                                        <Button size="lg" className="bg-white/10 border-2 border-white text-white hover:bg-white/20" asChild>
                                            <Link href="/faq">Ver FAQ Completa</Link>
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </section>

            {/* Back Link */}
            <section className="pb-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto text-center">
                    <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-foreground">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Voltar à Página Inicial
                    </Link>
                </div>
            </section>
        </div>
    );
}
