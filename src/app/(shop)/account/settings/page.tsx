'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
    ArrowLeft,
    Settings,
    User,
    Bell,
    Lock,
    Globe,
    Moon,
    Sun,
    Loader2,
    Save,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { useAuthStore } from '@/stores/auth-store';
import { toast } from 'sonner';

const profileSchema = z.object({
    name: z.string().min(2, 'Nome é obrigatório'),
    email: z.string().email('Email inválido'),
    phone: z.string().optional(),
});

type ProfileFormData = z.infer<typeof profileSchema>;

export default function SettingsPage() {
    const { user } = useAuthStore();
    const [isLoading, setIsLoading] = useState(false);
    const [notifications, setNotifications] = useState({
        orders: true,
        promotions: true,
        newsletter: false,
        security: true,
    });
    const [theme, setTheme] = useState<'light' | 'dark' | 'system'>('system');

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ProfileFormData>({
        resolver: zodResolver(profileSchema),
        defaultValues: {
            name: user?.name || 'João Sebastião',
            email: user?.email || 'joao.sebastiao@email.ao',
            phone: '+244 923 456 789',
        },
    });

    const onSubmit = async (data: ProfileFormData) => {
        setIsLoading(true);
        await new Promise((resolve) => setTimeout(resolve, 1500));
        setIsLoading(false);
        toast.success('Perfil atualizado com sucesso!');
    };

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-28 py-28 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <Link href="/account" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-4">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Voltar à Conta
                    </Link>
                    <h1 className="text-3xl font-bold flex items-center gap-3">
                        <Settings className="h-8 w-8 text-violet-600" />
                        Configurações
                    </h1>
                    <p className="text-muted-foreground">Gerencie o seu perfil e preferências</p>
                </motion.div>

                {/* Tabs */}
                <Tabs defaultValue="profile" className="space-y-6">
                    <TabsList className="w-full grid grid-cols-3 lg:w-auto lg:inline-flex">
                        <TabsTrigger value="profile" className="gap-2">
                            <User className="h-4 w-4" />
                            Perfil
                        </TabsTrigger>
                        <TabsTrigger value="notifications" className="gap-2">
                            <Bell className="h-4 w-4" />
                            Notificações
                        </TabsTrigger>
                        <TabsTrigger value="preferences" className="gap-2">
                            <Globe className="h-4 w-4" />
                            Preferências
                        </TabsTrigger>
                    </TabsList>

                    {/* Profile Tab */}
                    <TabsContent value="profile">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <Card className="border-0 shadow-lg">
                                <CardHeader>
                                    <CardTitle>Informações Pessoais</CardTitle>
                                    <CardDescription>
                                        Atualize os seus dados de contacto
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                        <div className="space-y-4">
                                            <div className="space-y-2">
                                                <Label htmlFor="name">Nome Completo</Label>
                                                <Input id="name" {...register('name')} />
                                                {errors.name && (
                                                    <p className="text-sm text-red-500">{errors.name.message}</p>
                                                )}
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="email">Email</Label>
                                                <Input id="email" type="email" {...register('email')} />
                                                {errors.email && (
                                                    <p className="text-sm text-red-500">{errors.email.message}</p>
                                                )}
                                            </div>
                                            <div className="space-y-2">
                                                <Label htmlFor="phone">Telefone</Label>
                                                <Input id="phone" {...register('phone')} />
                                            </div>
                                        </div>
                                        <Button
                                            type="submit"
                                            className="bg-violet-600 hover:bg-violet-700"
                                            disabled={isLoading}
                                        >
                                            {isLoading ? (
                                                <>
                                                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                    A guardar...
                                                </>
                                            ) : (
                                                <>
                                                    <Save className="mr-2 h-4 w-4" />
                                                    Guardar Alterações
                                                </>
                                            )}
                                        </Button>
                                    </form>
                                </CardContent>
                            </Card>

                            <Card className="border-0 shadow-lg mt-6">
                                <CardHeader>
                                    <div className="flex items-center gap-2">
                                        <Lock className="h-5 w-5 text-muted-foreground" />
                                        <CardTitle>Segurança</CardTitle>
                                    </div>
                                    <CardDescription>
                                        Altere a sua senha
                                    </CardDescription>
                                </CardHeader>
                                <CardContent>
                                    <Button variant="outline">Alterar Senha</Button>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </TabsContent>

                    {/* Notifications Tab */}
                    <TabsContent value="notifications">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <Card className="border-0 shadow-lg">
                                <CardHeader>
                                    <CardTitle>Notificações por Email</CardTitle>
                                    <CardDescription>
                                        Escolha quais notificações deseja receber
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium">Atualizações de Pedidos</p>
                                            <p className="text-sm text-muted-foreground">
                                                Receba notificações sobre o estado dos seus pedidos
                                            </p>
                                        </div>
                                        <Switch
                                            checked={notifications.orders}
                                            onCheckedChange={(checked) => setNotifications({ ...notifications, orders: checked })}
                                        />
                                    </div>
                                    <Separator />
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium">Promoções e Ofertas</p>
                                            <p className="text-sm text-muted-foreground">
                                                Seja o primeiro a saber das nossas promoções
                                            </p>
                                        </div>
                                        <Switch
                                            checked={notifications.promotions}
                                            onCheckedChange={(checked) => setNotifications({ ...notifications, promotions: checked })}
                                        />
                                    </div>
                                    <Separator />
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium">Newsletter</p>
                                            <p className="text-sm text-muted-foreground">
                                                Dicas de treino, novidades e tendências
                                            </p>
                                        </div>
                                        <Switch
                                            checked={notifications.newsletter}
                                            onCheckedChange={(checked) => setNotifications({ ...notifications, newsletter: checked })}
                                        />
                                    </div>
                                    <Separator />
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium">Alertas de Segurança</p>
                                            <p className="text-sm text-muted-foreground">
                                                Notificações importantes sobre a sua conta
                                            </p>
                                        </div>
                                        <Switch
                                            checked={notifications.security}
                                            onCheckedChange={(checked) => setNotifications({ ...notifications, security: checked })}
                                        />
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </TabsContent>

                    {/* Preferences Tab */}
                    <TabsContent value="preferences">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <Card className="border-0 shadow-lg">
                                <CardHeader>
                                    <CardTitle>Aparência</CardTitle>
                                    <CardDescription>
                                        Personalize a aparência da plataforma
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="font-medium">Tema</p>
                                            <p className="text-sm text-muted-foreground">
                                                Escolha entre modo claro, escuro ou automático
                                            </p>
                                        </div>
                                        <Select value={theme} onValueChange={(value: 'light' | 'dark' | 'system') => setTheme(value)}>
                                            <SelectTrigger className="w-40">
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="light">
                                                    <div className="flex items-center gap-2">
                                                        <Sun className="h-4 w-4" />
                                                        Claro
                                                    </div>
                                                </SelectItem>
                                                <SelectItem value="dark">
                                                    <div className="flex items-center gap-2">
                                                        <Moon className="h-4 w-4" />
                                                        Escuro
                                                    </div>
                                                </SelectItem>
                                                <SelectItem value="system">
                                                    <div className="flex items-center gap-2">
                                                        <Globe className="h-4 w-4" />
                                                        Sistema
                                                    </div>
                                                </SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </CardContent>
                            </Card>

                            <Card className="border-0 shadow-lg mt-6">
                                <CardHeader>
                                    <CardTitle>Idioma e Região</CardTitle>
                                    <CardDescription>
                                        Defina as suas preferências regionais
                                    </CardDescription>
                                </CardHeader>
                                <CardContent className="space-y-6">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label>Idioma</Label>
                                            <Select defaultValue="pt-AO">
                                                <SelectTrigger>
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="pt-AO">Português (Angola)</SelectItem>
                                                    <SelectItem value="pt-PT">Português (Portugal)</SelectItem>
                                                    <SelectItem value="en">English</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div className="space-y-2">
                                            <Label>Moeda</Label>
                                            <Select defaultValue="AOA">
                                                <SelectTrigger>
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="AOA">Kwanza (Kz)</SelectItem>
                                                    <SelectItem value="USD">US Dollar ($)</SelectItem>
                                                    <SelectItem value="EUR">Euro (€)</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    </div>
                                </CardContent>
                            </Card>
                        </motion.div>
                    </TabsContent>
                </Tabs>
            </div>
        </div>
    );
}
