'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    Facebook,
    Instagram,
    Twitter,
    Youtube,
    Mail,
    Phone,
    MapPin,
    CreditCard,
    Shield,
    Truck,
    ArrowUp,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

const footerLinks = {
    shop: [
        { label: 'Todos os Produtos', href: '/products' },
        { label: 'Novidades', href: '/products?sort=newest' },
        { label: 'Mais Vendidos', href: '/products?sort=bestselling' },
        { label: 'Ofertas', href: '/offers' },
        { label: 'Categorias', href: '/categories' },
    ],
    help: [
        { label: 'Central de Ajuda', href: '/help' },
        { label: 'Acompanhar Pedido', href: '/track-order' },
        { label: 'Devoluções', href: '/returns' },
        { label: 'Frete e Entrega', href: '/shipping' },
        { label: 'Formas de Pagamento', href: '/payment-methods' },
    ],
    company: [
        { label: 'Sobre Nós', href: '/about' },
        { label: 'Carreiras', href: '/careers' },
        { label: 'Blog', href: '/blog' },
        { label: 'Imprensa', href: '/press' },
        { label: 'Contato', href: '/contact' },
    ],
    legal: [
        { label: 'Termos de Uso', href: '/terms' },
        { label: 'Política de Privacidade', href: '/privacy' },
        { label: 'Política de Cookies', href: '/cookies' },
        { label: 'LGPD', href: '/lgpd' },
    ],
};

const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
    { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
    { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
    { icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
];

const features = [
    { icon: Truck, title: 'Frete Grátis', description: 'Em compras acima de R$ 299' },
    { icon: Shield, title: 'Compra Segura', description: 'Seus dados protegidos' },
    { icon: CreditCard, title: 'Parcelamento', description: 'Em até 12x sem juros' },
];

export function Footer() {
    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer className="bg-zinc-900 text-white">
            {/* Features Bar */}
            <div className="border-b border-zinc-800">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: index * 0.1 }}
                                viewport={{ once: true }}
                                className="flex items-center space-x-4"
                            >
                                <div className="w-12 h-12 rounded-xl bg-violet-500/10 flex items-center justify-center">
                                    <feature.icon className="h-6 w-6 text-violet-400" />
                                </div>
                                <div>
                                    <h4 className="font-semibold">{feature.title}</h4>
                                    <p className="text-sm text-zinc-400">{feature.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
                    {/* Brand & Newsletter */}
                    <div className="lg:col-span-2 space-y-6">
                        <Link href="/" className="flex items-center space-x-2">
                            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                                <span className="text-white font-bold text-xl">C</span>
                            </div>
                            <span className="text-xl font-bold">Cassilo Sport</span>
                        </Link>
                        <p className="text-zinc-400 text-sm leading-relaxed">
                            Sua loja online de artigos esportivos. Qualidade, variedade e os melhores preços
                            para você praticar seu esporte favorito.
                        </p>

                        {/* Newsletter */}
                        <div className="space-y-3">
                            <h4 className="font-semibold">Receba nossas ofertas</h4>
                            <form className="flex space-x-2">
                                <Input
                                    type="email"
                                    placeholder="Seu e-mail"
                                    className="bg-zinc-800 border-zinc-700 focus-visible:ring-violet-500"
                                />
                                <Button className="bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 shrink-0">
                                    <Mail className="h-4 w-4" />
                                </Button>
                            </form>
                            <p className="text-xs text-zinc-500">
                                Ao se inscrever, você concorda com nossa política de privacidade.
                            </p>
                        </div>

                        {/* Social Links */}
                        <div className="flex space-x-2">
                            {socialLinks.map((social) => (
                                <Button
                                    key={social.label}
                                    variant="ghost"
                                    size="icon"
                                    asChild
                                    className="hover:bg-zinc-800 hover:text-violet-400"
                                >
                                    <a href={social.href} target="_blank" rel="noopener noreferrer">
                                        <social.icon className="h-5 w-5" />
                                    </a>
                                </Button>
                            ))}
                        </div>
                    </div>

                    {/* Shop Links */}
                    <div>
                        <h4 className="font-semibold mb-4">Loja</h4>
                        <ul className="space-y-2">
                            {footerLinks.shop.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-zinc-400 hover:text-violet-400 transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Help Links */}
                    <div>
                        <h4 className="font-semibold mb-4">Ajuda</h4>
                        <ul className="space-y-2">
                            {footerLinks.help.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-zinc-400 hover:text-violet-400 transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="font-semibold mb-4">Empresa</h4>
                        <ul className="space-y-2">
                            {footerLinks.company.map((link) => (
                                <li key={link.href}>
                                    <Link
                                        href={link.href}
                                        className="text-sm text-zinc-400 hover:text-violet-400 transition-colors"
                                    >
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 className="font-semibold mb-4">Contato</h4>
                        <ul className="space-y-3">
                            <li className="flex items-start space-x-3">
                                <MapPin className="h-5 w-5 text-violet-400 shrink-0 mt-0.5" />
                                <span className="text-sm text-zinc-400">
                                    Av. Exemplo, 1234
                                    <br />
                                    São Paulo - SP
                                </span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Phone className="h-5 w-5 text-violet-400 shrink-0" />
                                <span className="text-sm text-zinc-400">(11) 99999-9999</span>
                            </li>
                            <li className="flex items-center space-x-3">
                                <Mail className="h-5 w-5 text-violet-400 shrink-0" />
                                <span className="text-sm text-zinc-400">contato@cassilosport.com</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>

            <Separator className="bg-zinc-800" />

            {/* Bottom Bar */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                <div className="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
                    <div className="flex flex-wrap items-center justify-center gap-4">
                        {footerLinks.legal.map((link) => (
                            <Link
                                key={link.href}
                                href={link.href}
                                className="text-xs text-zinc-500 hover:text-zinc-300 transition-colors"
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>
                    <p className="text-xs text-zinc-500 text-center">
                        © {new Date().getFullYear()} Cassilo Sport. Todos os direitos reservados.
                    </p>
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={scrollToTop}
                        className="hover:bg-zinc-800 hover:text-violet-400"
                    >
                        <ArrowUp className="h-5 w-5" />
                    </Button>
                </div>
            </div>
        </footer>
    );
}
