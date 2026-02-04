'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Mail, ArrowLeft, ArrowRight, Loader2, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { authService } from '@/services/auth-service';
import { useStoreSettings } from '@/stores/store-settings-store';

const forgotPasswordSchema = z.object({
    email: z.string().email('Email inválido'),
});

type ForgotPasswordFormData = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [submittedEmail, setSubmittedEmail] = useState('');
    const { settings } = useStoreSettings();
    const storeName = settings.identity?.name || 'Minha Loja';

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<ForgotPasswordFormData>({
        resolver: zodResolver(forgotPasswordSchema),
    });

    const onSubmit = async (data: ForgotPasswordFormData) => {
        setIsSubmitting(true);
        try {
            await authService.forgotPassword(data.email);
            setIsSubmitted(true);
            setSubmittedEmail(data.email);
            toast.success('Email de recuperação enviado!');
        } catch (error) {
            toast.error('Erro ao enviar email. Tente novamente.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen flex">
            {/* Left Side - Form */}
            <div className="flex-1 flex items-center justify-center p-8 bg-zinc-50 dark:bg-zinc-950">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-md"
                >
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2 mb-8">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/25">
                            <span className="text-white font-bold text-xl">C</span>
                        </div>
                        <span className="text-xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent">
                            {storeName}
                        </span>
                    </Link>

                    <Card className="border-0 shadow-xl">
                        <CardHeader className="space-y-1">
                            <CardTitle className="text-2xl font-bold">
                                {isSubmitted ? 'Email Enviado!' : 'Recuperar Senha'}
                            </CardTitle>
                            <CardDescription>
                                {isSubmitted
                                    ? 'Verifique a sua caixa de entrada'
                                    : 'Introduza o seu email para receber instruções de recuperação'}
                            </CardDescription>
                        </CardHeader>
                        <CardContent>
                            {isSubmitted ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-4"
                                >
                                    <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                                        <CheckCircle className="h-8 w-8 text-emerald-600" />
                                    </div>
                                    <p className="text-muted-foreground mb-2">
                                        Enviámos um link de recuperação para:
                                    </p>
                                    <p className="font-medium text-foreground mb-6">{submittedEmail}</p>
                                    <p className="text-sm text-muted-foreground mb-6">
                                        O link é válido por 24 horas. Se não receber o email, verifique a pasta de spam.
                                    </p>
                                    <div className="space-y-3">
                                        <Button
                                            variant="outline"
                                            className="w-full"
                                            onClick={() => {
                                                setIsSubmitted(false);
                                                setSubmittedEmail('');
                                            }}
                                        >
                                            Tentar outro email
                                        </Button>
                                        <Button asChild className="w-full bg-violet-600 hover:bg-violet-700">
                                            <Link href="/login">
                                                Voltar ao Login
                                                <ArrowRight className="ml-2 h-4 w-4" />
                                            </Link>
                                        </Button>
                                    </div>
                                </motion.div>
                            ) : (
                                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                                    <div className="space-y-2">
                                        <Label htmlFor="email">Email</Label>
                                        <div className="relative">
                                            <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                            <Input
                                                id="email"
                                                type="email"
                                                placeholder="seu@email.com"
                                                className="pl-10"
                                                {...register('email')}
                                            />
                                        </div>
                                        {errors.email && (
                                            <p className="text-sm text-red-500">{errors.email.message}</p>
                                        )}
                                    </div>

                                    <Button
                                        type="submit"
                                        className="w-full bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700"
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting ? (
                                            <>
                                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                A enviar...
                                            </>
                                        ) : (
                                            <>
                                                Enviar Link de Recuperação
                                                <ArrowRight className="ml-2 h-4 w-4" />
                                            </>
                                        )}
                                    </Button>
                                </form>
                            )}

                            {!isSubmitted && (
                                <p className="text-center text-sm text-muted-foreground mt-6">
                                    <Link href="/login" className="inline-flex items-center text-violet-600 hover:underline font-medium">
                                        <ArrowLeft className="mr-1 h-4 w-4" />
                                        Voltar ao Login
                                    </Link>
                                </p>
                            )}
                        </CardContent>
                    </Card>
                </motion.div>
            </div>

            {/* Right Side - Image */}
            <div className="hidden lg:block lg:w-1/2 relative">
                <div className="absolute inset-0 bg-gradient-to-br from-violet-600 to-purple-700">
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=1920')] bg-cover bg-center mix-blend-overlay opacity-20" />
                    <div className="absolute inset-0 flex items-center justify-center p-12">
                        <div className="text-center text-white max-w-md">
                            <h2 className="text-4xl font-bold mb-4">Não se Preocupe</h2>
                            <p className="text-violet-200 text-lg">
                                Acontece aos melhores! Recuperar a sua senha é rápido e seguro.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
