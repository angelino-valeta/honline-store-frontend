'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Briefcase, MapPin, Clock, ArrowRight, Users, Heart, Zap, Award } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const openPositions = [
    {
        id: 1,
        title: 'Gestor de Loja',
        department: 'Operações',
        location: 'Luanda',
        type: 'Tempo Integral',
    },
    {
        id: 2,
        title: 'Desenvolvedor Frontend',
        department: 'Tecnologia',
        location: 'Remoto',
        type: 'Tempo Integral',
    },
    {
        id: 3,
        title: 'Especialista em Marketing Digital',
        department: 'Marketing',
        location: 'Luanda',
        type: 'Tempo Integral',
    },
    {
        id: 4,
        title: 'Atendimento ao Cliente',
        department: 'Suporte',
        location: 'Luanda',
        type: 'Part-time',
    },
];

const benefits = [
    { icon: Heart, title: 'Saúde', desc: 'Plano de saúde completo' },
    { icon: Zap, title: 'Crescimento', desc: 'Plano de carreira estruturado' },
    { icon: Users, title: 'Equipa', desc: 'Ambiente colaborativo' },
    { icon: Award, title: 'Descontos', desc: 'Até 50% em produtos' },
];

export default function CareersPage() {
    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
            {/* Hero */}
            <section className="bg-gradient-to-br from-violet-600 to-purple-700 pt-28 py-20">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                        <Badge className="mb-4 bg-white/10 backdrop-blur-md text-white border-white/20">
                            <Briefcase className="h-4 w-4 mr-2" />
                            Carreiras
                        </Badge>
                        <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            Junte-se à Nossa Equipa
                        </h1>
                        <p className="text-xl text-violet-200 max-w-2xl mx-auto">
                            Faça parte de uma empresa em crescimento que valoriza inovação, qualidade e pessoas.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Benefits */}
            <section className="py-12 -mt-8">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {benefits.map((b, i) => (
                            <motion.div
                                key={b.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="border-0 shadow-lg text-center">
                                    <CardContent className="p-6">
                                        <div className="w-12 h-12 rounded-full bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center mx-auto mb-3">
                                            <b.icon className="h-6 w-6 text-violet-600" />
                                        </div>
                                        <h3 className="font-semibold">{b.title}</h3>
                                        <p className="text-sm text-muted-foreground">{b.desc}</p>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Open Positions */}
            <section className="py-12">
                <div className="max-w-4xl mx-auto px-4">
                    <h2 className="text-2xl font-bold mb-8 text-center">Vagas Abertas</h2>
                    <div className="space-y-4">
                        {openPositions.map((job, i) => (
                            <motion.div
                                key={job.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                                    <CardContent className="p-6 flex items-center justify-between">
                                        <div>
                                            <h3 className="font-semibold text-lg">{job.title}</h3>
                                            <div className="flex flex-wrap items-center gap-3 mt-2 text-sm text-muted-foreground">
                                                <span className="flex items-center gap-1">
                                                    <Briefcase className="h-4 w-4" /> {job.department}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <MapPin className="h-4 w-4" /> {job.location}
                                                </span>
                                                <span className="flex items-center gap-1">
                                                    <Clock className="h-4 w-4" /> {job.type}
                                                </span>
                                            </div>
                                        </div>
                                        <Button asChild>
                                            <Link href={`/contact?subject=Candidatura: ${job.title}`}>
                                                Candidatar
                                                <ArrowRight className="ml-2 h-4 w-4" />
                                            </Link>
                                        </Button>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-12">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <p className="text-muted-foreground mb-4">
                        Não encontrou uma vaga para si? Envie o seu currículo para futuras oportunidades.
                    </p>
                    <Button asChild variant="outline" size="lg">
                        <Link href="/contact?subject=Candidatura Espontânea">Enviar Candidatura Espontânea</Link>
                    </Button>
                </div>
            </section>
        </div>
    );
}
