'use client';

import { useState, useEffect } from 'react';
import {
    Plus,
    Edit,
    Trash2,
    Loader2,
    FolderOpen,
    X,
    Save
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { adminService, CategoryFormData } from '@/services/admin-service';
import { Category } from '@/types';
import { toast } from 'sonner';

export default function CategoriesPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Modal states
    const [createModal, setCreateModal] = useState(false);
    const [editModal, setEditModal] = useState<{ open: boolean; category: Category | null }>({
        open: false,
        category: null
    });
    const [deleteModal, setDeleteModal] = useState<{ open: boolean; category: Category | null }>({
        open: false,
        category: null
    });

    // Form data
    const [formData, setFormData] = useState<CategoryFormData>({
        name: '',
        description: '',
        image: '',
        parent: null,
        isActive: true,
        sortOrder: 0
    });

    useEffect(() => {
        loadCategories();
    }, []);

    const loadCategories = async () => {
        try {
            setLoading(true);
            const data = await adminService.getCategories();
            setCategories(data);
        } catch (error) {
            console.error('Erro ao carregar categorias:', error);
            toast.error('Erro ao carregar categorias');
        } finally {
            setLoading(false);
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            description: '',
            image: '',
            parent: null,
            isActive: true,
            sortOrder: 0
        });
    };

    const openCreateModal = () => {
        resetForm();
        setCreateModal(true);
    };

    const openEditModal = (category: Category) => {
        const parentId = typeof category.parent === 'object' ? category.parent?._id : category.parent;
        setFormData({
            name: category.name,
            description: category.description || '',
            image: category.image || '',
            parent: parentId || null,
            isActive: category.isActive !== false,
            sortOrder: category.sortOrder || 0
        });
        setEditModal({ open: true, category });
    };

    const handleCreate = async () => {
        if (!formData.name.trim()) {
            toast.error('Nome da categoria é obrigatório');
            return;
        }

        try {
            setSaving(true);
            await adminService.createCategory(formData);
            toast.success('Categoria criada com sucesso!');
            setCreateModal(false);
            resetForm();
            loadCategories();
        } catch (error) {
            console.error('Erro ao criar categoria:', error);
            toast.error('Erro ao criar categoria');
        } finally {
            setSaving(false);
        }
    };

    const handleUpdate = async () => {
        if (!editModal.category) return;
        if (!formData.name.trim()) {
            toast.error('Nome da categoria é obrigatório');
            return;
        }

        try {
            setSaving(true);
            await adminService.updateCategory(editModal.category._id, formData);
            toast.success('Categoria atualizada com sucesso!');
            setEditModal({ open: false, category: null });
            resetForm();
            loadCategories();
        } catch (error) {
            console.error('Erro ao atualizar categoria:', error);
            toast.error('Erro ao atualizar categoria');
        } finally {
            setSaving(false);
        }
    };

    const handleDelete = async () => {
        if (!deleteModal.category) return;

        try {
            setSaving(true);
            await adminService.deleteCategory(deleteModal.category._id);
            toast.success('Categoria removida com sucesso!');
            setDeleteModal({ open: false, category: null });
            loadCategories();
        } catch (error) {
            console.error('Erro ao remover categoria:', error);
            toast.error('Erro ao remover categoria');
        } finally {
            setSaving(false);
        }
    };

    const getCategoryProductCount = (category: Category) => {
        return category.productCount || 0;
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
                        Categorias
                    </h1>
                    <p className="text-zinc-500 dark:text-zinc-400">
                        Gerencie as categorias de produtos
                    </p>
                </div>
                <Button className="bg-orange-500 hover:bg-orange-600" onClick={openCreateModal}>
                    <Plus className="w-4 h-4 mr-2" />
                    Nova Categoria
                </Button>
            </div>

            {/* Categories Grid */}
            {loading ? (
                <div className="flex items-center justify-center h-64">
                    <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
                </div>
            ) : categories.length === 0 ? (
                <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                    <CardContent className="flex flex-col items-center justify-center py-16">
                        <FolderOpen className="w-16 h-16 text-zinc-300 dark:text-zinc-600 mb-4" />
                        <h3 className="text-lg font-medium text-zinc-900 dark:text-white mb-2">
                            Nenhuma categoria encontrada
                        </h3>
                        <p className="text-zinc-500 dark:text-zinc-400 mb-4">
                            Comece criando sua primeira categoria
                        </p>
                        <Button className="bg-orange-500 hover:bg-orange-600" onClick={openCreateModal}>
                            <Plus className="w-4 h-4 mr-2" />
                            Criar Categoria
                        </Button>
                    </CardContent>
                </Card>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {categories.map((category) => (
                        <Card
                            key={category._id}
                            className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700 hover:shadow-lg transition-shadow"
                        >
                            <CardContent className="p-0">
                                {/* Image */}
                                <div className="h-32 bg-gradient-to-br from-zinc-100 to-zinc-200 dark:from-zinc-700 dark:to-zinc-800 relative overflow-hidden">
                                    {category.image ? (
                                        <img
                                            src={category.image}
                                            alt={category.name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <FolderOpen className="w-12 h-12 text-zinc-300 dark:text-zinc-600" />
                                        </div>
                                    )}
                                    {/* Status Badge */}
                                    <span className={`absolute top-2 right-2 px-2 py-1 rounded-full text-xs font-medium ${category.isActive
                                        ? 'bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-400'
                                        : 'bg-red-100 text-red-700 dark:bg-red-900/50 dark:text-red-400'
                                        }`}>
                                        {category.isActive ? 'Ativo' : 'Inativo'}
                                    </span>
                                </div>

                                {/* Content */}
                                <div className="p-4">
                                    <div className="flex items-start justify-between mb-2">
                                        <div>
                                            <h3 className="font-semibold text-zinc-900 dark:text-white">
                                                {category.name}
                                            </h3>
                                            <p className="text-sm text-zinc-500">
                                                {getCategoryProductCount(category)} produtos
                                            </p>
                                        </div>
                                    </div>

                                    {category.description && (
                                        <p className="text-sm text-zinc-600 dark:text-zinc-400 line-clamp-2 mb-4">
                                            {category.description}
                                        </p>
                                    )}

                                    {/* Actions */}
                                    <div className="flex items-center gap-2">
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="flex-1"
                                            onClick={() => openEditModal(category)}
                                        >
                                            <Edit className="w-4 h-4 mr-1" />
                                            Editar
                                        </Button>
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                                            onClick={() => setDeleteModal({ open: true, category })}
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}

            {/* Create Modal */}
            <Dialog open={createModal} onOpenChange={setCreateModal}>
                <DialogContent className="max-w-md">
                    <DialogHeader>
                        <DialogTitle>Nova Categoria</DialogTitle>
                        <DialogDescription>
                            Crie uma nova categoria para organizar seus produtos
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                        <div>
                            <Label htmlFor="create-name">Nome *</Label>
                            <Input
                                id="create-name"
                                value={formData.name}
                                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                placeholder="Ex: Tênis de Corrida"
                            />
                        </div>
                        <div>
                            <Label htmlFor="create-description">Descrição</Label>
                            <Textarea
                                id="create-description"
                                value={formData.description}
                                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                                placeholder="Descreva a categoria..."
                                rows={3}
                            />
                        </div>
                        <div>
                            <Label htmlFor="create-image">URL da Imagem</Label>
                            <Input
                                id="create-image"
                                value={formData.image}
                                onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                                placeholder="https://..."
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <Label htmlFor="create-active">Categoria Ativa</Label>
                            <Switch
                                id="create-active"
                                checked={formData.isActive}
                                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isActive: checked }))}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setCreateModal(false)}>
                            Cancelar
                        </Button>
                        <Button
                            className="bg-orange-500 hover:bg-orange-600"
                            onClick={handleCreate}
                            disabled={saving}
                        >
                            {saving && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
                            Criar Categoria
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Edit Modal */}
            <Dialog open={editModal.open} onOpenChange={(open) => setEditModal({ open, category: null })}>
                <DialogContent className="max-w-md">
                    <DialogHeader>
                        <DialogTitle>Editar Categoria</DialogTitle>
                        <DialogDescription>
                            Atualize as informações da categoria
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4">
                        <div>
                            <Label htmlFor="edit-name">Nome *</Label>
                            <Input
                                id="edit-name"
                                value={formData.name}
                                onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                                placeholder="Ex: Tênis de Corrida"
                            />
                        </div>
                        <div>
                            <Label htmlFor="edit-description">Descrição</Label>
                            <Textarea
                                id="edit-description"
                                value={formData.description}
                                onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                                placeholder="Descreva a categoria..."
                                rows={3}
                            />
                        </div>
                        <div>
                            <Label htmlFor="edit-image">URL da Imagem</Label>
                            <Input
                                id="edit-image"
                                value={formData.image}
                                onChange={(e) => setFormData(prev => ({ ...prev, image: e.target.value }))}
                                placeholder="https://..."
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <Label htmlFor="edit-active">Categoria Ativa</Label>
                            <Switch
                                id="edit-active"
                                checked={formData.isActive}
                                onCheckedChange={(checked) => setFormData(prev => ({ ...prev, isActive: checked }))}
                            />
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setEditModal({ open: false, category: null })}>
                            Cancelar
                        </Button>
                        <Button
                            className="bg-orange-500 hover:bg-orange-600"
                            onClick={handleUpdate}
                            disabled={saving}
                        >
                            {saving && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
                            Salvar Alterações
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            {/* Delete Modal */}
            <Dialog open={deleteModal.open} onOpenChange={(open) => setDeleteModal({ open, category: null })}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Remover Categoria</DialogTitle>
                        <DialogDescription>
                            Tem certeza que deseja remover a categoria <strong>{deleteModal.category?.name}</strong>?
                            Esta ação não pode ser desfeita.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setDeleteModal({ open: false, category: null })}>
                            Cancelar
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={handleDelete}
                            disabled={saving}
                        >
                            {saving && <Loader2 className="w-4 h-4 animate-spin mr-2" />}
                            Remover
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
