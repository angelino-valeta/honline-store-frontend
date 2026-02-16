'use client';

import { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { settingsService, HeroBanner } from '@/services/settings-service';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import {
    Plus,
    Trash2,
    GripVertical,
    Save,
    Eye,
    EyeOff,
    ArrowUp,
    ArrowDown,
    ImageIcon,
    Pencil,
    X,
    Loader2,
    Sparkles,
    ArrowRight,
    Check
} from 'lucide-react';
import Image from 'next/image';

const gradientPresets = [
    { name: 'Violeta', value: 'from-violet-600/90 via-purple-600/80 to-fuchsia-600/70' },
    { name: 'Azul', value: 'from-blue-600/90 via-cyan-600/80 to-teal-600/70' },
    { name: 'Laranja', value: 'from-orange-600/90 via-red-600/80 to-rose-600/70' },
    { name: 'Verde', value: 'from-green-600/90 via-emerald-600/80 to-teal-600/70' },
    { name: 'Rosa', value: 'from-pink-600/90 via-rose-600/80 to-red-600/70' },
    { name: 'Âmbar', value: 'from-amber-600/90 via-orange-600/80 to-yellow-600/70' },
    { name: 'Índigo', value: 'from-indigo-600/90 via-blue-600/80 to-sky-600/70' },
    { name: 'Escuro', value: 'from-zinc-800/95 via-zinc-700/90 to-zinc-600/85' },
];

const emptyBanner: HeroBanner = {
    title: '',
    subtitle: '',
    description: '',
    image: '',
    ctaText: 'Ver Mais',
    ctaLink: '/products',
    secondaryCtaText: '',
    secondaryCtaLink: '',
    gradient: gradientPresets[0].value,
    isActive: true,
    sortOrder: 0,
};

export default function AdminBannersPage() {
    const queryClient = useQueryClient();
    const [banners, setBanners] = useState<HeroBanner[]>([]);
    const [editingIndex, setEditingIndex] = useState<number | null>(null);
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState<HeroBanner>({ ...emptyBanner });
    const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false);
    const [previewIndex, setPreviewIndex] = useState<number | null>(null);

    // Fetch settings with banners
    const { data: settingsData, isLoading } = useQuery({
        queryKey: ['admin', 'settings'],
        queryFn: () => settingsService.getAdminSettings(),
    });

    // Sync banners state when settings data loads
    useEffect(() => {
        if (settingsData) {
            setBanners(settingsData.heroBanners || []);
        }
    }, [settingsData]);

    // Save mutation
    const saveMutation = useMutation({
        mutationFn: (updatedBanners: HeroBanner[]) =>
            settingsService.updateBanners(updatedBanners),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['admin', 'settings'] });
            queryClient.invalidateQueries({ queryKey: ['settings', 'banners'] });
            setHasUnsavedChanges(false);
        },
    });

    const handleSaveAll = () => {
        saveMutation.mutate(banners);
    };

    const handleAddBanner = () => {
        setFormData({
            ...emptyBanner,
            sortOrder: banners.length,
        });
        setEditingIndex(null);
        setShowForm(true);
    };

    const handleEditBanner = (index: number) => {
        setFormData({ ...banners[index] });
        setEditingIndex(index);
        setShowForm(true);
    };

    const handleDeleteBanner = (index: number) => {
        const updated = banners.filter((_, i) => i !== index).map((b, i) => ({
            ...b,
            sortOrder: i,
        }));
        setBanners(updated);
        setHasUnsavedChanges(true);
    };

    const handleToggleActive = (index: number) => {
        const updated = [...banners];
        updated[index] = { ...updated[index], isActive: !updated[index].isActive };
        setBanners(updated);
        setHasUnsavedChanges(true);
    };

    const handleMoveUp = (index: number) => {
        if (index === 0) return;
        const updated = [...banners];
        [updated[index - 1], updated[index]] = [updated[index], updated[index - 1]];
        updated.forEach((b, i) => (b.sortOrder = i));
        setBanners(updated);
        setHasUnsavedChanges(true);
    };

    const handleMoveDown = (index: number) => {
        if (index === banners.length - 1) return;
        const updated = [...banners];
        [updated[index], updated[index + 1]] = [updated[index + 1], updated[index]];
        updated.forEach((b, i) => (b.sortOrder = i));
        setBanners(updated);
        setHasUnsavedChanges(true);
    };

    const handleFormSubmit = () => {
        if (!formData.title || !formData.image) return;

        if (editingIndex !== null) {
            const updated = [...banners];
            updated[editingIndex] = { ...formData };
            setBanners(updated);
        } else {
            setBanners([...banners, { ...formData, sortOrder: banners.length }]);
        }

        setShowForm(false);
        setEditingIndex(null);
        setFormData({ ...emptyBanner });
        setHasUnsavedChanges(true);
    };

    const handleCancelForm = () => {
        setShowForm(false);
        setEditingIndex(null);
        setFormData({ ...emptyBanner });
    };

    if (isLoading) {
        return (
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <Skeleton className="h-8 w-48" />
                    <Skeleton className="h-10 w-36" />
                </div>
                {Array.from({ length: 3 }).map((_, i) => (
                    <Skeleton key={i} className="h-32 w-full rounded-xl" />
                ))}
            </div>
        );
    }

    return (
        <div className="space-y-6 max-w-5xl">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
                        Banners do Hero
                    </h1>
                    <p className="text-sm text-zinc-500 mt-1">
                        Gerir os slides do carrossel da página inicial
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    {hasUnsavedChanges && (
                        <Badge variant="outline" className="border-amber-500/50 text-amber-600">
                            Alterações não salvas
                        </Badge>
                    )}
                    <Button
                        variant="outline"
                        onClick={handleAddBanner}
                        disabled={showForm}
                    >
                        <Plus className="mr-2 h-4 w-4" />
                        Novo Banner
                    </Button>
                    <Button
                        onClick={handleSaveAll}
                        disabled={!hasUnsavedChanges || saveMutation.isPending}
                        className="bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 text-white"
                    >
                        {saveMutation.isPending ? (
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        ) : saveMutation.isSuccess && !hasUnsavedChanges ? (
                            <Check className="mr-2 h-4 w-4" />
                        ) : (
                            <Save className="mr-2 h-4 w-4" />
                        )}
                        {saveMutation.isPending ? 'A salvar...' : saveMutation.isSuccess && !hasUnsavedChanges ? 'Salvo!' : 'Salvar Tudo'}
                    </Button>
                </div>
            </div>

            {/* Add/Edit Form */}
            {showForm && (
                <Card className="border-2 border-violet-500/30 shadow-lg">
                    <CardHeader className="pb-4">
                        <CardTitle className="text-lg flex items-center gap-2">
                            <ImageIcon className="h-5 w-5 text-violet-500" />
                            {editingIndex !== null ? 'Editar Banner' : 'Novo Banner'}
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="title">Título *</Label>
                                <Input
                                    id="title"
                                    placeholder="Ex: Nova Coleção 2026"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="subtitle">Subtítulo</Label>
                                <Input
                                    id="subtitle"
                                    placeholder="Ex: Performance Sem Limites"
                                    value={formData.subtitle}
                                    onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="description">Descrição</Label>
                            <Textarea
                                id="description"
                                placeholder="Texto descritivo do banner..."
                                value={formData.description}
                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                rows={2}
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="image">URL da Imagem *</Label>
                            <Input
                                id="image"
                                placeholder="https://images.unsplash.com/..."
                                value={formData.image}
                                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                            />
                            {formData.image && (
                                <div className="relative w-full h-40 rounded-lg overflow-hidden mt-2">
                                    <Image
                                        src={formData.image}
                                        alt="Preview"
                                        fill
                                        className="object-cover"
                                        unoptimized
                                    />
                                    <div className={`absolute inset-0 bg-gradient-to-r ${formData.gradient}`} />
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="ctaText">Texto do Botão Principal</Label>
                                <Input
                                    id="ctaText"
                                    placeholder="Ex: Ver Coleção"
                                    value={formData.ctaText}
                                    onChange={(e) => setFormData({ ...formData, ctaText: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="ctaLink">Link do Botão Principal</Label>
                                <Input
                                    id="ctaLink"
                                    placeholder="Ex: /products?collection=2026"
                                    value={formData.ctaLink}
                                    onChange={(e) => setFormData({ ...formData, ctaLink: e.target.value })}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Label htmlFor="secondaryCtaText">Texto do Botão Secundário</Label>
                                <Input
                                    id="secondaryCtaText"
                                    placeholder="Ex: Ver Todos"
                                    value={formData.secondaryCtaText}
                                    onChange={(e) => setFormData({ ...formData, secondaryCtaText: e.target.value })}
                                />
                            </div>
                            <div className="space-y-2">
                                <Label htmlFor="secondaryCtaLink">Link do Botão Secundário</Label>
                                <Input
                                    id="secondaryCtaLink"
                                    placeholder="Ex: /products"
                                    value={formData.secondaryCtaLink}
                                    onChange={(e) => setFormData({ ...formData, secondaryCtaLink: e.target.value })}
                                />
                            </div>
                        </div>

                        {/* Gradient Presets */}
                        <div className="space-y-2">
                            <Label>Gradiente de Sobreposição</Label>
                            <div className="grid grid-cols-4 md:grid-cols-8 gap-2">
                                {gradientPresets.map((preset) => (
                                    <button
                                        key={preset.value}
                                        type="button"
                                        onClick={() => setFormData({ ...formData, gradient: preset.value })}
                                        className={`relative h-10 rounded-lg bg-gradient-to-r ${preset.value} transition-all ${formData.gradient === preset.value
                                            ? 'ring-2 ring-white ring-offset-2 ring-offset-zinc-100 dark:ring-offset-zinc-800 scale-105'
                                            : 'hover:scale-105'
                                            }`}
                                        title={preset.name}
                                    >
                                        {formData.gradient === preset.value && (
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <Check className="h-4 w-4 text-white" />
                                            </div>
                                        )}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <Switch
                                id="isActive"
                                checked={formData.isActive}
                                onCheckedChange={(checked) => setFormData({ ...formData, isActive: checked })}
                            />
                            <Label htmlFor="isActive">Banner ativo</Label>
                        </div>

                        <div className="flex justify-end gap-3 pt-2">
                            <Button variant="outline" onClick={handleCancelForm}>
                                <X className="mr-2 h-4 w-4" />
                                Cancelar
                            </Button>
                            <Button
                                onClick={handleFormSubmit}
                                disabled={!formData.title || !formData.image}
                                className="bg-violet-600 hover:bg-violet-700 text-white"
                            >
                                <Check className="mr-2 h-4 w-4" />
                                {editingIndex !== null ? 'Atualizar' : 'Adicionar'}
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            )}

            {/* Banner List */}
            {banners.length === 0 && !showForm ? (
                <Card className="border-dashed border-2 border-zinc-300 dark:border-zinc-700">
                    <CardContent className="py-16 text-center">
                        <ImageIcon className="h-12 w-12 mx-auto text-zinc-400 mb-4" />
                        <h3 className="text-lg font-semibold text-zinc-600 dark:text-zinc-400 mb-2">
                            Nenhum banner configurado
                        </h3>
                        <p className="text-sm text-zinc-500 mb-6 max-w-md mx-auto">
                            Os banners padrão serão exibidos na página inicial. Adicione banners personalizados para destacar promoções e coleções.
                        </p>
                        <Button onClick={handleAddBanner}>
                            <Plus className="mr-2 h-4 w-4" />
                            Criar Primeiro Banner
                        </Button>
                    </CardContent>
                </Card>
            ) : (
                <div className="space-y-3">
                    {banners.map((banner, index) => (
                        <Card
                            key={banner._id || index}
                            className={`overflow-hidden transition-all ${!banner.isActive ? 'opacity-60' : ''
                                } ${previewIndex === index ? 'ring-2 ring-violet-500' : ''}`}
                        >
                            <div className="flex items-stretch">
                                {/* Drag Handle + Order */}
                                <div className="flex flex-col items-center justify-center px-3 bg-zinc-50 dark:bg-zinc-800/50 border-r border-zinc-200 dark:border-zinc-700 gap-1">
                                    <button
                                        onClick={() => handleMoveUp(index)}
                                        disabled={index === 0}
                                        className="p-1 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded disabled:opacity-30"
                                    >
                                        <ArrowUp className="h-3.5 w-3.5" />
                                    </button>
                                    <span className="text-xs font-mono text-zinc-400">{index + 1}</span>
                                    <button
                                        onClick={() => handleMoveDown(index)}
                                        disabled={index === banners.length - 1}
                                        className="p-1 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded disabled:opacity-30"
                                    >
                                        <ArrowDown className="h-3.5 w-3.5" />
                                    </button>
                                </div>

                                {/* Thumbnail */}
                                <div className="relative w-36 h-24 flex-shrink-0">
                                    {banner.image ? (
                                        <>
                                            <Image
                                                src={banner.image}
                                                alt={banner.title}
                                                fill
                                                className="object-cover"
                                                unoptimized
                                            />
                                            <div className={`absolute inset-0 bg-gradient-to-r ${banner.gradient} opacity-60`} />
                                        </>
                                    ) : (
                                        <div className={`w-full h-full bg-gradient-to-r ${banner.gradient} flex items-center justify-center`}>
                                            <ImageIcon className="h-8 w-8 text-white/50" />
                                        </div>
                                    )}
                                </div>

                                {/* Content */}
                                <div className="flex-1 px-4 py-3 min-w-0">
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <h3 className="font-semibold text-sm truncate">{banner.title}</h3>
                                                {banner.isActive ? (
                                                    <Badge className="bg-green-100 text-green-700 text-[10px] px-1.5 py-0">
                                                        Ativo
                                                    </Badge>
                                                ) : (
                                                    <Badge variant="outline" className="text-[10px] px-1.5 py-0">
                                                        Inativo
                                                    </Badge>
                                                )}
                                            </div>
                                            {banner.subtitle && (
                                                <p className="text-xs text-zinc-500 truncate">{banner.subtitle}</p>
                                            )}
                                            <div className="flex items-center gap-3 mt-1.5 text-[11px] text-zinc-400">
                                                <span>CTA: {banner.ctaText} → {banner.ctaLink}</span>
                                            </div>
                                        </div>

                                        {/* Actions */}
                                        <div className="flex items-center gap-1 flex-shrink-0">
                                            <button
                                                onClick={() => handleToggleActive(index)}
                                                className="p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-lg transition-colors"
                                                title={banner.isActive ? 'Desativar' : 'Ativar'}
                                            >
                                                {banner.isActive ? (
                                                    <Eye className="h-4 w-4 text-green-500" />
                                                ) : (
                                                    <EyeOff className="h-4 w-4 text-zinc-400" />
                                                )}
                                            </button>
                                            <button
                                                onClick={() => setPreviewIndex(previewIndex === index ? null : index)}
                                                className="p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-lg transition-colors"
                                                title="Preview"
                                            >
                                                <Sparkles className="h-4 w-4 text-violet-500" />
                                            </button>
                                            <button
                                                onClick={() => handleEditBanner(index)}
                                                className="p-1.5 hover:bg-zinc-100 dark:hover:bg-zinc-700 rounded-lg transition-colors"
                                                title="Editar"
                                            >
                                                <Pencil className="h-4 w-4 text-blue-500" />
                                            </button>
                                            <button
                                                onClick={() => handleDeleteBanner(index)}
                                                className="p-1.5 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                                title="Eliminar"
                                            >
                                                <Trash2 className="h-4 w-4 text-red-500" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Inline Preview */}
                            {previewIndex === index && (
                                <div className={`relative h-64 overflow-hidden border-t border-zinc-200 dark:border-zinc-700`}>
                                    {banner.image && (
                                        <Image
                                            src={banner.image}
                                            alt={banner.title}
                                            fill
                                            className="object-cover"
                                            unoptimized
                                        />
                                    )}
                                    <div className={`absolute inset-0 bg-gradient-to-r ${banner.gradient}`} />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                                    <div className="relative h-full flex items-center px-8">
                                        <div className="text-white max-w-lg">
                                            {banner.subtitle && (
                                                <Badge className="mb-3 px-3 py-1 text-xs bg-white/10 backdrop-blur-md text-white border-white/20">
                                                    <Sparkles className="mr-1.5 h-3 w-3" />
                                                    {banner.subtitle}
                                                </Badge>
                                            )}
                                            <h2 className="text-3xl font-bold mb-2">{banner.title}</h2>
                                            {banner.description && (
                                                <p className="text-sm text-white/80 mb-4">{banner.description}</p>
                                            )}
                                            <div className="flex gap-3">
                                                <Button size="sm" className="bg-white text-zinc-900 text-xs">
                                                    {banner.ctaText}
                                                    <ArrowRight className="ml-1.5 h-3 w-3" />
                                                </Button>
                                                {banner.secondaryCtaText && (
                                                    <Button
                                                        size="sm"
                                                        variant="outline"
                                                        className="border-white/40 bg-white/10 text-white text-xs"
                                                    >
                                                        {banner.secondaryCtaText}
                                                    </Button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </Card>
                    ))}
                </div>
            )}

            {/* Info */}
            {banners.length > 0 && (
                <p className="text-xs text-zinc-400 text-center">
                    {banners.filter(b => b.isActive).length} de {banners.length} banners ativos •
                    Apenas banners ativos são exibidos na página inicial
                </p>
            )}
        </div>
    );
}
