'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    Plus,
    Search,
    Filter,
    MoreVertical,
    Edit,
    Trash2,
    Eye,
    Loader2,
    Package,
    AlertTriangle
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { formatCurrency } from '@/lib/utils';
import { adminService } from '@/services/admin-service';
import { Product, Category } from '@/types';
import { toast } from 'sonner';

export default function ProductsPage() {
    const [products, setProducts] = useState<Product[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [categoryFilter, setCategoryFilter] = useState<string>('all');
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 12,
        total: 0,
        pages: 0
    });
    const [deleteModal, setDeleteModal] = useState<{ open: boolean; product: Product | null }>({
        open: false,
        product: null
    });
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        loadCategories();
    }, []);

    useEffect(() => {
        loadProducts();
    }, [pagination.page, categoryFilter]);

    const loadCategories = async () => {
        try {
            const data = await adminService.getCategories();
            setCategories(data);
        } catch (error) {
            console.error('Erro ao carregar categorias:', error);
        }
    };

    const loadProducts = async () => {
        try {
            setLoading(true);
            const data = await adminService.getProducts({
                page: pagination.page,
                limit: pagination.limit,
                category: categoryFilter !== 'all' ? categoryFilter : undefined,
                search: search || undefined
            });
            setProducts(data.products);
            setPagination(prev => ({ ...prev, ...data.pagination }));
        } catch (error) {
            console.error('Erro ao carregar produtos:', error);
            toast.error('Erro ao carregar produtos');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setPagination(prev => ({ ...prev, page: 1 }));
        loadProducts();
    };

    const handleDelete = async () => {
        if (!deleteModal.product) return;

        try {
            setDeleting(true);
            await adminService.deleteProduct(deleteModal.product._id);
            toast.success('Produto removido com sucesso');
            setDeleteModal({ open: false, product: null });
            loadProducts();
        } catch (error) {
            console.error('Erro ao remover produto:', error);
            toast.error('Erro ao remover produto');
        } finally {
            setDeleting(false);
        }
    };

    const getStockStatus = (product: Product) => {
        if (!product.stock?.trackStock) return { label: 'N/A', color: 'text-zinc-400' };
        if (product.stock.quantity === 0) return { label: 'Sem Estoque', color: 'text-red-500' };
        if (product.stock.quantity <= (product.stock.minStock || 5)) return { label: 'Baixo', color: 'text-yellow-500' };
        return { label: 'Disponível', color: 'text-green-500' };
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
                        Produtos
                    </h1>
                    <p className="text-zinc-500 dark:text-zinc-400">
                        Gerencie o catálogo de produtos
                    </p>
                </div>
                <Link href="/admin/products/new">
                    <Button className="bg-orange-500 hover:bg-orange-600">
                        <Plus className="w-4 h-4 mr-2" />
                        Novo Produto
                    </Button>
                </Link>
            </div>

            {/* Filters */}
            <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                <CardContent className="p-4">
                    <div className="flex flex-col sm:flex-row gap-4">
                        <form onSubmit={handleSearch} className="flex-1">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                                <Input
                                    placeholder="Buscar por nome ou SKU..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="pl-10"
                                />
                            </div>
                        </form>
                        <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                            <SelectTrigger className="w-full sm:w-[200px]">
                                <Filter className="w-4 h-4 mr-2" />
                                <SelectValue placeholder="Categoria" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">Todas as categorias</SelectItem>
                                {categories.map((cat) => (
                                    <SelectItem key={cat._id} value={cat._id}>
                                        {cat.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>
                </CardContent>
            </Card>

            {/* Products Grid/Table */}
            {loading ? (
                <div className="flex items-center justify-center h-64">
                    <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
                </div>
            ) : products.length === 0 ? (
                <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                    <CardContent className="flex flex-col items-center justify-center py-16">
                        <Package className="w-16 h-16 text-zinc-300 dark:text-zinc-600 mb-4" />
                        <h3 className="text-lg font-medium text-zinc-900 dark:text-white mb-2">
                            Nenhum produto encontrado
                        </h3>
                        <p className="text-zinc-500 dark:text-zinc-400 mb-4">
                            Comece adicionando seu primeiro produto
                        </p>
                        <Link href="/admin/products/new">
                            <Button className="bg-orange-500 hover:bg-orange-600">
                                <Plus className="w-4 h-4 mr-2" />
                                Adicionar Produto
                            </Button>
                        </Link>
                    </CardContent>
                </Card>
            ) : (
                <>
                    {/* Desktop Table */}
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 hidden md:block">
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-zinc-200 dark:border-zinc-700">
                                        <th className="text-left p-4 font-medium text-zinc-500 dark:text-zinc-400">Produto</th>
                                        <th className="text-left p-4 font-medium text-zinc-500 dark:text-zinc-400">SKU</th>
                                        <th className="text-left p-4 font-medium text-zinc-500 dark:text-zinc-400">Categoria</th>
                                        <th className="text-left p-4 font-medium text-zinc-500 dark:text-zinc-400">Preço</th>
                                        <th className="text-left p-4 font-medium text-zinc-500 dark:text-zinc-400">Estoque</th>
                                        <th className="text-left p-4 font-medium text-zinc-500 dark:text-zinc-400">Status</th>
                                        <th className="text-right p-4 font-medium text-zinc-500 dark:text-zinc-400">Ações</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {products.map((product) => {
                                        const stockStatus = getStockStatus(product);
                                        return (
                                            <tr key={product._id} className="border-b border-zinc-100 dark:border-zinc-700/50 hover:bg-zinc-50 dark:hover:bg-zinc-700/30">
                                                <td className="p-4">
                                                    <div className="flex items-center gap-3">
                                                        <div className="w-12 h-12 bg-zinc-100 dark:bg-zinc-700 rounded-lg overflow-hidden relative">
                                                            {product.images?.[0]?.url ? (
                                                                <Image
                                                                    src={product.images[0].url}
                                                                    alt={product.name}
                                                                    fill
                                                                    className="object-cover"
                                                                />
                                                            ) : (
                                                                <Package className="w-6 h-6 text-zinc-400 absolute inset-0 m-auto" />
                                                            )}
                                                        </div>
                                                        <div>
                                                            <p className="font-medium text-zinc-900 dark:text-white">
                                                                {product.name}
                                                            </p>
                                                            <p className="text-sm text-zinc-500">
                                                                {product.brand}
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="p-4">
                                                    <span className="text-sm font-mono text-zinc-600 dark:text-zinc-400">
                                                        {product.sku}
                                                    </span>
                                                </td>
                                                <td className="p-4">
                                                    <span className="text-sm text-zinc-600 dark:text-zinc-400">
                                                        {typeof product.category === 'object' ? product.category.name : '-'}
                                                    </span>
                                                </td>
                                                <td className="p-4">
                                                    <div>
                                                        <p className="font-semibold text-zinc-900 dark:text-white">
                                                            {formatCurrency(product.price)}
                                                        </p>
                                                        {product.originalPrice && product.originalPrice > product.price && (
                                                            <p className="text-sm text-zinc-400 line-through">
                                                                {formatCurrency(product.originalPrice)}
                                                            </p>
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="p-4">
                                                    <div className="flex items-center gap-2">
                                                        <span className={`font-medium ${stockStatus.color}`}>
                                                            {product.stock?.quantity || 0}
                                                        </span>
                                                        {product.stock?.quantity <= (product.stock?.minStock || 5) && product.stock?.quantity > 0 && (
                                                            <AlertTriangle className="w-4 h-4 text-yellow-500" />
                                                        )}
                                                    </div>
                                                </td>
                                                <td className="p-4">
                                                    <span className={`inline-flex px-2 py-1 rounded-full text-xs font-medium ${product.isActive
                                                            ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                                                            : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                                        }`}>
                                                        {product.isActive ? 'Ativo' : 'Inativo'}
                                                    </span>
                                                </td>
                                                <td className="p-4 text-right">
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" size="sm">
                                                                <MoreVertical className="w-4 h-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end">
                                                            <DropdownMenuItem asChild>
                                                                <Link href={`/products/${product.slug}`} target="_blank">
                                                                    <Eye className="w-4 h-4 mr-2" />
                                                                    Ver na Loja
                                                                </Link>
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem asChild>
                                                                <Link href={`/admin/products/${product._id}`}>
                                                                    <Edit className="w-4 h-4 mr-2" />
                                                                    Editar
                                                                </Link>
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem
                                                                onClick={() => setDeleteModal({ open: true, product })}
                                                                className="text-red-600"
                                                            >
                                                                <Trash2 className="w-4 h-4 mr-2" />
                                                                Remover
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </Card>

                    {/* Mobile Cards */}
                    <div className="md:hidden space-y-4">
                        {products.map((product) => {
                            const stockStatus = getStockStatus(product);
                            return (
                                <Card key={product._id} className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                                    <CardContent className="p-4">
                                        <div className="flex gap-4">
                                            <div className="w-20 h-20 bg-zinc-100 dark:bg-zinc-700 rounded-lg overflow-hidden relative flex-shrink-0">
                                                {product.images?.[0]?.url ? (
                                                    <Image
                                                        src={product.images[0].url}
                                                        alt={product.name}
                                                        fill
                                                        className="object-cover"
                                                    />
                                                ) : (
                                                    <Package className="w-8 h-8 text-zinc-400 absolute inset-0 m-auto" />
                                                )}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-start justify-between gap-2">
                                                    <div>
                                                        <h3 className="font-medium text-zinc-900 dark:text-white truncate">
                                                            {product.name}
                                                        </h3>
                                                        <p className="text-sm text-zinc-500">{product.brand}</p>
                                                    </div>
                                                    <DropdownMenu>
                                                        <DropdownMenuTrigger asChild>
                                                            <Button variant="ghost" size="sm">
                                                                <MoreVertical className="w-4 h-4" />
                                                            </Button>
                                                        </DropdownMenuTrigger>
                                                        <DropdownMenuContent align="end">
                                                            <DropdownMenuItem asChild>
                                                                <Link href={`/admin/products/${product._id}`}>
                                                                    <Edit className="w-4 h-4 mr-2" />
                                                                    Editar
                                                                </Link>
                                                            </DropdownMenuItem>
                                                            <DropdownMenuItem
                                                                onClick={() => setDeleteModal({ open: true, product })}
                                                                className="text-red-600"
                                                            >
                                                                <Trash2 className="w-4 h-4 mr-2" />
                                                                Remover
                                                            </DropdownMenuItem>
                                                        </DropdownMenuContent>
                                                    </DropdownMenu>
                                                </div>
                                                <div className="flex items-center gap-4 mt-2">
                                                    <span className="font-semibold text-zinc-900 dark:text-white">
                                                        {formatCurrency(product.price)}
                                                    </span>
                                                    <span className={`text-sm ${stockStatus.color}`}>
                                                        {product.stock?.quantity || 0} em estoque
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    </CardContent>
                                </Card>
                            );
                        })}
                    </div>

                    {/* Pagination */}
                    {pagination.pages > 1 && (
                        <div className="flex items-center justify-between">
                            <p className="text-sm text-zinc-500">
                                Mostrando {((pagination.page - 1) * pagination.limit) + 1} a {Math.min(pagination.page * pagination.limit, pagination.total)} de {pagination.total} produtos
                            </p>
                            <div className="flex items-center gap-2">
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={pagination.page === 1}
                                    onClick={() => setPagination(prev => ({ ...prev, page: prev.page - 1 }))}
                                >
                                    Anterior
                                </Button>
                                <Button
                                    variant="outline"
                                    size="sm"
                                    disabled={pagination.page >= pagination.pages}
                                    onClick={() => setPagination(prev => ({ ...prev, page: prev.page + 1 }))}
                                >
                                    Próximo
                                </Button>
                            </div>
                        </div>
                    )}
                </>
            )}

            {/* Delete Confirmation Modal */}
            <Dialog open={deleteModal.open} onOpenChange={(open) => setDeleteModal({ open, product: null })}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Remover Produto</DialogTitle>
                        <DialogDescription>
                            Tem certeza que deseja remover o produto <strong>{deleteModal.product?.name}</strong>?
                            Esta ação não pode ser desfeita.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button
                            variant="outline"
                            onClick={() => setDeleteModal({ open: false, product: null })}
                        >
                            Cancelar
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={handleDelete}
                            disabled={deleting}
                        >
                            {deleting ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                            Remover
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
