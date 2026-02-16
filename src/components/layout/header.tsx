'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    ShoppingCart,
    Heart,
    User,
    Menu,
    X,
    Sun,
    Moon,
    ChevronDown,
    Package,
    LogOut,
    Settings,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { useAuthStore } from '@/stores/auth-store';
import { useCartStore } from '@/stores/cart-store';
import { useTheme } from '@/components/providers';
import { CartSheet } from '@/components/cart/cart-sheet';
import { useStoreSettings } from '@/stores/store-settings-store';

const navLinks = [
    { href: '/', label: 'Início' },
    { href: '/products', label: 'Produtos' },
    { href: '/categories', label: 'Categorias' },
    { href: '/offers', label: 'Ofertas', badge: 'Hot' },
    { href: '/about', label: 'Sobre' },
];

export function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [searchOpen, setSearchOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const { user, isAuthenticated, logout } = useAuthStore();
    const { getItemCount, openCart } = useCartStore();
    const { theme, toggleTheme } = useTheme();
    const { settings } = useStoreSettings();

    const itemCount = getItemCount();
    const storeName = settings.identity?.name || 'Minha Loja';
    const logoUrl = settings.identity?.logo || '';
    const primaryColor = settings.branding?.primaryColor || '#8B5CF6';

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            window.location.href = `/products?search=${encodeURIComponent(searchQuery)}`;
        }
    };

    return (
        <>
            {/* Soft UI Style Navbar */}
            <div className="fixed top-0 left-0 right-0 z-50 px-4 pt-3">
                <motion.header
                    initial={{ y: -100, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ type: 'spring', stiffness: 100, damping: 20 }}
                    className={`
                        max-w-7xl mx-auto rounded-2xl transition-all duration-500
                        ${isScrolled
                            ? 'bg-white/70 dark:bg-zinc-900/70 backdrop-blur-2xl shadow-xl shadow-black/5 dark:shadow-black/20 border border-white/20 dark:border-white/10'
                            : 'bg-white/50 dark:bg-zinc-900/50 backdrop-blur-xl shadow-lg shadow-black/5 dark:shadow-black/10 border border-white/30 dark:border-white/5'
                        }
                    `}
                >
                    <div className="px-4 sm:px-6 lg:px-8">
                        <div className="flex items-center justify-between h-14 lg:h-16">
                            {/* Logo */}
                            <Link href="/" className="flex items-center space-x-3">
                                <motion.div
                                    whileHover={{ scale: 1.05, rotate: 2 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="relative"
                                >
                                    {logoUrl ? (
                                        <Image
                                            src={logoUrl}
                                            alt={storeName}
                                            width={40}
                                            height={40}
                                            className="w-10 h-10 rounded-xl object-contain"
                                            unoptimized
                                        />
                                    ) : (
                                        <div
                                            className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
                                            style={{ backgroundColor: primaryColor, boxShadow: `0 10px 15px -3px ${primaryColor}40` }}
                                        >
                                            <span className="text-white font-bold text-xl">{storeName.charAt(0)}</span>
                                        </div>
                                    )}
                                    {/* Soft glow effect */}
                                    <div className="absolute inset-0 rounded-xl blur-lg opacity-30 -z-10" style={{ backgroundColor: primaryColor }} />
                                </motion.div>
                                <span className="text-xl font-bold bg-gradient-to-r from-zinc-800 via-zinc-600 to-zinc-800 dark:from-white dark:via-zinc-300 dark:to-white bg-clip-text text-transparent hidden sm:block">
                                    {storeName}
                                </span>
                            </Link>

                            {/* Desktop Navigation - Soft UI Pills Style */}
                            <nav className="hidden lg:flex items-center bg-zinc-100/50 dark:bg-zinc-800/30 rounded-xl p-1 backdrop-blur-sm">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.href}
                                        href={link.href}
                                        className="relative px-4 py-2 text-sm font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-900 dark:hover:text-white transition-all duration-200 rounded-lg hover:bg-white/60 dark:hover:bg-white/10 hover:shadow-sm group"
                                    >
                                        {link.label}
                                        {link.badge && (
                                            <Badge className="absolute -top-1 -right-1 h-4 px-1 text-[9px] bg-gradient-to-r from-rose-500 to-orange-500 border-0 shadow-lg shadow-rose-500/25">
                                                {link.badge}
                                            </Badge>
                                        )}
                                    </Link>
                                ))}
                            </nav>

                            {/* Actions - Soft UI Icon Buttons */}
                            <div className="flex items-center space-x-1">
                                {/* Search - Soft UI Style */}
                                <AnimatePresence>
                                    {searchOpen ? (
                                        <motion.form
                                            initial={{ width: 0, opacity: 0 }}
                                            animate={{ width: 260, opacity: 1 }}
                                            exit={{ width: 0, opacity: 0 }}
                                            onSubmit={handleSearch}
                                            className="hidden lg:flex items-center overflow-hidden"
                                        >
                                            <div className="relative">
                                                <Input
                                                    type="search"
                                                    placeholder="Pesquisar..."
                                                    value={searchQuery}
                                                    onChange={(e) => setSearchQuery(e.target.value)}
                                                    className="h-9 pl-4 pr-10 bg-zinc-100/80 dark:bg-zinc-800/50 border-0 rounded-xl shadow-inner focus-visible:ring-violet-500/50 focus-visible:ring-offset-0"
                                                    autoFocus
                                                />
                                                <Button
                                                    type="button"
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={() => setSearchOpen(false)}
                                                    className="absolute right-0 top-0 h-9 w-9 hover:bg-transparent"
                                                >
                                                    <X className="h-4 w-4 text-zinc-400" />
                                                </Button>
                                            </div>
                                        </motion.form>
                                    ) : (
                                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                onClick={() => setSearchOpen(true)}
                                                className="hidden lg:flex h-9 w-9 rounded-xl bg-zinc-100/60 dark:bg-zinc-800/30 hover:bg-zinc-200/80 dark:hover:bg-zinc-700/40 hover:shadow-sm transition-all border-0"
                                            >
                                                <Search className="h-4 w-4" />
                                            </Button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>

                                {/* Theme Toggle - Soft UI */}
                                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={toggleTheme}
                                        className="h-9 w-9 rounded-xl bg-zinc-100/60 dark:bg-zinc-800/30 hover:bg-zinc-200/80 dark:hover:bg-zinc-700/40 hover:shadow-sm transition-all border-0"
                                    >
                                        <AnimatePresence mode="wait">
                                            <motion.div
                                                key={theme}
                                                initial={{ rotate: -90, opacity: 0, scale: 0.5 }}
                                                animate={{ rotate: 0, opacity: 1, scale: 1 }}
                                                exit={{ rotate: 90, opacity: 0, scale: 0.5 }}
                                                transition={{ duration: 0.2 }}
                                            >
                                                {theme === 'light' ? (
                                                    <Moon className="h-4 w-4" />
                                                ) : (
                                                    <Sun className="h-4 w-4 text-yellow-400" />
                                                )}
                                            </motion.div>
                                        </AnimatePresence>
                                    </Button>
                                </motion.div>

                                {/* Wishlist - Soft UI */}
                                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} className="hidden sm:block">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        asChild
                                        className="h-9 w-9 rounded-xl bg-zinc-100/60 dark:bg-zinc-800/30 hover:bg-zinc-200/80 dark:hover:bg-zinc-700/40 hover:shadow-sm transition-all border-0"
                                    >
                                        <Link href="/wishlist">
                                            <Heart className="h-4 w-4" />
                                        </Link>
                                    </Button>
                                </motion.div>

                                {/* Cart - Soft UI with Badge */}
                                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={openCart}
                                        className="relative h-9 w-9 rounded-xl bg-zinc-100/60 dark:bg-zinc-800/30 hover:bg-zinc-200/80 dark:hover:bg-zinc-700/40 hover:shadow-sm transition-all border-0"
                                    >
                                        <ShoppingCart className="h-4 w-4" />
                                        {itemCount > 0 && (
                                            <motion.span
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                className="absolute -top-1 -right-1 h-5 w-5 rounded-full text-white text-[10px] flex items-center justify-center font-bold shadow-lg"
                                                style={{ backgroundColor: primaryColor, boxShadow: `0 10px 15px -3px ${primaryColor}40` }}
                                            >
                                                {itemCount > 9 ? '9+' : itemCount}
                                            </motion.span>
                                        )}
                                    </Button>
                                </motion.div>

                                {/* Divider */}
                                <div className="hidden sm:block w-px h-6 bg-zinc-200 dark:bg-zinc-700 mx-1" />

                                {/* User Menu - Soft UI */}
                                {isAuthenticated && user ? (
                                    <DropdownMenu>
                                        <DropdownMenuTrigger asChild>
                                            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                                <Button
                                                    variant="ghost"
                                                    className="hidden sm:flex items-center space-x-2 h-9 px-2 rounded-xl bg-zinc-100/60 dark:bg-zinc-800/30 hover:bg-zinc-200/80 dark:hover:bg-zinc-700/40 hover:shadow-sm transition-all border-0"
                                                >
                                                    <Avatar className="h-7 w-7 ring-2 ring-white/50 dark:ring-zinc-800/50">
                                                        <AvatarImage src={user.avatar || undefined} />
                                                        <AvatarFallback className="bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white text-xs font-bold">
                                                            {user.name.charAt(0).toUpperCase()}
                                                        </AvatarFallback>
                                                    </Avatar>
                                                    <span className="text-sm font-medium hidden lg:block">
                                                        {user.name.split(' ')[0]}
                                                    </span>
                                                    <ChevronDown className="h-3 w-3 hidden lg:block text-zinc-400" />
                                                </Button>
                                            </motion.div>
                                        </DropdownMenuTrigger>
                                        <DropdownMenuContent
                                            align="end"
                                            className="w-56 rounded-xl border-0 shadow-xl shadow-black/10 bg-white/90 dark:bg-zinc-900/90 backdrop-blur-xl"
                                        >
                                            <DropdownMenuLabel className="pb-3">
                                                <div className="flex items-center gap-3">
                                                    <Avatar className="h-10 w-10">
                                                        <AvatarImage src={user.avatar || undefined} />
                                                        <AvatarFallback className="bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white">
                                                            {user.name.charAt(0).toUpperCase()}
                                                        </AvatarFallback>
                                                    </Avatar>
                                                    <div className="flex flex-col">
                                                        <p className="text-sm font-semibold">{user.name}</p>
                                                        <p className="text-xs text-muted-foreground">{user.email}</p>
                                                    </div>
                                                </div>
                                            </DropdownMenuLabel>
                                            <DropdownMenuSeparator className="bg-zinc-100 dark:bg-zinc-800" />
                                            <DropdownMenuItem asChild className="rounded-lg mx-1 my-0.5 cursor-pointer">
                                                <Link href="/account" className="flex items-center">
                                                    <User className="mr-2 h-4 w-4 text-zinc-500" />
                                                    Minha Conta
                                                </Link>
                                            </DropdownMenuItem>
                                            <DropdownMenuItem asChild className="rounded-lg mx-1 my-0.5 cursor-pointer">
                                                <Link href="/account/orders" className="flex items-center">
                                                    <Package className="mr-2 h-4 w-4 text-zinc-500" />
                                                    Meus Pedidos
                                                </Link>
                                            </DropdownMenuItem>
                                            <DropdownMenuItem asChild className="rounded-lg mx-1 my-0.5 cursor-pointer">
                                                <Link href="/account/settings" className="flex items-center">
                                                    <Settings className="mr-2 h-4 w-4 text-zinc-500" />
                                                    Configurações
                                                </Link>
                                            </DropdownMenuItem>
                                            {user.role === 'admin' && (
                                                <>
                                                    <DropdownMenuSeparator className="bg-zinc-100 dark:bg-zinc-800" />
                                                    <DropdownMenuItem asChild className="rounded-lg mx-1 my-0.5 cursor-pointer">
                                                        <Link href="/admin" className="flex items-center text-violet-600 dark:text-violet-400">
                                                            <Settings className="mr-2 h-4 w-4" />
                                                            Painel Admin
                                                        </Link>
                                                    </DropdownMenuItem>
                                                </>
                                            )}
                                            <DropdownMenuSeparator className="bg-zinc-100 dark:bg-zinc-800" />
                                            <DropdownMenuItem
                                                onClick={logout}
                                                className="text-rose-600 focus:text-rose-600 focus:bg-rose-50 dark:focus:bg-rose-950/30 rounded-lg mx-1 my-0.5 cursor-pointer"
                                            >
                                                <LogOut className="mr-2 h-4 w-4" />
                                                Sair
                                            </DropdownMenuItem>
                                        </DropdownMenuContent>
                                    </DropdownMenu>
                                ) : (
                                    <div className="hidden sm:flex items-center space-x-2">
                                        <Button
                                            variant="ghost"
                                            asChild
                                            className="h-9 rounded-xl hover:bg-zinc-100/80 dark:hover:bg-zinc-800/40"
                                        >
                                            <Link href="/login" className="text-sm font-medium">Entrar</Link>
                                        </Button>
                                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                                            <Button
                                                asChild
                                                className="h-9 rounded-xl text-white shadow-lg border-0 hover:opacity-90 transition-opacity"
                                                style={{ backgroundColor: primaryColor, boxShadow: `0 10px 15px -3px ${primaryColor}30` }}
                                            >
                                                <Link href="/register" className="text-sm font-medium">Criar Conta</Link>
                                            </Button>
                                        </motion.div>
                                    </div>
                                )}

                                {/* Mobile Menu Toggle - Soft UI */}
                                <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                                    <SheetTrigger asChild>
                                        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                                            <Button
                                                variant="ghost"
                                                size="icon"
                                                className="lg:hidden h-9 w-9 rounded-xl bg-zinc-100/60 dark:bg-zinc-800/30 hover:bg-zinc-200/80 dark:hover:bg-zinc-700/40 hover:shadow-sm transition-all border-0"
                                            >
                                                <Menu className="h-4 w-4" />
                                            </Button>
                                        </motion.div>
                                    </SheetTrigger>
                                    <SheetContent side="right" className="w-80 p-0 border-0 bg-white/95 dark:bg-zinc-900/95 backdrop-blur-2xl">
                                        <div className="flex flex-col h-full">
                                            {/* Mobile Menu Header */}
                                            <div className="p-6 border-b border-zinc-100 dark:border-zinc-800">
                                                <div className="flex items-center space-x-3">
                                                    {logoUrl ? (
                                                        <Image
                                                            src={logoUrl}
                                                            alt={storeName}
                                                            width={40}
                                                            height={40}
                                                            className="w-10 h-10 rounded-xl object-contain"
                                                            unoptimized
                                                        />
                                                    ) : (
                                                        <div
                                                            className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
                                                            style={{ backgroundColor: primaryColor }}
                                                        >
                                                            <span className="text-white font-bold text-xl">{storeName.charAt(0)}</span>
                                                        </div>
                                                    )}
                                                    <span className="text-xl font-bold">{storeName}</span>
                                                </div>
                                            </div>

                                            {/* Mobile Search */}
                                            <div className="p-4 border-b border-zinc-100 dark:border-zinc-800">
                                                <form onSubmit={handleSearch}>
                                                    <div className="relative">
                                                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-zinc-400" />
                                                        <Input
                                                            type="search"
                                                            placeholder="Pesquisar..."
                                                            value={searchQuery}
                                                            onChange={(e) => setSearchQuery(e.target.value)}
                                                            className="pl-10 bg-zinc-100/80 dark:bg-zinc-800/50 border-0 rounded-xl"
                                                        />
                                                    </div>
                                                </form>
                                            </div>

                                            {/* Mobile Nav Links */}
                                            <nav className="flex-1 p-4 space-y-1">
                                                {navLinks.map((link) => (
                                                    <Link
                                                        key={link.href}
                                                        href={link.href}
                                                        onClick={() => setMobileMenuOpen(false)}
                                                        className="flex items-center justify-between px-4 py-3 rounded-xl hover:bg-zinc-100/80 dark:hover:bg-zinc-800/40 transition-all"
                                                    >
                                                        <span className="font-medium">{link.label}</span>
                                                        {link.badge && (
                                                            <Badge className="bg-gradient-to-r from-rose-500 to-orange-500 border-0 shadow-sm">
                                                                {link.badge}
                                                            </Badge>
                                                        )}
                                                    </Link>
                                                ))}
                                            </nav>

                                            {/* Mobile Auth */}
                                            <div className="p-4 border-t border-zinc-100 dark:border-zinc-800 space-y-3">
                                                {isAuthenticated ? (
                                                    <div className="space-y-3">
                                                        <div className="flex items-center space-x-3 px-4 py-3 bg-zinc-100/80 dark:bg-zinc-800/40 rounded-xl">
                                                            <Avatar className="h-10 w-10 ring-2 ring-white/50">
                                                                <AvatarImage src={user?.avatar || undefined} />
                                                                <AvatarFallback className="bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white font-bold">
                                                                    {user?.name.charAt(0).toUpperCase()}
                                                                </AvatarFallback>
                                                            </Avatar>
                                                            <div>
                                                                <p className="font-semibold">{user?.name}</p>
                                                                <p className="text-sm text-muted-foreground">{user?.email}</p>
                                                            </div>
                                                        </div>
                                                        <Button
                                                            variant="outline"
                                                            className="w-full rounded-xl border-zinc-200 dark:border-zinc-800"
                                                            onClick={() => {
                                                                logout();
                                                                setMobileMenuOpen(false);
                                                            }}
                                                        >
                                                            <LogOut className="mr-2 h-4 w-4" />
                                                            Sair
                                                        </Button>
                                                    </div>
                                                ) : (
                                                    <>
                                                        <Button variant="outline" className="w-full rounded-xl border-zinc-200 dark:border-zinc-800" asChild>
                                                            <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                                                                Entrar
                                                            </Link>
                                                        </Button>
                                                        <Button
                                                            className="w-full rounded-xl text-white shadow-lg hover:opacity-90 transition-opacity"
                                                            style={{ backgroundColor: primaryColor, boxShadow: `0 10px 15px -3px ${primaryColor}30` }}
                                                            asChild
                                                        >
                                                            <Link href="/register" onClick={() => setMobileMenuOpen(false)}>
                                                                Criar Conta
                                                            </Link>
                                                        </Button>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </SheetContent>
                                </Sheet>
                            </div>
                        </div>
                    </div>
                </motion.header>
            </div>

            {/* Cart Sheet */}
            <CartSheet />
        </>
    );
}
