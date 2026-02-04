'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Search,
    SlidersHorizontal,
    Grid3X3,
    List,
    X,
    ChevronDown,
    Star,
    ShoppingCart,
    Heart,
    Filter,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet';
import { Separator } from '@/components/ui/separator';
import { useCartStore } from '@/stores/cart-store';
import { formatCurrency } from '@/lib/utils';
import { toast } from 'sonner';

// Mock search results
const mockProducts = [
    {
        id: '1',
        name: 'Nike Air Zoom Pegasus 41',
        slug: 'nike-air-zoom-pegasus-41',
        price: 45000,
        originalPrice: 55000,
        image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
        rating: 4.8,
        reviews: 128,
        category: 'Running',
        brand: 'Nike',
        inStock: true,
    },
    {
        id: '2',
        name: 'Adidas Ultraboost 23',
        slug: 'adidas-ultraboost-23',
        price: 52000,
        originalPrice: 65000,
        image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400',
        rating: 4.9,
        reviews: 256,
        category: 'Running',
        brand: 'Adidas',
        inStock: true,
    },
    {
        id: '3',
        name: 'Puma RS-X³',
        slug: 'puma-rs-x3',
        price: 38000,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400',
        rating: 4.5,
        reviews: 89,
        category: 'Lifestyle',
        brand: 'Puma',
        inStock: true,
    },
    {
        id: '4',
        name: 'Nike Dri-FIT Training Shirt',
        slug: 'nike-dri-fit-training-shirt',
        price: 15000,
        originalPrice: 18000,
        image: 'https://images.unsplash.com/photo-1581655353564-df123a1eb820?w=400',
        rating: 4.6,
        reviews: 156,
        category: 'Vestuário',
        brand: 'Nike',
        inStock: true,
    },
    {
        id: '5',
        name: 'Under Armour Curry 10',
        slug: 'under-armour-curry-10',
        price: 48000,
        originalPrice: 58000,
        image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400',
        rating: 4.7,
        reviews: 94,
        category: 'Basquetebol',
        brand: 'Under Armour',
        inStock: false,
    },
    {
        id: '6',
        name: 'Adidas Predator Edge',
        slug: 'adidas-predator-edge',
        price: 42000,
        originalPrice: null,
        image: 'https://images.unsplash.com/photo-1511886929837-354d827aae26?w=400',
        rating: 4.8,
        reviews: 112,
        category: 'Futebol',
        brand: 'Adidas',
        inStock: true,
    },
];

const categories = ['Todos', 'Running', 'Futebol', 'Basquetebol', 'Fitness', 'Lifestyle', 'Vestuário'];
const brands = ['Nike', 'Adidas', 'Puma', 'Under Armour', 'New Balance', 'Reebok'];
const sortOptions = [
    { value: 'relevance', label: 'Relevância' },
    { value: 'price-asc', label: 'Preço: Menor para Maior' },
    { value: 'price-desc', label: 'Preço: Maior para Menor' },
    { value: 'rating', label: 'Avaliação' },
    { value: 'newest', label: 'Mais Recentes' },
];

function SearchContent() {
    const searchParams = useSearchParams();
    const router = useRouter();
    const { addItem } = useCartStore();

    const initialQuery = searchParams.get('q') || '';
    const [searchQuery, setSearchQuery] = useState(initialQuery);
    const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
    const [sortBy, setSortBy] = useState('relevance');
    const [priceRange, setPriceRange] = useState([0, 100000]);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
    const [inStockOnly, setInStockOnly] = useState(false);
    const [isFilterOpen, setIsFilterOpen] = useState(false);

    // Filter products based on search and filters
    const filteredProducts = mockProducts.filter((product) => {
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
            product.category.toLowerCase().includes(searchQuery.toLowerCase());
        const matchesPrice = product.price >= priceRange[0] && product.price <= priceRange[1];
        const matchesCategory = selectedCategories.length === 0 || selectedCategories.includes(product.category);
        const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(product.brand);
        const matchesStock = !inStockOnly || product.inStock;

        return matchesSearch && matchesPrice && matchesCategory && matchesBrand && matchesStock;
    });

    // Sort products
    const sortedProducts = [...filteredProducts].sort((a, b) => {
        switch (sortBy) {
            case 'price-asc':
                return a.price - b.price;
            case 'price-desc':
                return b.price - a.price;
            case 'rating':
                return b.rating - a.rating;
            default:
                return 0;
        }
    });

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        router.push(`/search?q=${encodeURIComponent(searchQuery)}`);
    };

    const handleAddToCart = (product: typeof mockProducts[0]) => {
        addItem(product.id, 1);
        toast.success('Produto adicionado ao carrinho!');
    };

    const clearFilters = () => {
        setPriceRange([0, 100000]);
        setSelectedCategories([]);
        setSelectedBrands([]);
        setInStockOnly(false);
    };

    const activeFiltersCount =
        selectedCategories.length +
        selectedBrands.length +
        (inStockOnly ? 1 : 0) +
        (priceRange[0] > 0 || priceRange[1] < 100000 ? 1 : 0);

    const FilterContent = () => (
        <div className="space-y-6">
            {/* Price Range */}
            <div>
                <h3 className="font-semibold mb-4">Preço</h3>
                <Slider
                    value={priceRange}
                    onValueChange={setPriceRange}
                    min={0}
                    max={100000}
                    step={5000}
                    className="mb-2"
                />
                <div className="flex justify-between text-sm text-muted-foreground">
                    <span>{formatCurrency(priceRange[0])}</span>
                    <span>{formatCurrency(priceRange[1])}</span>
                </div>
            </div>

            <Separator />

            {/* Categories */}
            <div>
                <h3 className="font-semibold mb-4">Categoria</h3>
                <div className="space-y-2">
                    {categories.filter(c => c !== 'Todos').map((category) => (
                        <label key={category} className="flex items-center gap-2 cursor-pointer">
                            <Checkbox
                                checked={selectedCategories.includes(category)}
                                onCheckedChange={(checked) => {
                                    if (checked) {
                                        setSelectedCategories([...selectedCategories, category]);
                                    } else {
                                        setSelectedCategories(selectedCategories.filter(c => c !== category));
                                    }
                                }}
                            />
                            <span className="text-sm">{category}</span>
                        </label>
                    ))}
                </div>
            </div>

            <Separator />

            {/* Brands */}
            <div>
                <h3 className="font-semibold mb-4">Marcas</h3>
                <div className="space-y-2">
                    {brands.map((brand) => (
                        <label key={brand} className="flex items-center gap-2 cursor-pointer">
                            <Checkbox
                                checked={selectedBrands.includes(brand)}
                                onCheckedChange={(checked) => {
                                    if (checked) {
                                        setSelectedBrands([...selectedBrands, brand]);
                                    } else {
                                        setSelectedBrands(selectedBrands.filter(b => b !== brand));
                                    }
                                }}
                            />
                            <span className="text-sm">{brand}</span>
                        </label>
                    ))}
                </div>
            </div>

            <Separator />

            {/* In Stock */}
            <label className="flex items-center gap-2 cursor-pointer">
                <Checkbox checked={inStockOnly} onCheckedChange={(checked) => setInStockOnly(!!checked)} />
                <span className="text-sm">Apenas em stock</span>
            </label>

            {activeFiltersCount > 0 && (
                <Button variant="outline" onClick={clearFilters} className="w-full">
                    Limpar Filtros ({activeFiltersCount})
                </Button>
            )}
        </div>
    );

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 pt-28">
            {/* Search Header */}
            <section className="bg-white dark:bg-zinc-900 border-b sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <form onSubmit={handleSearch} className="flex gap-4">
                        <div className="relative flex-1">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input
                                type="search"
                                placeholder="Pesquisar produtos, marcas, categorias..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="pl-12 h-12 text-lg"
                            />
                        </div>
                        <Button type="submit" size="lg" className="bg-violet-600 hover:bg-violet-700">
                            Pesquisar
                        </Button>
                    </form>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="flex gap-8">
                    {/* Desktop Filters Sidebar */}
                    <aside className="hidden lg:block w-64 flex-shrink-0">
                        <Card className="border-0 shadow-lg sticky top-32">
                            <CardContent className="p-6">
                                <h2 className="font-bold text-lg mb-6 flex items-center gap-2">
                                    <Filter className="h-5 w-5" />
                                    Filtros
                                </h2>
                                <FilterContent />
                            </CardContent>
                        </Card>
                    </aside>

                    {/* Main Content */}
                    <div className="flex-1">
                        {/* Results Header */}
                        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                            <div>
                                {searchQuery && (
                                    <p className="text-muted-foreground">
                                        {sortedProducts.length} resultados para{' '}
                                        <span className="font-semibold text-foreground">"{searchQuery}"</span>
                                    </p>
                                )}
                            </div>

                            <div className="flex items-center gap-3">
                                {/* Mobile Filter Button */}
                                <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                                    <SheetTrigger asChild>
                                        <Button variant="outline" className="lg:hidden">
                                            <SlidersHorizontal className="h-4 w-4 mr-2" />
                                            Filtros
                                            {activeFiltersCount > 0 && (
                                                <Badge className="ml-2 bg-violet-600">{activeFiltersCount}</Badge>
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
                                    <SelectTrigger className="w-48">
                                        <SelectValue />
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
                                <div className="hidden sm:flex items-center border rounded-lg">
                                    <Button
                                        variant={viewMode === 'grid' ? 'secondary' : 'ghost'}
                                        size="icon"
                                        onClick={() => setViewMode('grid')}
                                    >
                                        <Grid3X3 className="h-4 w-4" />
                                    </Button>
                                    <Button
                                        variant={viewMode === 'list' ? 'secondary' : 'ghost'}
                                        size="icon"
                                        onClick={() => setViewMode('list')}
                                    >
                                        <List className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>

                        {/* Active Filters */}
                        {activeFiltersCount > 0 && (
                            <div className="flex flex-wrap gap-2 mb-6">
                                {selectedCategories.map((cat) => (
                                    <Badge key={cat} variant="secondary" className="gap-1">
                                        {cat}
                                        <X
                                            className="h-3 w-3 cursor-pointer"
                                            onClick={() => setSelectedCategories(selectedCategories.filter(c => c !== cat))}
                                        />
                                    </Badge>
                                ))}
                                {selectedBrands.map((brand) => (
                                    <Badge key={brand} variant="secondary" className="gap-1">
                                        {brand}
                                        <X
                                            className="h-3 w-3 cursor-pointer"
                                            onClick={() => setSelectedBrands(selectedBrands.filter(b => b !== brand))}
                                        />
                                    </Badge>
                                ))}
                            </div>
                        )}

                        {/* Product Grid */}
                        {sortedProducts.length === 0 ? (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="text-center py-16"
                            >
                                <Search className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                                <h3 className="text-xl font-semibold mb-2">Nenhum resultado encontrado</h3>
                                <p className="text-muted-foreground mb-6">
                                    Tente ajustar os filtros ou pesquisar por outros termos
                                </p>
                                <Button variant="outline" onClick={clearFilters}>
                                    Limpar Filtros
                                </Button>
                            </motion.div>
                        ) : (
                            <div className={viewMode === 'grid'
                                ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6'
                                : 'space-y-4'
                            }>
                                <AnimatePresence>
                                    {sortedProducts.map((product, index) => (
                                        <motion.div
                                            key={product.id}
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            exit={{ opacity: 0, y: -20 }}
                                            transition={{ delay: index * 0.05 }}
                                        >
                                            {viewMode === 'grid' ? (
                                                <Card className="group border-0 shadow-lg hover:shadow-xl transition-all overflow-hidden">
                                                    <div className="relative aspect-square">
                                                        <Image
                                                            src={product.image}
                                                            alt={product.name}
                                                            fill
                                                            className="object-cover group-hover:scale-105 transition-transform duration-300"
                                                        />
                                                        {product.originalPrice && (
                                                            <Badge className="absolute top-3 left-3 bg-red-500">
                                                                -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                                                            </Badge>
                                                        )}
                                                        {!product.inStock && (
                                                            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                                                                <Badge variant="secondary">Esgotado</Badge>
                                                            </div>
                                                        )}
                                                        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <Button size="icon" variant="secondary" className="rounded-full">
                                                                <Heart className="h-4 w-4" />
                                                            </Button>
                                                        </div>
                                                    </div>
                                                    <CardContent className="p-4">
                                                        <Badge variant="outline" className="mb-2 text-xs">
                                                            {product.brand}
                                                        </Badge>
                                                        <Link href={`/products/${product.slug}`}>
                                                            <h3 className="font-semibold line-clamp-2 hover:text-violet-600 transition-colors">
                                                                {product.name}
                                                            </h3>
                                                        </Link>
                                                        <div className="flex items-center gap-1 mt-2 text-sm">
                                                            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                                                            <span className="font-medium">{product.rating}</span>
                                                            <span className="text-muted-foreground">({product.reviews})</span>
                                                        </div>
                                                        <div className="flex items-center justify-between mt-4">
                                                            <div>
                                                                <p className="font-bold text-lg">{formatCurrency(product.price)}</p>
                                                                {product.originalPrice && (
                                                                    <p className="text-sm text-muted-foreground line-through">
                                                                        {formatCurrency(product.originalPrice)}
                                                                    </p>
                                                                )}
                                                            </div>
                                                            <Button
                                                                size="sm"
                                                                className="bg-violet-600 hover:bg-violet-700"
                                                                disabled={!product.inStock}
                                                                onClick={() => handleAddToCart(product)}
                                                            >
                                                                <ShoppingCart className="h-4 w-4" />
                                                            </Button>
                                                        </div>
                                                    </CardContent>
                                                </Card>
                                            ) : (
                                                <Card className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                                                    <CardContent className="p-4 flex gap-4">
                                                        <div className="relative w-32 h-32 rounded-lg overflow-hidden flex-shrink-0">
                                                            <Image
                                                                src={product.image}
                                                                alt={product.name}
                                                                fill
                                                                className="object-cover"
                                                            />
                                                        </div>
                                                        <div className="flex-1">
                                                            <div className="flex items-start justify-between">
                                                                <div>
                                                                    <Badge variant="outline" className="mb-2 text-xs">
                                                                        {product.brand}
                                                                    </Badge>
                                                                    <Link href={`/products/${product.slug}`}>
                                                                        <h3 className="font-semibold text-lg hover:text-violet-600 transition-colors">
                                                                            {product.name}
                                                                        </h3>
                                                                    </Link>
                                                                    <div className="flex items-center gap-1 mt-1 text-sm">
                                                                        <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
                                                                        <span className="font-medium">{product.rating}</span>
                                                                        <span className="text-muted-foreground">({product.reviews} avaliações)</span>
                                                                    </div>
                                                                </div>
                                                                <div className="text-right">
                                                                    <p className="font-bold text-xl">{formatCurrency(product.price)}</p>
                                                                    {product.originalPrice && (
                                                                        <p className="text-sm text-muted-foreground line-through">
                                                                            {formatCurrency(product.originalPrice)}
                                                                        </p>
                                                                    )}
                                                                </div>
                                                            </div>
                                                            <div className="flex items-center gap-3 mt-4">
                                                                <Button
                                                                    className="bg-violet-600 hover:bg-violet-700"
                                                                    disabled={!product.inStock}
                                                                    onClick={() => handleAddToCart(product)}
                                                                >
                                                                    <ShoppingCart className="h-4 w-4 mr-2" />
                                                                    Adicionar
                                                                </Button>
                                                                <Button variant="outline" size="icon">
                                                                    <Heart className="h-4 w-4" />
                                                                </Button>
                                                            </div>
                                                        </div>
                                                    </CardContent>
                                                </Card>
                                            )}
                                        </motion.div>
                                    ))}
                                </AnimatePresence>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function SearchPage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-violet-600"></div>
            </div>
        }>
            <SearchContent />
        </Suspense>
    );
}
