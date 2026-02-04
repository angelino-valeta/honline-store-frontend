'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import Link from 'next/link';
import {
    ArrowLeft,
    Save,
    Loader2,
    Plus,
    X,
    ImageIcon,
    Trash2
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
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
import { adminService, ProductFormData } from '@/services/admin-service';
import { Category, Product } from '@/types';
import { toast } from 'sonner';

export default function EditProductPage() {
    const router = useRouter();
    const params = useParams();
    const productId = params.id as string;

    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [deleteModal, setDeleteModal] = useState(false);

    const [formData, setFormData] = useState<ProductFormData>({
        name: '',
        description: '',
        shortDescription: '',
        price: 0,
        originalPrice: 0,
        category: '',
        brand: '',
        sku: '',
        stock: {
            quantity: 0,
            minStock: 5,
            trackStock: true
        },
        images: [],
        tags: [],
        isFeatured: false,
        isActive: true
    });

    const [imageUrl, setImageUrl] = useState('');
    const [tagInput, setTagInput] = useState('');

    useEffect(() => {
        loadData();
    }, [productId]);

    const loadData = async () => {
        try {
            setLoading(true);
            const [productData, categoriesData] = await Promise.all([
                adminService.getProduct(productId),
                adminService.getCategories()
            ]);

            const product = productData.product;
            setCategories(categoriesData);

            setFormData({
                name: product.name,
                description: product.description,
                shortDescription: product.shortDescription || '',
                price: product.price,
                originalPrice: product.originalPrice || 0,
                category: typeof product.category === 'object' ? product.category._id : product.category,
                brand: product.brand,
                sku: product.sku,
                stock: {
                    quantity: product.stock?.quantity || 0,
                    minStock: product.stock?.minStock || 5,
                    trackStock: product.stock?.trackStock !== false
                },
                images: product.images || [],
                tags: product.tags || [],
                isFeatured: product.isFeatured || false,
                isActive: product.isActive !== false
            });
        } catch (error) {
            console.error('Erro ao carregar produto:', error);
            toast.error('Erro ao carregar produto');
            router.push('/admin/products');
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        if (!formData.name.trim()) {
            toast.error('Nome do produto é obrigatório');
            return;
        }
        if (!formData.category) {
            toast.error('Selecione uma categoria');
            return;
        }
        if (formData.price <= 0) {
            toast.error('Preço deve ser maior que zero');
            return;
        }

        try {
            setSaving(true);
            await adminService.updateProduct(productId, formData);
            toast.success('Produto atualizado com sucesso!');
            router.push('/admin/products');
        } catch (error) {
            console.error('Erro ao atualizar produto:', error);
            toast.error('Erro ao atualizar produto');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        try {
            setDeleting(true);
            await adminService.deleteProduct(productId);
            toast.success('Produto removido com sucesso');
            router.push('/admin/products');
        } catch (error) {
            console.error('Erro ao remover produto:', error);
            toast.error('Erro ao remover produto');
        } finally {
            setDeleting(false);
        }
    };

    const addImage = () => {
        if (!imageUrl.trim()) return;

        setFormData(prev => ({
            ...prev,
            images: [...prev.images, {
                url: imageUrl,
                alt: formData.name,
                isPrimary: prev.images.length === 0
            }]
        }));
        setImageUrl('');
    };

    const removeImage = (index: number) => {
        setFormData(prev => ({
            ...prev,
            images: prev.images.filter((_, i) => i !== index)
        }));
    };

    const addTag = () => {
        if (!tagInput.trim()) return;
        if (formData.tags?.includes(tagInput.trim())) return;

        setFormData(prev => ({
            ...prev,
            tags: [...(prev.tags || []), tagInput.trim()]
        }));
        setTagInput('');
    };

    const removeTag = (tag: string) => {
        setFormData(prev => ({
            ...prev,
            tags: prev.tags?.filter(t => t !== tag)
        }));
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link href="/admin/products">
                        <Button variant="ghost" size="sm">
                            <ArrowLeft className="w-4 h-4 mr-2" />
                            Voltar
                        </Button>
                    </Link>
                    <div>
                        <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
                            Editar Produto
                        </h1>
                        <p className="text-zinc-500 dark:text-zinc-400">
                            {formData.name}
                        </p>
                    </div>
                </div>
                <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => setDeleteModal(true)}
                >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Remover
                </Button>
            </div>

            <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Basic Info */}
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle>Informações Básicas</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="md:col-span-2">
                                    <Label htmlFor="name">Nome do Produto *</Label>
                                    <Input
                                        id="name"
                                        value={formData.name}
                                        onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                        placeholder="Ex: Nike Air Zoom Pegasus 41"
                                        required
                                    />
                                </div>

                                <div>
                                    <Label htmlFor="brand">Marca *</Label>
                                    <Input
                                        id="brand"
                                        value={formData.brand}
                                        onChange={(e) => setFormData(prev => ({ ...prev, brand: e.target.value }))}
                                        placeholder="Ex: Nike"
                                        required
                                    />
                                </div>

                                <div>
                                    <Label htmlFor="sku">SKU *</Label>
                                    <Input
                                        id="sku"
                                        value={formData.sku}
                                        onChange={(e) => setFormData(prev => ({ ...prev, sku: e.target.value.toUpperCase() }))}
                                        placeholder="Ex: NK-PEG-41"
                                        required
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <Label htmlFor="shortDescription">Descrição Curta</Label>
                                    <Input
                                        id="shortDescription"
                                        value={formData.shortDescription}
                                        onChange={(e) => setFormData(prev => ({ ...prev, shortDescription: e.target.value }))}
                                        placeholder="Uma breve descrição do produto"
                                    />
                                </div>

                                <div className="md:col-span-2">
                                    <Label htmlFor="description">Descrição Completa *</Label>
                                    <Textarea
                                        id="description"
                                        value={formData.description}
                                        onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                                        placeholder="Descreva o produto em detalhes..."
                                        rows={4}
                                        required
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Pricing */}
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle>Preços</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="price">Preço de Venda (AOA) *</Label>
                                    <Input
                                        id="price"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={formData.price}
                                        onChange={(e) => setFormData(prev => ({ ...prev, price: parseFloat(e.target.value) || 0 }))}
                                        required
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="originalPrice">Preço Original (AOA)</Label>
                                    <Input
                                        id="originalPrice"
                                        type="number"
                                        min="0"
                                        step="0.01"
                                        value={formData.originalPrice}
                                        onChange={(e) => setFormData(prev => ({ ...prev, originalPrice: parseFloat(e.target.value) || 0 }))}
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Stock */}
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle>Estoque</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <Label htmlFor="quantity">Quantidade *</Label>
                                    <Input
                                        id="quantity"
                                        type="number"
                                        min="0"
                                        value={formData.stock.quantity}
                                        onChange={(e) => setFormData(prev => ({
                                            ...prev,
                                            stock: { ...prev.stock, quantity: parseInt(e.target.value) || 0 }
                                        }))}
                                        required
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="minStock">Estoque Mínimo</Label>
                                    <Input
                                        id="minStock"
                                        type="number"
                                        min="0"
                                        value={formData.stock.minStock}
                                        onChange={(e) => setFormData(prev => ({
                                            ...prev,
                                            stock: { ...prev.stock, minStock: parseInt(e.target.value) || 0 }
                                        }))}
                                    />
                                </div>
                                <div className="flex items-center gap-3 pt-6">
                                    <Switch
                                        id="trackStock"
                                        checked={formData.stock.trackStock}
                                        onCheckedChange={(checked) => setFormData(prev => ({
                                            ...prev,
                                            stock: { ...prev.stock, trackStock: checked }
                                        }))}
                                    />
                                    <Label htmlFor="trackStock">Controlar Estoque</Label>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Images */}
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle>Imagens</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex gap-2">
                                <Input
                                    value={imageUrl}
                                    onChange={(e) => setImageUrl(e.target.value)}
                                    placeholder="URL da imagem (https://...)"
                                    className="flex-1"
                                />
                                <Button type="button" onClick={addImage} variant="outline">
                                    <Plus className="w-4 h-4" />
                                </Button>
                            </div>

                            {formData.images.length > 0 ? (
                                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                                    {formData.images.map((image, index) => (
                                        <div key={index} className="relative group">
                                            <div className="aspect-square bg-zinc-100 dark:bg-zinc-700 rounded-lg overflow-hidden">
                                                <img
                                                    src={image.url}
                                                    alt={image.alt || formData.name}
                                                    className="w-full h-full object-cover"
                                                />
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => removeImage(index)}
                                                className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                                            >
                                                <X className="w-4 h-4" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="border-2 border-dashed border-zinc-200 dark:border-zinc-700 rounded-lg p-8 text-center">
                                    <ImageIcon className="w-12 h-12 mx-auto text-zinc-300 dark:text-zinc-600 mb-2" />
                                    <p className="text-sm text-zinc-500">Nenhuma imagem adicionada</p>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    {/* Status */}
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle>Status</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between">
                                <Label htmlFor="isActive">Produto Ativo</Label>
                                <Switch
                                    id="isActive"
                                    checked={formData.isActive}
                                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isActive: checked }))}
                                />
                            </div>
                            <div className="flex items-center justify-between">
                                <Label htmlFor="isFeatured">Destaque</Label>
                                <Switch
                                    id="isFeatured"
                                    checked={formData.isFeatured}
                                    onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isFeatured: checked }))}
                                />
                            </div>
                        </CardContent>
                    </Card>

                    {/* Category */}
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle>Categoria</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <Select
                                value={formData.category}
                                onValueChange={(value) => setFormData(prev => ({ ...prev, category: value }))}
                            >
                                <SelectTrigger>
                                    <SelectValue placeholder="Selecione uma categoria" />
                                </SelectTrigger>
                                <SelectContent>
                                    {categories.map((cat) => (
                                        <SelectItem key={cat._id} value={cat._id}>
                                            {cat.name}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
                        </CardContent>
                    </Card>

                    {/* Tags */}
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle>Tags</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex gap-2">
                                <Input
                                    value={tagInput}
                                    onChange={(e) => setTagInput(e.target.value)}
                                    placeholder="Adicionar tag"
                                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                                />
                                <Button type="button" onClick={addTag} variant="outline" size="sm">
                                    <Plus className="w-4 h-4" />
                                </Button>
                            </div>
                            {formData.tags && formData.tags.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {formData.tags.map((tag) => (
                                        <span
                                            key={tag}
                                            className="inline-flex items-center gap-1 px-2 py-1 bg-zinc-100 dark:bg-zinc-700 rounded-full text-sm"
                                        >
                                            {tag}
                                            <button
                                                type="button"
                                                onClick={() => removeTag(tag)}
                                                className="hover:text-red-500"
                                            >
                                                <X className="w-3 h-3" />
                                            </button>
                                        </span>
                                    ))}
                                </div>
                            )}
                        </CardContent>
                    </Card>

                    {/* Actions */}
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardContent className="p-4">
                            <Button
                                type="submit"
                                className="w-full bg-orange-500 hover:bg-orange-600"
                                disabled={saving}
                            >
                                {saving ? (
                                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                                ) : (
                                    <Save className="w-4 h-4 mr-2" />
                                )}
                                Salvar Alterações
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </form>

            {/* Delete Confirmation Modal */}
            <Dialog open={deleteModal} onOpenChange={setDeleteModal}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Remover Produto</DialogTitle>
                        <DialogDescription>
                            Tem certeza que deseja remover o produto <strong>{formData.name}</strong>?
                            Esta ação não pode ser desfeita.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setDeleteModal(false)}>
                            Cancelar
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={handleDelete}
                            disabled={deleting}
                        >
                            {deleting && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
                            Remover
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
