'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    MapPin,
    Award,
    Users,
    Truck,
    Heart,
    Target,
    ArrowRight,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useStoreSettings } from '@/stores/store-settings-store';

const stats = [
    { value: '5,000+', label: 'Clientes Satisfeitos' },
    { value: '18', label: 'Províncias Atendidas' },
    { value: '10,000+', label: 'Produtos Disponíveis' },
    { value: '99%', label: 'Entregas no Prazo' },
];

const values = [
    {
        icon: Award,
        title: 'Qualidade Premium',
        description: 'Parceiros oficiais das melhores marcas mundiais de equipamento desportivo.',
        color: 'from-violet-500 to-purple-600',
    },
    {
        icon: Truck,
        title: 'Entrega Rápida',
        description: 'Enviamos para todas as 18 províncias de Angola com entregas seguras.',
        color: 'from-blue-500 to-cyan-600',
    },
    {
        icon: Heart,
        title: 'Paixão pelo Desporto',
        description: 'Somos atletas e amantes do desporto, entendemos as suas necessidades.',
        color: 'from-red-500 to-rose-600',
    },
    {
        icon: Users,
        title: 'Suporte Dedicado',
        description: 'Equipa de atendimento disponível 7 dias por semana para ajudá-lo.',
        color: 'from-emerald-500 to-teal-600',
    },
];

const team = [
    {
        name: 'António Cassilo',
        role: 'Fundador & CEO',
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    },
    {
        name: 'Maria Domingos',
        role: 'Directora Comercial',
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    },
    {
        name: 'Pedro Santos',
        role: 'Director de Operações',
        image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    },
];

export default function AboutPage() {
    const { settings } = useStoreSettings();
    const storeName = settings.identity?.name || 'Minha Loja';

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
            {/* Hero Section */}
            <section className="relative pt-28 py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600" />
                <div className="absolute inset-0">
                    <div className="absolute top-20 left-20 w-72 h-72 bg-white/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-20 right-20 w-96 h-96 bg-fuchsia-500/20 rounded-full blur-3xl" />
                </div>
                <div className="max-w-7xl mx-auto relative">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center text-white"
                    >
                        <Badge className="mb-4 bg-white/10 border-white/20 text-white">
                            Desde 2018 em Angola
                        </Badge>
                        <h1 className="text-4xl md:text-6xl font-bold mb-6">
                            Sobre a{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-violet-200">
                                {storeName}
                            </span>
                        </h1>
                        <p className="text-xl text-white/80 max-w-3xl mx-auto mb-8">
                            Nascemos da paixão pelo desporto e pela vontade de trazer aos angolanos
                            acesso aos melhores equipamentos e marcas do mundo.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="relative -mt-12 px-4 sm:px-6 lg:px-8 z-10">
                <div className="max-w-5xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <Card className="border-0 shadow-2xl">
                            <CardContent className="p-8">
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                                    {stats.map((stat, index) => (
                                        <motion.div
                                            key={stat.label}
                                            initial={{ opacity: 0, y: 20 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            transition={{ delay: index * 0.1 }}
                                            viewport={{ once: true }}
                                            className="text-center"
                                        >
                                            <p className="text-3xl md:text-4xl font-bold text-violet-600 mb-1">
                                                {stat.value}
                                            </p>
                                            <p className="text-sm text-muted-foreground">{stat.label}</p>
                                        </motion.div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <Badge className="mb-4 bg-violet-100 text-violet-700 border-0">
                                <Target className="h-3 w-3 mr-1" />
                                A Nossa História
                            </Badge>
                            <h2 className="text-3xl md:text-4xl font-bold mb-6">
                                De uma ideia à maior loja de desporto online de Angola
                            </h2>
                            <div className="space-y-4 text-muted-foreground">
                                <p>
                                    A {storeName} nasceu em 2018, quando o nosso fundador, António Cassilo,
                                    percebeu a dificuldade que os atletas angolanos enfrentavam para encontrar
                                    equipamento desportivo de qualidade no país.
                                </p>
                                <p>
                                    Começámos como uma pequena loja em Luanda, importando produtos sob encomenda.
                                    Hoje, somos a maior plataforma de e-commerce de artigos desportivos em Angola,
                                    com entrega para todas as 18 províncias.
                                </p>
                                <p>
                                    A nossa missão é clara: democratizar o acesso ao desporto, oferecendo produtos
                                    autênticos das melhores marcas mundiais a preços justos e com atendimento de excelência.
                                </p>
                            </div>
                            <Button className="mt-8 bg-violet-600 hover:bg-violet-700" asChild>
                                <Link href="/products">
                                    Explorar Produtos
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </motion.div>
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                                <Image
                                    src="https://images.unsplash.com/photo-1517466787929-bc90951d0974?w=800"
                                    alt={`${storeName} Store`}
                                    fill
                                    className="object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-6 -left-6 bg-violet-600 text-white p-6 rounded-2xl shadow-xl">
                                <p className="text-4xl font-bold">7+</p>
                                <p className="text-violet-200">Anos de Experiência</p>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-zinc-900">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">Os Nossos Valores</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Princípios que guiam tudo o que fazemos na {storeName}
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((value, index) => (
                            <motion.div
                                key={value.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <Card className="h-full border-0 shadow-lg hover:shadow-xl transition-shadow group">
                                    <CardContent className="p-6 text-center">
                                        <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${value.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                                            <value.icon className="h-7 w-7 text-white" />
                                        </div>
                                        <h3 className="font-bold text-lg mb-2">{value.title}</h3>
                                        <p className="text-sm text-muted-foreground">{value.description}</p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-12"
                    >
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">A Nossa Equipa</h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">
                            Apaixonados pelo desporto, dedicados a si
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
                        {team.map((member, index) => (
                            <motion.div
                                key={member.name}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="text-center"
                            >
                                <div className="w-32 h-32 rounded-full overflow-hidden mx-auto mb-4 shadow-lg ring-4 ring-violet-100">
                                    <Image
                                        src={member.image}
                                        alt={member.name}
                                        width={128}
                                        height={128}
                                        className="object-cover w-full h-full"
                                    />
                                </div>
                                <h3 className="font-bold text-lg">{member.name}</h3>
                                <p className="text-sm text-muted-foreground">{member.role}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Location */}
            <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-violet-600 to-purple-700 text-white">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <MapPin className="h-12 w-12 mx-auto mb-6 opacity-80" />
                        <h2 className="text-3xl font-bold mb-4">Visite-nos em Luanda</h2>
                        <p className="text-xl text-white/80 mb-4">
                            Rua Comandante Che Guevara, 123, Ingombota<br />
                            Luanda, Angola
                        </p>
                        <p className="text-white/60 mb-8">
                            Seg-Sáb: 08h00-18h00 | Tel: +244 923 456 789
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <Button size="lg" variant="secondary" asChild>
                                <Link href="/contact">Entrar em Contacto</Link>
                            </Button>
                            <Button size="lg" className="bg-white/10 border-2 border-white text-white hover:bg-white/20" asChild>
                                <Link href="/products">Ver Produtos Online</Link>
                            </Button>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
