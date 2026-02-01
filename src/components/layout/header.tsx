'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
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

    const itemCount = getItemCount();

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
            <motion.header
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled
                        ? 'bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl shadow-lg shadow-black/5'
                        : 'bg-transparent'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex items-center justify-between h-16 lg:h-20">
                        {/* Logo */}
                        <Link href="/" className="flex items-center space-x-2">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="relative"
                            >
                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center shadow-lg shadow-violet-500/25">
                                    <span className="text-white font-bold text-xl">C</span>
                                </div>
                            </motion.div>
                            <span className="text-xl font-bold bg-gradient-to-r from-violet-600 to-purple-600 bg-clip-text text-transparent hidden sm:block">
                                Cassilo Sport
                            </span>
                        </Link>

                        {/* Desktop Navigation */}
                        <nav className="hidden lg:flex items-center space-x-1">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="relative px-4 py-2 text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-violet-600 dark:hover:text-violet-400 transition-colors group"
                                >
                                    {link.label}
                                    {link.badge && (
                                        <Badge className="absolute -top-1 -right-1 h-5 px-1.5 text-[10px] bg-gradient-to-r from-orange-500 to-red-500 border-0">
                                            {link.badge}
                                        </Badge>
                                    )}
                                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-violet-500 to-purple-500 transition-all duration-300 group-hover:w-full" />
                                </Link>
                            ))}
                        </nav>

                        {/* Actions */}
                        <div className="flex items-center space-x-2">
                            {/* Search */}
                            <AnimatePresence>
                                {searchOpen ? (
                                    <motion.form
                                        initial={{ width: 0, opacity: 0 }}
                                        animate={{ width: 280, opacity: 1 }}
                                        exit={{ width: 0, opacity: 0 }}
                                        onSubmit={handleSearch}
                                        className="hidden lg:flex items-center overflow-hidden"
                                    >
                                        <Input
                                            type="search"
                                            placeholder="Buscar produtos..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            className="h-9 bg-zinc-100 dark:bg-zinc-800 border-0 focus-visible:ring-violet-500"
                                            autoFocus
                                        />
                                        <Button
                                            type="button"
                                            variant="ghost"
                                            size="icon"
                                            onClick={() => setSearchOpen(false)}
                                            className="ml-1"
                                        >
                                            <X className="h-4 w-4" />
                                        </Button>
                                    </motion.form>
                                ) : (
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        onClick={() => setSearchOpen(true)}
                                        className="hidden lg:flex hover:bg-zinc-100 dark:hover:bg-zinc-800"
                                    >
                                        <Search className="h-5 w-5" />
                                    </Button>
                                )}
                            </AnimatePresence>

                            {/* Theme Toggle */}
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={toggleTheme}
                                className="hover:bg-zinc-100 dark:hover:bg-zinc-800"
                            >
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={theme}
                                        initial={{ rotate: -90, opacity: 0 }}
                                        animate={{ rotate: 0, opacity: 1 }}
                                        exit={{ rotate: 90, opacity: 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        {theme === 'light' ? (
                                            <Moon className="h-5 w-5" />
                                        ) : (
                                            <Sun className="h-5 w-5" />
                                        )}
                                    </motion.div>
                                </AnimatePresence>
                            </Button>

                            {/* Wishlist */}
                            <Button
                                variant="ghost"
                                size="icon"
                                asChild
                                className="hidden sm:flex hover:bg-zinc-100 dark:hover:bg-zinc-800"
                            >
                                <Link href="/wishlist">
                                    <Heart className="h-5 w-5" />
                                </Link>
                            </Button>

                            {/* Cart */}
                            <Button
                                variant="ghost"
                                size="icon"
                                onClick={openCart}
                                className="relative hover:bg-zinc-100 dark:hover:bg-zinc-800"
                            >
                                <ShoppingCart className="h-5 w-5" />
                                {itemCount > 0 && (
                                    <motion.span
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-gradient-to-r from-violet-500 to-purple-600 text-white text-xs flex items-center justify-center font-medium"
                                    >
                                        {itemCount > 9 ? '9+' : itemCount}
                                    </motion.span>
                                )}
                            </Button>

                            {/* User Menu */}
                            {isAuthenticated && user ? (
                                <DropdownMenu>
                                    <DropdownMenuTrigger asChild>
                                        <Button
                                            variant="ghost"
                                            className="hidden sm:flex items-center space-x-2 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                                        >
                                            <Avatar className="h-8 w-8">
                                                <AvatarImage src={user.avatar || undefined} />
                                                <AvatarFallback className="bg-gradient-to-br from-violet-500 to-purple-600 text-white text-sm">
                                                    {user.name.charAt(0).toUpperCase()}
                                                </AvatarFallback>
                                            </Avatar>
                                            <span className="text-sm font-medium hidden lg:block">
                                                {user.name.split(' ')[0]}
                                            </span>
                                            <ChevronDown className="h-4 w-4 hidden lg:block" />
                                        </Button>
                                    </DropdownMenuTrigger>
                                    <DropdownMenuContent align="end" className="w-56">
                                        <DropdownMenuLabel>
                                            <div className="flex flex-col space-y-1">
                                                <p className="text-sm font-medium">{user.name}</p>
                                                <p className="text-xs text-muted-foreground">{user.email}</p>
                                            </div>
                                        </DropdownMenuLabel>
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem asChild>
                                            <Link href="/account" className="flex items-center">
                                                <User className="mr-2 h-4 w-4" />
                                                Minha Conta
                                            </Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuItem asChild>
                                            <Link href="/orders" className="flex items-center">
                                                <Package className="mr-2 h-4 w-4" />
                                                Meus Pedidos
                                            </Link>
                                        </DropdownMenuItem>
                                        <DropdownMenuItem asChild>
                                            <Link href="/account/settings" className="flex items-center">
                                                <Settings className="mr-2 h-4 w-4" />
                                                Configurações
                                            </Link>
                                        </DropdownMenuItem>
                                        {user.role === 'admin' && (
                                            <>
                                                <DropdownMenuSeparator />
                                                <DropdownMenuItem asChild>
                                                    <Link href="/admin" className="flex items-center text-violet-600">
                                                        <Settings className="mr-2 h-4 w-4" />
                                                        Painel Admin
                                                    </Link>
                                                </DropdownMenuItem>
                                            </>
                                        )}
                                        <DropdownMenuSeparator />
                                        <DropdownMenuItem
                                            onClick={logout}
                                            className="text-red-600 focus:text-red-600"
                                        >
                                            <LogOut className="mr-2 h-4 w-4" />
                                            Sair
                                        </DropdownMenuItem>
                                    </DropdownMenuContent>
                                </DropdownMenu>
                            ) : (
                                <div className="hidden sm:flex items-center space-x-2">
                                    <Button variant="ghost" asChild>
                                        <Link href="/login">Entrar</Link>
                                    </Button>
                                    <Button
                                        asChild
                                        className="bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700 text-white shadow-lg shadow-violet-500/25"
                                    >
                                        <Link href="/register">Criar Conta</Link>
                                    </Button>
                                </div>
                            )}

                            {/* Mobile Menu Toggle */}
                            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                                <SheetTrigger asChild>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="lg:hidden hover:bg-zinc-100 dark:hover:bg-zinc-800"
                                    >
                                        <Menu className="h-5 w-5" />
                                    </Button>
                                </SheetTrigger>
                                <SheetContent side="right" className="w-80 p-0">
                                    <div className="flex flex-col h-full">
                                        {/* Mobile Menu Header */}
                                        <div className="p-6 border-b">
                                            <div className="flex items-center space-x-3">
                                                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center">
                                                    <span className="text-white font-bold text-xl">C</span>
                                                </div>
                                                <span className="text-xl font-bold">Cassilo Sport</span>
                                            </div>
                                        </div>

                                        {/* Mobile Search */}
                                        <div className="p-4 border-b">
                                            <form onSubmit={handleSearch}>
                                                <Input
                                                    type="search"
                                                    placeholder="Buscar produtos..."
                                                    value={searchQuery}
                                                    onChange={(e) => setSearchQuery(e.target.value)}
                                                    className="bg-zinc-100 dark:bg-zinc-800 border-0"
                                                />
                                            </form>
                                        </div>

                                        {/* Mobile Nav Links */}
                                        <nav className="flex-1 p-4 space-y-1">
                                            {navLinks.map((link) => (
                                                <Link
                                                    key={link.href}
                                                    href={link.href}
                                                    onClick={() => setMobileMenuOpen(false)}
                                                    className="flex items-center justify-between px-4 py-3 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                                                >
                                                    <span className="font-medium">{link.label}</span>
                                                    {link.badge && (
                                                        <Badge className="bg-gradient-to-r from-orange-500 to-red-500 border-0">
                                                            {link.badge}
                                                        </Badge>
                                                    )}
                                                </Link>
                                            ))}
                                        </nav>

                                        {/* Mobile Auth */}
                                        <div className="p-4 border-t space-y-2">
                                            {isAuthenticated ? (
                                                <div className="space-y-2">
                                                    <div className="flex items-center space-x-3 px-4 py-3 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                                                        <Avatar className="h-10 w-10">
                                                            <AvatarImage src={user?.avatar || undefined} />
                                                            <AvatarFallback className="bg-gradient-to-br from-violet-500 to-purple-600 text-white">
                                                                {user?.name.charAt(0).toUpperCase()}
                                                            </AvatarFallback>
                                                        </Avatar>
                                                        <div>
                                                            <p className="font-medium">{user?.name}</p>
                                                            <p className="text-sm text-muted-foreground">{user?.email}</p>
                                                        </div>
                                                    </div>
                                                    <Button
                                                        variant="outline"
                                                        className="w-full"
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
                                                    <Button variant="outline" className="w-full" asChild>
                                                        <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                                                            Entrar
                                                        </Link>
                                                    </Button>
                                                    <Button
                                                        className="w-full bg-gradient-to-r from-violet-500 to-purple-600 hover:from-violet-600 hover:to-purple-700"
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

            {/* Cart Sheet */}
            <CartSheet />
        </>
    );
}
