'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Scale, Shield, Eye, Database, UserCheck, Lock, Mail, FileText } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useStoreSettings } from '@/stores/store-settings-store';

const rights = [
    { icon: Eye, title: 'Acesso', desc: 'Direito de saber quais dados temos sobre si' },
    { icon: FileText, title: 'Retificação', desc: 'Corrigir dados incompletos ou incorretos' },
    { icon: Database, title: 'Portabilidade', desc: 'Receber os seus dados em formato digital' },
    { icon: UserCheck, title: 'Eliminação', desc: 'Solicitar a remoção dos seus dados pessoais' },
];

export default function LGPDPage() {
    const { settings } = useStoreSettings();
    const storeName = settings.identity?.name || 'Minha Loja';

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-28 pt-28 py-12">
            <div className="max-w-4xl mx-auto px-4">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center mx-auto mb-6">
                        <Scale className="h-10 w-10 text-white" />
                    </div>
                    <Badge className="mb-4 bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                        Lei de Proteção de Dados
                    </Badge>
                    <h1 className="text-3xl font-bold mb-4">Proteção de Dados Pessoais</h1>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        A {storeName} está comprometida com a proteção dos seus dados pessoais,
                        em conformidade com as leis de proteção de dados de Angola.
                    </p>
                </motion.div>

                {/* Your Rights */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="mb-8"
                >
                    <h2 className="text-2xl font-bold mb-6 text-center">Os Seus Direitos</h2>
                    <div className="grid gap-4 sm:grid-cols-2">
                        {rights.map((right, i) => (
                            <Card key={i} className="border-0 shadow-lg">
                                <CardContent className="p-6 flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center shrink-0">
                                        <right.icon className="h-6 w-6 text-blue-600" />
                                    </div>
                                    <div>
                                        <h3 className="font-semibold mb-1">{right.title}</h3>
                                        <p className="text-sm text-muted-foreground">{right.desc}</p>
                                    </div>
                                </CardContent>
                            </Card>
                        ))}
                    </div>
                </motion.div>

                {/* Content Sections */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="space-y-6"
                >
                    <Card className="border-0 shadow-xl">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Database className="h-5 w-5 text-violet-600" />
                                Dados que Recolhemos
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="prose dark:prose-invert max-w-none">
                            <ul className="text-muted-foreground space-y-2">
                                <li>Dados de identificação (nome, email, telefone)</li>
                                <li>Dados de localização (endereço de entrega)</li>
                                <li>Dados de transação (histórico de compras)</li>
                                <li>Dados de navegação (cookies, preferências)</li>
                            </ul>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-xl">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Shield className="h-5 w-5 text-violet-600" />
                                Como Protegemos os Seus Dados
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="prose dark:prose-invert max-w-none">
                            <ul className="text-muted-foreground space-y-2">
                                <li>Encriptação SSL em todas as comunicações</li>
                                <li>Armazenamento seguro com acesso restrito</li>
                                <li>Auditorias de segurança regulares</li>
                                <li>Formação contínua da equipa em proteção de dados</li>
                            </ul>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-xl">
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2">
                                <Lock className="h-5 w-5 text-violet-600" />
                                Exercer os Seus Direitos
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="prose dark:prose-invert max-w-none">
                            <p className="text-muted-foreground mb-4">
                                Para exercer qualquer um dos seus direitos de proteção de dados,
                                pode contactar o nosso Encarregado de Proteção de Dados através dos seguintes meios:
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Button asChild>
                                    <Link href="mailto:dpo@cassilosport.ao">
                                        <Mail className="h-4 w-4 mr-2" />
                                        dpo@cassilosport.ao
                                    </Link>
                                </Button>
                                <Button asChild variant="outline">
                                    <Link href="/contact?subject=Proteção de Dados">
                                        Formulário de Contacto
                                    </Link>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </motion.div>

                {/* Note */}
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="text-center text-sm text-muted-foreground mt-8"
                >
                    Para mais informações, consulte a nossa{' '}
                    <Link href="/privacy" className="text-violet-600 hover:underline">Política de Privacidade</Link> completa.
                </motion.p>
            </div>
        </div>
    );
}
