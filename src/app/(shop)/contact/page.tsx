'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
    MapPin,
    Phone,
    Mail,
    Clock,
    Send,
    MessageSquare,
    Loader2,
    CheckCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

const contactSchema = z.object({
    name: z.string().min(2, 'Nome é obrigatório'),
    email: z.string().email('Email inválido'),
    phone: z.string().optional(),
    subject: z.string().min(1, 'Assunto é obrigatório'),
    message: z.string().min(10, 'Mensagem deve ter pelo menos 10 caracteres'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const contactInfo = [
    {
        icon: MapPin,
        title: 'Morada',
        lines: ['Rua Comandante Che Guevara, 123', 'Ingombota, Luanda', 'Angola'],
    },
    {
        icon: Phone,
        title: 'Telefone',
        lines: ['+244 923 456 789', '+244 222 123 456'],
    },
    {
        icon: Mail,
        title: 'Email',
        lines: ['geral@cassilosport.ao', 'suporte@cassilosport.ao'],
    },
    {
        icon: Clock,
        title: 'Horário',
        lines: ['Segunda a Sexta: 08h00 - 18h00', 'Sábado: 08h00 - 14h00', 'Domingo: Encerrado'],
    },
];

const subjects = [
    { value: 'support', label: 'Suporte ao Cliente' },
    { value: 'orders', label: 'Pedidos e Entregas' },
    { value: 'products', label: 'Informação de Produtos' },
    { value: 'returns', label: 'Devoluções e Trocas' },
    { value: 'partnership', label: 'Parcerias' },
    { value: 'other', label: 'Outro Assunto' },
];

export default function ContactPage() {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
        reset,
    } = useForm<ContactFormData>({
        resolver: zodResolver(contactSchema),
    });

    const onSubmit = async (data: ContactFormData) => {
        setIsSubmitting(true);
        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 2000));
        setIsSubmitting(false);
        setIsSubmitted(true);
        toast.success('Mensagem enviada com sucesso!');
        reset();
        setTimeout(() => setIsSubmitted(false), 5000);
    };

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
            {/* Hero Section */}
            <section className="relative pt-28 py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-violet-600 via-purple-600 to-fuchsia-600 overflow-hidden">
                <div className="absolute inset-0">
                    <div className="absolute top-10 right-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-10 left-10 w-80 h-80 bg-fuchsia-500/20 rounded-full blur-3xl" />
                </div>
                <div className="max-w-7xl mx-auto relative">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-center text-white"
                    >
                        <Badge className="mb-4 bg-white/10 border-white/20 text-white">
                            <MessageSquare className="h-3 w-3 mr-1" />
                            Estamos aqui para ajudar
                        </Badge>
                        <h1 className="text-4xl md:text-6xl font-bold mb-4">Entre em Contacto</h1>
                        <p className="text-xl text-white/80 max-w-2xl mx-auto">
                            Tem alguma questão ou precisa de ajuda? A nossa equipa está pronta para o atender.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Contact Info Cards */}
            <section className="relative -mt-12 px-4 sm:px-6 lg:px-8 z-10">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {contactInfo.map((info, index) => (
                            <motion.div
                                key={info.title}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <Card className="border-0 shadow-xl h-full">
                                    <CardContent className="p-6 text-center">
                                        <div className="w-12 h-12 rounded-xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center mx-auto mb-4">
                                            <info.icon className="h-6 w-6 text-violet-600" />
                                        </div>
                                        <h3 className="font-bold mb-2">{info.title}</h3>
                                        {info.lines.map((line, i) => (
                                            <p key={i} className="text-sm text-muted-foreground">
                                                {line}
                                            </p>
                                        ))}
                                    </CardContent>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form */}
            <section className="py-20 px-4 sm:px-6 lg:px-8">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {/* Form */}
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <Card className="border-0 shadow-xl">
                                <CardHeader>
                                    <CardTitle className="text-2xl">Envie-nos uma Mensagem</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    {isSubmitted ? (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.9 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            className="text-center py-12"
                                        >
                                            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mx-auto mb-4">
                                                <CheckCircle className="h-8 w-8 text-emerald-600" />
                                            </div>
                                            <h3 className="text-xl font-bold mb-2">Mensagem Enviada!</h3>
                                            <p className="text-muted-foreground">
                                                Responderemos em breve. Obrigado pelo contacto!
                                            </p>
                                        </motion.div>
                                    ) : (
                                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <Label htmlFor="name">Nome Completo</Label>
                                                    <Input
                                                        id="name"
                                                        placeholder="Seu nome"
                                                        {...register('name')}
                                                    />
                                                    {errors.name && (
                                                        <p className="text-sm text-red-500">{errors.name.message}</p>
                                                    )}
                                                </div>
                                                <div className="space-y-2">
                                                    <Label htmlFor="email">Email</Label>
                                                    <Input
                                                        id="email"
                                                        type="email"
                                                        placeholder="seu@email.ao"
                                                        {...register('email')}
                                                    />
                                                    {errors.email && (
                                                        <p className="text-sm text-red-500">{errors.email.message}</p>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                                <div className="space-y-2">
                                                    <Label htmlFor="phone">Telefone (opcional)</Label>
                                                    <Input
                                                        id="phone"
                                                        type="tel"
                                                        placeholder="+244 923 456 789"
                                                        {...register('phone')}
                                                    />
                                                </div>
                                                <div className="space-y-2">
                                                    <Label htmlFor="subject">Assunto</Label>
                                                    <Select onValueChange={(value) => setValue('subject', value)}>
                                                        <SelectTrigger>
                                                            <SelectValue placeholder="Selecione um assunto" />
                                                        </SelectTrigger>
                                                        <SelectContent>
                                                            {subjects.map((subject) => (
                                                                <SelectItem key={subject.value} value={subject.value}>
                                                                    {subject.label}
                                                                </SelectItem>
                                                            ))}
                                                        </SelectContent>
                                                    </Select>
                                                    {errors.subject && (
                                                        <p className="text-sm text-red-500">{errors.subject.message}</p>
                                                    )}
                                                </div>
                                            </div>

                                            <div className="space-y-2">
                                                <Label htmlFor="message">Mensagem</Label>
                                                <Textarea
                                                    id="message"
                                                    placeholder="Escreva a sua mensagem aqui..."
                                                    rows={5}
                                                    {...register('message')}
                                                />
                                                {errors.message && (
                                                    <p className="text-sm text-red-500">{errors.message.message}</p>
                                                )}
                                            </div>

                                            <Button
                                                type="submit"
                                                className="w-full bg-violet-600 hover:bg-violet-700"
                                                disabled={isSubmitting}
                                            >
                                                {isSubmitting ? (
                                                    <>
                                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                                        A enviar...
                                                    </>
                                                ) : (
                                                    <>
                                                        <Send className="mr-2 h-4 w-4" />
                                                        Enviar Mensagem
                                                    </>
                                                )}
                                            </Button>
                                        </form>
                                    )}
                                </CardContent>
                            </Card>
                        </motion.div>

                        {/* Map / Additional Info */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="space-y-6"
                        >
                            <Card className="border-0 shadow-xl overflow-hidden">
                                <div className="aspect-video bg-zinc-200 dark:bg-zinc-800 relative">
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <div className="text-center p-6">
                                            <MapPin className="h-12 w-12 text-violet-600 mx-auto mb-4" />
                                            <h3 className="font-bold text-lg mb-2">Visite a Nossa Loja</h3>
                                            <p className="text-muted-foreground text-sm">
                                                Ingombota, Luanda - Angola
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </Card>

                            <Card className="border-0 shadow-xl bg-gradient-to-br from-violet-600 to-purple-700 text-white">
                                <CardContent className="p-6">
                                    <h3 className="font-bold text-lg mb-4">Resposta Rápida</h3>
                                    <p className="text-white/80 mb-4">
                                        Precisa de ajuda imediata? Fale connosco via WhatsApp para uma resposta mais rápida.
                                    </p>
                                    <Button variant="secondary" className="w-full">
                                        <svg className="mr-2 h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                                        </svg>
                                        Contactar via WhatsApp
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
