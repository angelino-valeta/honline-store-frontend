'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    SlidersHorizontal,
    Grid3X3,
    LayoutList,
    ChevronDown,
    X,
    Star,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from '@/components/ui/accordion';
import { Skeleton } from '@/components/ui/skeleton';
import { ProductCard } from '@/components/products/product-card';
import { formatCurrency } from '@/lib/utils';
import { productService, ProductFilters } from '@/services/product-service';
import { Product } from '@/types';

// Product item interface for both API and mock data
interface ProductItem {
    _id: string;
    name: string;
    slug: string;
    description: string;
    sku: string;
    price: number;
    originalPrice?: number;
    brand: string;
    images: Array<{ url: string; alt?: string; isPrimary: boolean }>;
    rating: { average: number; count: number };
    isFeatured: boolean;
    inStock: boolean;
    category: { _id: string; name: string; slug: string };
}

// Mock data - used as fallback when API is unavailable
const mockProducts = [
    {
        _id: '1',
        name: 'Nike Air Zoom Pegasus 41',
        slug: 'nike-air-zoom-pegasus-41',
        description: 'Ténis de corrida premium com tecnologia Air Zoom',
        sku: 'NAZ41-001',
        price: 45000,
        originalPrice: 55000,
        brand: 'Nike',
        images: [{ url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', alt: 'Nike Pegasus', isPrimary: true }],
        rating: { average: 4.8, count: 256 },
        isFeatured: true,
        inStock: true,
        category: { _id: '1', name: 'Running', slug: 'running' },
    },
    {
        _id: '2',
        name: 'Adidas Ultraboost 23',
        slug: 'adidas-ultraboost-23',
        description: 'Máximo conforto e energia com tecnologia Boost',
        sku: 'AUB23-001',
        price: 52000,
        brand: 'Adidas',
        images: [{ url: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400', alt: 'Adidas Ultraboost', isPrimary: true }],
        rating: { average: 4.9, count: 189 },
        isFeatured: true,
        inStock: true,
        category: { _id: '1', name: 'Running', slug: 'running' },
    },
    {
        _id: '3',
        name: 'Camisola Dry-Fit Pro',
        slug: 'camisola-dry-fit-pro',
        description: 'Tecnologia de secagem rápida para máximo desempenho',
        sku: 'CDF-001',
        price: 8500,
        originalPrice: 12000,
        brand: 'Nike',
        images: [{ url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', alt: 'Camisola', isPrimary: true }],
        rating: { average: 4.6, count: 423 },
        isFeatured: false,
        inStock: true,
        category: { _id: '2', name: 'Fitness', slug: 'fitness' },
    },
    {
        _id: '4',
        name: 'Bola de Futebol Official',
        slug: 'bola-futebol-official',
        description: 'Bola oficial de competição FIFA Quality Pro',
        sku: 'BFO-001',
        price: 18500,
        brand: 'Adidas',
        images: [{ url: 'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=400', alt: 'Bola', isPrimary: true }],
        rating: { average: 4.7, count: 156 },
        isFeatured: true,
        inStock: true,
        category: { _id: '3', name: 'Futebol', slug: 'futebol' },
    },
    {
        _id: '5',
        name: 'Calção Running Performance',
        slug: 'calçao-running-performance',
        description: 'Calção leve e respirável para corrida',
        sku: 'SRP-001',
        price: 7500,
        brand: 'Puma',
        images: [{ url: 'https://images.unsplash.com/photo-1591195853828-11db59a44f6b?w=400', alt: 'Calção', isPrimary: true }],
        rating: { average: 4.5, count: 89 },
        isFeatured: false,
        inStock: true,
        category: { _id: '1', name: 'Running', slug: 'running' },
    },
    {
        _id: '6',
        name: 'Mochila Desportiva Pro',
        slug: 'mochila-desportiva-pro',
        description: 'Mochila resistente com compartimento para ténis',
        sku: 'MEP-001',
        price: 15000,
        originalPrice: 18000,
        brand: 'Under Armour',
        images: [{ url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', alt: 'Mochila', isPrimary: true }],
        rating: { average: 4.4, count: 112 },
        isFeatured: false,
        inStock: true,
        category: { _id: '4', name: 'Acessórios', slug: 'acessorios' },
    },
    {
        _id: '7',
        name: 'Ténis Basquetebol Air Max',
        slug: 'tenis-basquetebol-air-max',
        description: 'Performance e estilo para os campos',
        sku: 'TBA-001',
        price: 42000,
        brand: 'Nike',
        images: [{ url: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400', alt: 'Basquetebol', isPrimary: true }],
        rating: { average: 4.7, count: 78 },
        isFeatured: true,
        inStock: false,
        category: { _id: '5', name: 'Basquetebol', slug: 'basquetebol' },
    },
    {
        _id: '8',
        name: 'Luvas de Treino Pro',
        slug: 'luvas-treino-pro',
        description: 'Protecção e aderência para o seu treino',
        sku: 'LTP-001',
        price: 5500,
        brand: 'Everlast',
        images: [{ url: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=400', alt: 'Luvas', isPrimary: true }],
        rating: { average: 4.3, count: 234 },
        isFeatured: false,
        inStock: true,
        category: { _id: '2', name: 'Fitness', slug: 'fitness' },
    },
];

const categories = [
    { id: 'running', name: 'Running', count: 128 },
    { id: 'fitness', name: 'Fitness', count: 96 },
    { id: 'futebol', name: 'Futebol', count: 84 },
    { id: 'basquetebol', name: 'Basquetebol', count: 72 },
    { id: 'acessorios', name: 'Acessórios', count: 156 },
];

const brands = [
    { id: 'nike', name: 'Nike', count: 89 },
    { id: 'adidas', name: 'Adidas', count: 76 },
    { id: 'puma', name: 'Puma', count: 54 },
    { id: 'under-armour', name: 'Under Armour', count: 43 },
    { id: 'everlast', name: 'Everlast', count: 32 },
];

const sortOptions = [
    { value: 'newest', label: 'Mais Recentes' },
    { value: 'price-asc', label: 'Menor Preço' },
    { value: 'price-desc', label: 'Maior Preço' },
    { value: 'bestselling', label: 'Mais Vendidos' },
    { value: 'rating', label: 'Melhor Avaliados' },
];

export default function ProductsPage() {
    const searchParams = useSearchParams();
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [isLoading, setIsLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
    const [sortBy, setSortBy] = useState('newest');
    const [priceRange, setPriceRange] = useState([0, 100000]);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
    const [selectedRatings, setSelectedRatings] = useState<number[]>([]);
    const [inStockOnly, setInStockOnly] = useState(false);
    const [products, setProducts] = useState<ProductItem[]>(mockProducts as ProductItem[]);
    const [pagination, setPagination] = useState({ page: 1, limit: 12, total: 0, pages: 0 });

    // Fetch products from API
    const fetchProducts = useCallback(async () => {
        setIsLoading(true);
        try {
            const filters: ProductFilters = {
                page: pagination.page,
                limit: pagination.limit,
                search: searchQuery || undefined,
                inStock: inStockOnly || undefined,
                minPrice: priceRange[0] > 0 ? priceRange[0] : undefined,
                maxPrice: priceRange[1] < 100000 ? priceRange[1] : undefined,
                category: selectedCategories[0] || undefined,
                brand: selectedBrands[0] || undefined,
                sortBy: sortBy === 'price-asc' || sortBy === 'price-desc' ? 'price' : sortBy === 'rating' ? 'rating' : undefined,
                sortOrder: sortBy === 'price-asc' ? 'asc' : sortBy === 'price-desc' ? 'desc' : undefined,
            };

            const response = await productService.getProducts(filters);
            // Map API response to match our product format
            const mappedProducts = response.products.map((p: Product) => ({
                _id: p._id,
                name: p.name,
                slug: p.slug,
                description: p.description,
                sku: p.sku,
                price: p.price,
                originalPrice: p.originalPrice,
                brand: p.brand,
                images: p.images,
                rating: p.rating,
                isFeatured: p.isFeatured,
                inStock: p.inStock ?? (p.stock?.quantity > 0),
                category: p.category,
            })) as ProductItem[];
            setProducts(mappedProducts.length > 0 ? mappedProducts : mockProducts as ProductItem[]);
            setPagination(response.pagination);
        } catch (error) {
            console.log('API unavailable, using mock data:', error);
            setProducts(mockProducts as ProductItem[]);
        } finally {
            setIsLoading(false);
        }
    }, [searchQuery, priceRange, selectedCategories, selectedBrands, inStockOnly, sortBy, pagination.page, pagination.limit]);

    // Fetch on mount and when filters change
    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    // Filter products (client-side fallback when API doesn't support all filters)
    const filteredProducts = useMemo(() => {
        return products.filter((product) => {
            // Search
            if (searchQuery && !product.name.toLowerCase().includes(searchQuery.toLowerCase())) {
                return false;
            }
            // Price
            if (product.price < priceRange[0] || product.price > priceRange[1]) {
                return false;
            }
            // Categories
            if (selectedCategories.length > 0 && !selectedCategories.includes(product.category.slug)) {
                return false;
            }
            // Brands
            if (selectedBrands.length > 0 && !selectedBrands.includes(product.brand.toLowerCase().replace(' ', '-'))) {
                return false;
            }
            // Stock
            if (inStockOnly && !product.inStock) {
                return false;
            }
            // Rating
            if (selectedRatings.length > 0 && !selectedRatings.some((r) => product.rating.average >= r)) {
                return false;
            }
            return true;
        });
    }, [products, searchQuery, priceRange, selectedCategories, selectedBrands, inStockOnly, selectedRatings]);

    // Sort products
    const sortedProducts = useMemo(() => {
        const sorted = [...filteredProducts];
        switch (sortBy) {
            case 'price-asc':
                sorted.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                sorted.sort((a, b) => b.price - a.price);
                break;
            case 'rating':
                sorted.sort((a, b) => b.rating.average - a.rating.average);
                break;
            default:
                break;
        }
        return sorted;
    }, [filteredProducts, sortBy]);

    const activeFiltersCount =
        selectedCategories.length +
        selectedBrands.length +
        selectedRatings.length +
        (inStockOnly ? 1 : 0) +
        (priceRange[0] > 0 || priceRange[1] < 100000 ? 1 : 0);

    const clearFilters = () => {
        setSearchQuery('');
        setPriceRange([0, 100000]);
        setSelectedCategories([]);
        setSelectedBrands([]);
        setSelectedRatings([]);
        setInStockOnly(false);
    };

    const FilterContent = () => (
        <div className="space-y-6">
            {/* Price Range */}
            <div>
                <h4 className="font-semibold mb-4">Faixa de Preço</h4>
                <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    min={0}
                    max={100000}
                    step={1000}
                    className="mb-2"
                />
                <div className="flex items-center justify-between text-sm text-muted-foreground">
                    <span>{formatCurrency(priceRange[0])}</span>
                    <span>{formatCurrency(priceRange[1])}</span>
                </div>
            </div>

            <Separator />

            {/* Categories */}
            <Accordion type="single" collapsible defaultValue="categories">
                <AccordionItem value="categories" className="border-0">
                    <AccordionTrigger className="py-0 hover:no-underline">
                        <h4 className="font-semibold">Categorias</h4>
                    </AccordionTrigger>
                    <AccordionContent className="pt-4">
                        <div className="space-y-3">
                            {categories.map((category) => (
                                <div key={category.id} className="flex items-center space-x-2">
                                    <Checkbox
                                        id={`cat-${category.id}`}
                                        checked={selectedCategories.includes(category.id)}
                                        onCheckedChange={(checked) => {
                                            if (checked) {
                                                setSelectedCategories([...selectedCategories, category.id]);
                                            } else {
                                                setSelectedCategories(selectedCategories.filter((c) => c !== category.id));
                                            }
                                        }}
                                    />
                                    <Label
                                        htmlFor={`cat-${category.id}`}
                                        className="flex-1 flex items-center justify-between cursor-pointer"
                                    >
                                        <span>{category.name}</span>
                                        <span className="text-xs text-muted-foreground">({category.count})</span>
                                    </Label>
                                </div>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>

            <Separator />

            {/* Brands */}
            <Accordion type="single" collapsible defaultValue="brands">
                <AccordionItem value="brands" className="border-0">
                    <AccordionTrigger className="py-0 hover:no-underline">
                        <h4 className="font-semibold">Marcas</h4>
                    </AccordionTrigger>
                    <AccordionContent className="pt-4">
                        <div className="space-y-3">
                            {brands.map((brand) => (
                                <div key={brand.id} className="flex items-center space-x-2">
                                    <Checkbox
                                        id={`brand-${brand.id}`}
                                        checked={selectedBrands.includes(brand.id)}
                                        onCheckedChange={(checked) => {
                                            if (checked) {
                                                setSelectedBrands([...selectedBrands, brand.id]);
                                            } else {
                                                setSelectedBrands(selectedBrands.filter((b) => b !== brand.id));
                                            }
                                        }}
                                    />
                                    <Label
                                        htmlFor={`brand-${brand.id}`}
                                        className="flex-1 flex items-center justify-between cursor-pointer"
                                    >
                                        <span>{brand.name}</span>
                                        <span className="text-xs text-muted-foreground">({brand.count})</span>
                                    </Label>
                                </div>
                            ))}
                        </div>
                    </AccordionContent>
                </AccordionItem>
            </Accordion>

            <Separator />

            {/* Rating */}
            <div>
                <h4 className="font-semibold mb-4">Avaliação</h4>
                <div className="space-y-2">
                    {[4, 3, 2].map((rating) => (
                        <div key={rating} className="flex items-center space-x-2">
                            <Checkbox
                                id={`rating-${rating}`}
                                checked={selectedRatings.includes(rating)}
                                onCheckedChange={(checked) => {
                                    if (checked) {
                                        setSelectedRatings([...selectedRatings, rating]);
                                    } else {
                                        setSelectedRatings(selectedRatings.filter((r) => r !== rating));
                                    }
                                }}
                            />
                            <Label htmlFor={`rating-${rating}`} className="flex items-center cursor-pointer">
                                {Array.from({ length: 5 }).map((_, i) => (
                                    <Star
                                        key={i}
                                        className={`h-4 w-4 ${i < rating ? 'fill-amber-400 text-amber-400' : 'text-zinc-300'}`}
                                    />
                                ))}
                                <span className="ml-1 text-sm text-muted-foreground">e acima</span>
                            </Label>
                        </div>
                    ))}
                </div>
            </div>

            <Separator />

            {/* Stock */}
            <div className="flex items-center space-x-2">
                <Checkbox id="inStock" checked={inStockOnly} onCheckedChange={(checked) => setInStockOnly(!!checked)} />
                <Label htmlFor="inStock" className="cursor-pointer">
                    Apenas em estoque
                </Label>
            </div>

            {/* Clear Filters */}
            {activeFiltersCount > 0 && (
                <Button variant="outline" className="w-full" onClick={clearFilters}>
                    Limpar Filtros ({activeFiltersCount})
                </Button>
            )}
        </div>
    );

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pt-28">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold mb-2">Produtos</h1>
                    <p className="text-muted-foreground">
                        {sortedProducts.length} produtos encontrados
                    </p>
                </div>

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar Filters - Desktop */}
                    <aside className="hidden lg:block w-64 shrink-0">
                        <div className="sticky top-24 bg-white dark:bg-zinc-900 rounded-xl p-6 shadow-sm">
                            <div className="flex items-center justify-between mb-6">
                                <h3 className="font-semibold">Filtros</h3>
                                {activeFiltersCount > 0 && (
                                    <Badge variant="secondary">{activeFiltersCount}</Badge>
                                )}
                            </div>
                            <FilterContent />
                        </div>
                    </aside>

                    {/* Main Content */}
                    <main className="flex-1">
                        {/* Toolbar */}
                        <div className="flex flex-wrap items-center justify-between gap-4 mb-6 bg-white dark:bg-zinc-900 rounded-xl p-4 shadow-sm">
                            {/* Search */}
                            <div className="relative flex-1 max-w-md">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    type="search"
                                    placeholder="Buscar produtos..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="pl-10 bg-zinc-50 dark:bg-zinc-800 border-0"
                                />
                            </div>

                            <div className="flex items-center gap-2">
                                {/* Mobile Filter Button */}
                                <Sheet>
                                    <SheetTrigger asChild>
                                        <Button variant="outline" className="lg:hidden">
                                            <SlidersHorizontal className="h-4 w-4 mr-2" />
                                            Filtros
                                            {activeFiltersCount > 0 && (
                                                <Badge className="ml-2" variant="secondary">
                                                    {activeFiltersCount}
                                                </Badge>
                                            )}
                                        </Button>
                                    </SheetTrigger>
                                    <SheetContent side="left" className="w-80">
                                        <SheetHeader>
                                            <SheetTitle>Filtros</SheetTitle>
                                        </SheetHeader>
                                        <div className="mt-6">
                                            <FilterContent />
                                        </div>
                                    </SheetContent>
                                </Sheet>

                                {/* Sort */}
                                <Select value={sortBy} onValueChange={setSortBy}>
                                    <SelectTrigger className="w-[180px]">
                                        <SelectValue placeholder="Ordenar por" />
                                    </SelectTrigger>
                                    <SelectContent>
                                        {sortOptions.map((option) => (
                                            <SelectItem key={option.value} value={option.value}>
                                                {option.label}
                                            </SelectItem>
                                        ))}
                                    </SelectContent>
                                </Select>

                                {/* View Mode */}
                                <div className="hidden sm:flex items-center border rounded-lg p-1">
                                    <Button
                                        variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                                        size="icon"
                                        className="h-8 w-8"
                                        onClick={() => setViewMode('grid')}
                                    >
                                        <Grid3X3 className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                                        size="icon"
                                        className="h-8 w-8"
                                        onClick={() => setViewMode('list')}
                                    >
                                        <LayoutList className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Active Filters */}
                        <AnimatePresence>
                            {activeFiltersCount > 0 && (
                                <motion.div
                                    initial={{ opacity: 0, height: 0 }}
                                    animate={{ opacity: 1, height: 'auto' }}
                                    exit={{ opacity: 0, height: 0 }}
                                    className="flex flex-wrap items-center gap-2 mb-6"
                                >
                                    {selectedCategories.map((cat) => (
                                        <Badge key={cat} variant="secondary" className="gap-1">
                                            {categories.find((c) => c.id === cat)?.name}
                                            <button onClick={() => setSelectedCategories(selectedCategories.filter((c) => c !== cat))}>
                                                <X className="h-3 w-3" />
                                            </button>
                                        </Badge>
                                    ))}
                                    {selectedBrands.map((brand) => (
                                        <Badge key={brand} variant="secondary" className="gap-1">
                                            {brands.find((b) => b.id === brand)?.name}
                                            <button onClick={() => setSelectedBrands(selectedBrands.filter((b) => b !== brand))}>
                                                <X className="h-3 w-3" />
                                            </button>
                                        </Badge>
                                    ))}
                                    {inStockOnly && (
                                        <Badge variant="secondary" className="gap-1">
                                            Em estoque
                                            <button onClick={() => setInStockOnly(false)}>
                                                <X className="h-3 w-3" />
                                            </button>
                                        </Badge>
                                    )}
                                    <Button variant="ghost" size="sm" onClick={clearFilters}>
                                        Limpar todos
                                    </Button>
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* Products Grid */}
                        {isLoading ? (
                            <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
                                {Array.from({ length: 6 }).map((_, i) => (
                                    <div key={i} className="bg-white dark:bg-zinc-900 rounded-xl overflow-hidden shadow-sm">
                                        <Skeleton className="aspect-square" />
                                        <div className="p-4 space-y-2">
                                            <Skeleton className="h-4 w-3/4" />
                                            <Skeleton className="h-4 w-1/2" />
                                            <Skeleton className="h-6 w-1/3" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : sortedProducts.length === 0 ? (
                            <div className="text-center py-16">
                                <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                                    <Search className="h-10 w-10 text-zinc-400" />
                                </div>
                                <h3 className="text-xl font-semibold mb-2">Nenhum produto encontrado</h3>
                                <p className="text-muted-foreground mb-6">
                                    Tente ajustar os filtros ou buscar por outro termo.
                                </p>
                                <Button onClick={clearFilters}>Limpar Filtros</Button>
                            </div>
                        ) : (
                            <div className={`grid gap-6 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
                                {sortedProducts.map((product, index) => (
                                    <ProductCard key={product._id} product={product as any} index={index} />
                                ))}
                            </div>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
}
