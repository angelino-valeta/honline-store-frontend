'use client';

import { motion } from 'framer-motion';
import { Cookie, Settings, BarChart3, Shield, ToggleRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Switch } from '@/components/ui/switch';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';

export default function CookiesPage() {
    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-28 pt-28 py-12">
            <div className="max-w-4xl mx-auto px-4">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-12"
                >
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-amber-600 flex items-center justify-center mx-auto mb-6">
                        <Cookie className="h-10 w-10 text-white" />
                    </div>
                    <h1 className="text-3xl font-bold mb-4">Política de Cookies</h1>
                    <p className="text-muted-foreground">
                        Última atualização: Janeiro de 2026
                    </p>
                </motion.div>

                {/* Content */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="space-y-6"
                >
                    <Card className="border-0 shadow-xl">
                        <CardHeader>
                            <CardTitle>O que são Cookies?</CardTitle>
                        </CardHeader>
                        <CardContent className="prose dark:prose-invert max-w-none">
                            <p className="text-muted-foreground">
                                Cookies são pequenos ficheiros de texto armazenados no seu dispositivo quando visita o nosso site.
                                Eles ajudam-nos a melhorar a sua experiência, lembrar as suas preferências e fornecer conteúdo relevante.
                            </p>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-xl">
                        <CardHeader>
                            <CardTitle>Tipos de Cookies que Utilizamos</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {[
                                {
                                    icon: Shield,
                                    title: 'Cookies Essenciais',
                                    desc: 'Necessários para o funcionamento básico do site. Não podem ser desativados.',
                                    required: true,
                                },
                                {
                                    icon: Settings,
                                    title: 'Cookies de Preferências',
                                    desc: 'Lembram as suas configurações, como idioma e moeda preferida.',
                                    required: false,
                                },
                                {
                                    icon: BarChart3,
                                    title: 'Cookies de Análise',
                                    desc: 'Ajudam-nos a entender como os visitantes utilizam o site.',
                                    required: false,
                                },
                                {
                                    icon: ToggleRight,
                                    title: 'Cookies de Marketing',
                                    desc: 'Usados para mostrar anúncios relevantes baseados nos seus interesses.',
                                    required: false,
                                },
                            ].map((cookie, i) => (
                                <div key={i} className="flex items-start justify-between p-4 rounded-xl bg-zinc-50 dark:bg-zinc-800">
                                    <div className="flex items-start gap-4">
                                        <div className="w-10 h-10 rounded-full bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center shrink-0">
                                            <cookie.icon className="h-5 w-5 text-violet-600" />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2 mb-1">
                                                <h4 className="font-semibold">{cookie.title}</h4>
                                                {cookie.required && (
                                                    <Badge variant="secondary">Obrigatório</Badge>
                                                )}
                                            </div>
                                            <p className="text-sm text-muted-foreground">{cookie.desc}</p>
                                        </div>
                                    </div>
                                    <Switch defaultChecked={cookie.required} disabled={cookie.required} />
                                </div>
                            ))}
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-xl">
                        <CardHeader>
                            <CardTitle>Gerir as suas Preferências</CardTitle>
                        </CardHeader>
                        <CardContent className="prose dark:prose-invert max-w-none">
                            <p className="text-muted-foreground mb-4">
                                Pode alterar as suas preferências de cookies a qualquer momento. A maioria dos navegadores também
                                permite bloquear cookies nas configurações. Note que desativar alguns cookies pode afetar a
                                funcionalidade do site.
                            </p>
                            <Button>Guardar Preferências</Button>
                        </CardContent>
                    </Card>

                    <Card className="border-0 shadow-xl">
                        <CardHeader>
                            <CardTitle>Mais Informações</CardTitle>
                        </CardHeader>
                        <CardContent className="prose dark:prose-invert max-w-none">
                            <p className="text-muted-foreground">
                                Para mais detalhes sobre como utilizamos e protegemos os seus dados, consulte a nossa{' '}
                                <a href="/privacy" className="text-violet-600 hover:underline">Política de Privacidade</a>.
                                Se tiver dúvidas, contacte-nos através de{' '}
                                <a href="mailto:privacidade@cassilosport.ao" className="text-violet-600 hover:underline">
                                    privacidade@cassilosport.ao
                                </a>.
                            </p>
                        </CardContent>
                    </Card>
                </motion.div>
            </div>
        </div>
    );
}
