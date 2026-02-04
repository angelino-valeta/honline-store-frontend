'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Newspaper, Download, Mail, Camera, Award, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useStoreSettings } from '@/stores/store-settings-store';

const awards = [
    { year: '2025', title: 'Melhor E-commerce de Desporto em Angola' },
    { year: '2024', title: 'Prémio Inovação Digital' },
];

export default function PressPage() {
    const { settings } = useStoreSettings();
    const storeName = settings.identity?.name || 'Minha Loja';

    const pressReleases = [
        {
            title: `${storeName} Expande Operações para Benguela`,
            date: '15 Jan 2026',
            category: 'Expansão',
        },
        {
            title: 'Parceria com Federação Angolana de Atletismo Anunciada',
            date: '10 Jan 2026',
            category: 'Parceria',
        },
        {
            title: `${storeName} Atinge 50.000 Clientes`,
            date: '5 Jan 2026',
            category: 'Marco',
        },
    ];

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-28 pt-28 py-12">
            <div className="max-w-5xl mx-auto px-4">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center mx-auto mb-6">
                        <Newspaper className="h-10 w-10 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold mb-4">Imprensa</h1>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        Sala de imprensa da {storeName}. Encontre comunicados, recursos de marca e contactos para media.
                    </p>
                </motion.div>

                <div className="grid gap-8 md:grid-cols-2">
                    {/* Press Releases */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                    >
                        <Card className="border-0 shadow-xl h-full">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Calendar className="h-5 w-5 text-violet-600" />
                                    Comunicados de Imprensa
                                </CardTitle>
                            </CardHeader>
                            <CardContent>
                                <div className="space-y-4">
                                    {pressReleases.map((pr, i) => (
                                        <div key={i} className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800 hover:bg-violet-50 dark:hover:bg-violet-900/20 transition-colors cursor-pointer">
                                            <div className="flex items-center justify-between mb-2">
                                                <Badge variant="secondary">{pr.category}</Badge>
                                                <span className="text-sm text-muted-foreground">{pr.date}</span>
                                            </div>
                                            <h4 className="font-semibold">{pr.title}</h4>
                                        </div>
                                    ))}
                                </div>
                            </CardContent>
                        </Card>
                    </motion.div>

                    {/* Brand Resources */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        <Card className="border-0 shadow-xl h-full">
                            <CardHeader>
                                <CardTitle className="flex items-center gap-2">
                                    <Camera className="h-5 w-5 text-violet-600" />
                                    Recursos de Marca
                                </CardTitle>
                                <CardDescription>Logótipos, fotos e recursos para media</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <Button variant="outline" className="w-full justify-start">
                                    <Download className="h-4 w-4 mr-2" />
                                    Kit de Imprensa (ZIP)
                                </Button>
                                <Button variant="outline" className="w-full justify-start">
                                    <Download className="h-4 w-4 mr-2" />
                                    Logótipo (PNG/SVG)
                                </Button>
                                <Button variant="outline" className="w-full justify-start">
                                    <Download className="h-4 w-4 mr-2" />
                                    Fotos de Produto
                                </Button>
                            </CardContent>
                        </Card>
                    </motion.div>
                </div>

                {/* Awards */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="mt-8"
                >
                    <Card className="border-0 shadow-xl">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Award className="h-5 w-5 text-yellow-500" />
                                Prémios e Reconhecimentos
                            </CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap gap-4">
                                {awards.map((award, i) => (
                                    <Badge key={i} variant="secondary" className="px-4 py-2 text-base">
                                        <span className="font-bold text-violet-600 mr-2">{award.year}</span>
                                        {award.title}
                                    </Badge>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Contact */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="mt-8"
                >
                    <Card className="border-0 shadow-xl bg-gradient-to-r from-violet-600 to-purple-600 text-white">
                        <CardContent className="p-8 flex flex-col md:flex-row items-center justify-between gap-6">
                            <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-full bg-white/10 flex items-center justify-center">
                                    <Mail className="h-7 w-7" />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Contacto para Imprensa</h3>
                                    <p className="text-violet-200">imprensa@cassilosport.ao</p>
                                </div>
                            </div>
                            <Button asChild size="lg" className="bg-white text-violet-600 hover:bg-violet-50">
                                <Link href="mailto:imprensa@cassilosport.ao">Enviar Email</Link>
                            </Button>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
}
