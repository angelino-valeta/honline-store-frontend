'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Search, HelpCircle, MessageCircle, Phone, ChevronDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';

const faqCategories = [
    {
        id: 'orders',
        name: 'Pedidos e Entregas',
        icon: '📦',
        questions: [
            {
                question: 'Quanto tempo demora a entrega?',
                answer: 'O prazo de entrega varia conforme a sua localização. Para Luanda, entregamos em 24-48 horas. Para outras províncias, o prazo é de 3-7 dias úteis. Enviamos um código de rastreio assim que o seu pedido for despachado.',
            },
            {
                question: 'Entregam para todas as províncias de Angola?',
                answer: 'Sim! Entregamos para todas as 18 províncias de Angola. Os custos e prazos variam conforme a localização. Pode ver os detalhes no checkout.',
            },
            {
                question: 'Como posso rastrear o meu pedido?',
                answer: 'Após o envio, receberá um email com o código de rastreio. Pode também acompanhar o estado na sua conta, em "Meus Pedidos".',
            },
            {
                question: 'Posso escolher o dia e hora de entrega?',
                answer: 'Em Luanda, oferecemos opções de agendamento durante o checkout. Para outras províncias, trabalhamos com parceiros locais e a entrega é feita em horário comercial.',
            },
        ],
    },
    {
        id: 'payments',
        name: 'Pagamentos',
        icon: '💳',
        questions: [
            {
                question: 'Quais métodos de pagamento aceitam?',
                answer: 'Aceitamos várias formas de pagamento: Multicaixa Express, Unitel Money, Africell Money, Transferência Bancária (BAI, BFA, BIC) e cartões Visa/Mastercard através do portal Emis.',
            },
            {
                question: 'É seguro pagar online?',
                answer: 'Sim, absolutamente. Utilizamos encriptação SSL e todos os pagamentos são processados através de gateways certificados. Nunca guardamos dados completos de cartões nos nossos servidores.',
            },
            {
                question: 'Posso pagar na entrega?',
                answer: 'Oferecemos pagamento na entrega apenas para Luanda, com uma taxa adicional de 1.500 Kz. O pagamento pode ser feito em dinheiro ou Multicaixa Express.',
            },
            {
                question: 'Como funciona o pagamento por Multicaixa Express?',
                answer: 'Ao selecionar Multicaixa Express, receberá uma referência de pagamento. Marque *688# no seu telemóvel, selecione "Pagamento de Serviços" e introduza a entidade e referência fornecidas.',
            },
        ],
    },
    {
        id: 'returns',
        name: 'Devoluções e Trocas',
        icon: '🔄',
        questions: [
            {
                question: 'Qual é a política de devolução?',
                answer: 'Oferecemos 7 dias para devoluções a partir da data de entrega. O produto deve estar em perfeitas condições, com etiquetas e embalagem original. Produtos usados ou danificados não são aceites.',
            },
            {
                question: 'Como posso devolver um produto?',
                answer: 'Contacte o nosso suporte via email ou WhatsApp para iniciar o processo. Enviaremos instruções e, se estiver em Luanda, agendaremos a recolha. Para outras províncias, fornecemos uma etiqueta de envio.',
            },
            {
                question: 'Quanto tempo demora o reembolso?',
                answer: 'Após recebermos e verificarmos o produto, o reembolso é processado em até 5 dias úteis. O prazo de crédito na sua conta depende do método de pagamento original.',
            },
            {
                question: 'Posso trocar por outro tamanho?',
                answer: 'Sim! Trocas de tamanho são gratuitas. Contacte-nos e tratamos de tudo. A troca está sujeita à disponibilidade do novo tamanho pretendido.',
            },
        ],
    },
    {
        id: 'products',
        name: 'Produtos',
        icon: '👟',
        questions: [
            {
                question: 'Os produtos são originais?',
                answer: 'Sim, 100%! Trabalhamos apenas com distribuidores oficiais e somos revendedores autorizados. Todos os produtos vêm com garantia do fabricante.',
            },
            {
                question: 'Como escolho o tamanho certo?',
                answer: 'Cada produto tem uma tabela de medidas na página de detalhe. Se ainda tiver dúvidas, o nosso suporte pode ajudar. Recomendamos medir o pé em cm e comparar com a tabela.',
            },
            {
                question: 'Posso encomendar produtos que não estão disponíveis?',
                answer: 'Sim! Aceitamos encomendas especiais para produtos esgotados ou não listados. Contacte-nos com os detalhes e daremos informação sobre disponibilidade e prazos.',
            },
        ],
    },
    {
        id: 'account',
        name: 'Conta e Perfil',
        icon: '👤',
        questions: [
            {
                question: 'Como crio uma conta?',
                answer: 'Clique em "Registar" no topo da página e preencha os seus dados. Também pode registar-se durante o checkout. A conta permite acompanhar pedidos e guardar endereços.',
            },
            {
                question: 'Esqueci a minha senha, como recupero?',
                answer: 'Na página de login, clique em "Esqueci a senha". Enviaremos um link de recuperação para o seu email. O link é válido por 24 horas.',
            },
            {
                question: 'Como altero os meus dados pessoais?',
                answer: 'Aceda à sua conta e vá a "Configurações". Lá pode alterar nome, email, telefone e endereços guardados.',
            },
        ],
    },
];

export default function FAQPage() {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeCategory, setActiveCategory] = useState<string | null>(null);

    const filteredCategories = faqCategories.map((category) => ({
        ...category,
        questions: category.questions.filter(
            (q) =>
                q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                q.answer.toLowerCase().includes(searchQuery.toLowerCase())
        ),
    })).filter((category) => category.questions.length > 0);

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
                            <HelpCircle className="h-3 w-3 mr-1" />
                            Central de Ajuda
                        </Badge>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">Como Podemos Ajudar?</h1>
                        <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
                            Encontre respostas rápidas às suas dúvidas ou entre em contacto connosco
                        </p>

                        {/* Search */}
                        <div className="relative max-w-xl mx-auto">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Pesquisar perguntas..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-12 h-14 text-lg bg-white/10 border-white/20 text-white placeholder:text-white/50 focus:bg-white focus:text-foreground focus:placeholder:text-muted-foreground"
                            />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* FAQ Categories */}
            <section className="py-16 px-4 sm:px-6 lg:px-8">
                <div className="max-w-4xl mx-auto">
                    {/* Category Pills */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex flex-wrap gap-2 justify-center mb-12"
                    >
                        <Button
                            variant={activeCategory === null ? 'default' : 'outline'}
                            onClick={() => setActiveCategory(null)}
                            className={activeCategory === null ? 'bg-violet-600 hover:bg-violet-700' : ''}
                        >
                            Todas
                        </Button>
                        {faqCategories.map((category) => (
                            <Button
                                key={category.id}
                                variant={activeCategory === category.id ? 'default' : 'outline'}
                                onClick={() => setActiveCategory(category.id)}
                                className={activeCategory === category.id ? 'bg-violet-600 hover:bg-violet-700' : ''}
                            >
                                {category.icon} {category.name}
                            </Button>
                        ))}
                    </motion.div>

                    {/* FAQ Accordion */}
                    <div className="space-y-6">
                        {(activeCategory
                            ? filteredCategories.filter((c) => c.id === activeCategory)
                            : filteredCategories
                        ).map((category, catIndex) => (
                            <motion.div
                                key={category.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: catIndex * 0.1 }}
                            >
                                <Card className="border-0 shadow-lg overflow-hidden">
                                    <div className="bg-zinc-100 dark:bg-zinc-800/50 px-6 py-4">
                                        <h2 className="font-bold text-lg flex items-center gap-2">
                                            <span className="text-2xl">{category.icon}</span>
                                            {category.name}
                                        </h2>
                                    </div>
                                    <CardContent className="p-0">
                                        <Accordion type="single" collapsible>
                                            {category.questions.map((faq, index) => (
                                                <AccordionItem key={index} value={`${category.id}-${index}`} className="border-b last:border-b-0">
                                                    <AccordionTrigger className="px-6 py-4 hover:no-underline hover:bg-zinc-50 dark:hover:bg-zinc-800/30">
                                                        <span className="text-left font-medium">{faq.question}</span>
                                                    </AccordionTrigger>
                                                    <AccordionContent className="px-6 pb-4 text-muted-foreground">
                                                        {faq.answer}
                                                    </AccordionContent>
                                                </AccordionItem>
                                            ))}
                                        </Accordion>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>

                    {filteredCategories.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="text-center py-16"
                        >
                            <HelpCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                            <h3 className="text-xl font-semibold mb-2">Nenhum resultado encontrado</h3>
                            <p className="text-muted-foreground mb-6">
                                Tente pesquisar com outras palavras ou contacte-nos directamente
                            </p>
                        </motion.div>
                    )}
                </div>
            </section>

            {/* Still Need Help */}
            <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white dark:bg-zinc-900">
                <div className="max-w-4xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-10"
                    >
                        <h2 className="text-2xl font-bold mb-2">Ainda tem dúvidas?</h2>
                        <p className="text-muted-foreground">A nossa equipa está pronta para ajudar</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow h-full">
                                <CardContent className="p-6 flex flex-col items-center text-center h-full">
                                    <div className="w-14 h-14 rounded-2xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center mb-4">
                                        <MessageCircle className="h-7 w-7 text-violet-600" />
                                    </div>
                                    <h3 className="font-bold text-lg mb-2">Chat ao Vivo</h3>
                                    <p className="text-muted-foreground mb-4 flex-1">
                                        Fale connosco via WhatsApp para respostas imediatas
                                    </p>
                                    <Button className="bg-emerald-600 hover:bg-emerald-700">
                                        Iniciar Conversa
                                    </Button>
                                </CardContent>
                            </Card>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow h-full">
                                <CardContent className="p-6 flex flex-col items-center text-center h-full">
                                    <div className="w-14 h-14 rounded-2xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center mb-4">
                                        <Phone className="h-7 w-7 text-blue-600" />
                                    </div>
                                    <h3 className="font-bold text-lg mb-2">Ligue-nos</h3>
                                    <p className="text-muted-foreground mb-4 flex-1">
                                        Segunda a Sábado, das 08h às 18h
                                    </p>
                                    <Button variant="outline" asChild>
                                        <Link href="tel:+244923456789">+244 923 456 789</Link>
                                    </Button>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
}
