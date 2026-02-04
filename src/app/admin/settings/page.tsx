'use client';

import { useState, useEffect } from 'react';
import {
    Store,
    Globe,
    Truck,
    CreditCard,
    Bell,
    Palette,
    Save,
    Loader2,
    ImageIcon,
    RefreshCw
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Textarea } from '@/components/ui/textarea';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import {
    Tabs,
    TabsContent,
    TabsList,
    TabsTrigger,
} from '@/components/ui/tabs';
import { toast } from 'sonner';
import { settingsService, StoreSettings, defaultSettings } from '@/services/settings-service';
import { useStoreSettings } from '@/stores/store-settings-store';

export default function SettingsPage() {
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [settings, setSettings] = useState<StoreSettings>(defaultSettings);
    const { loadSettings } = useStoreSettings();

    useEffect(() => {
        loadSettingsData();
    }, []);

    const loadSettingsData = async () => {
        try {
            setLoading(true);
            const data = await settingsService.getAdminSettings();
            setSettings(data);
        } catch (error) {
            console.error('Erro ao carregar configurações:', error);
            toast.error('Erro ao carregar configurações');
        } finally {
            setLoading(false);
        }
    };

    const handleSave = async () => {
        try {
            setSaving(true);
            await settingsService.updateSettings(settings);
            // Reload global settings store to reflect changes across the app
            await loadSettings();
            toast.success('Configurações salvas com sucesso!');
        } catch (error) {
            console.error('Erro ao salvar configurações:', error);
            toast.error('Erro ao salvar configurações');
        } finally {
            setSaving(false);
        }
    };

    const updateIdentity = (field: keyof StoreSettings['identity'], value: string) => {
        setSettings(prev => ({
            ...prev,
            identity: { ...prev.identity, [field]: value }
        }));
    };

    const updateContact = (field: keyof StoreSettings['contact'], value: string) => {
        if (field === 'address') return;
        setSettings(prev => ({
            ...prev,
            contact: { ...prev.contact, [field]: value }
        }));
    };

    const updateAddress = (field: keyof StoreSettings['contact']['address'], value: string) => {
        setSettings(prev => ({
            ...prev,
            contact: {
                ...prev.contact,
                address: { ...prev.contact.address, [field]: value }
            }
        }));
    };

    const updateLocalization = (field: string, value: string) => {
        if (field.startsWith('currency.')) {
            const currencyField = field.replace('currency.', '');
            setSettings(prev => ({
                ...prev,
                localization: {
                    ...prev.localization,
                    currency: { ...prev.localization.currency, [currencyField]: value }
                }
            }));
        } else {
            setSettings(prev => ({
                ...prev,
                localization: { ...prev.localization, [field]: value }
            }));
        }
    };

    const updateBranding = (field: keyof StoreSettings['branding'], value: string) => {
        setSettings(prev => ({
            ...prev,
            branding: { ...prev.branding, [field]: value }
        }));
    };

    const updateShipping = (field: string, value: number | boolean) => {
        setSettings(prev => ({
            ...prev,
            shipping: { ...prev.shipping, [field]: value }
        }));
    };

    const updatePaymentMethod = (method: keyof StoreSettings['payments'], field: string, value: boolean | string) => {
        setSettings(prev => ({
            ...prev,
            payments: {
                ...prev.payments,
                [method]: { ...prev.payments[method], [field]: value }
            }
        }));
    };

    const updateNotifications = (field: keyof StoreSettings['notifications'], value: boolean | number) => {
        setSettings(prev => ({
            ...prev,
            notifications: { ...prev.notifications, [field]: value }
        }));
    };

    const updateSocial = (field: keyof StoreSettings['social'], value: string) => {
        setSettings(prev => ({
            ...prev,
            social: { ...prev.social, [field]: value }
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
                <div>
                    <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
                        Configurações
                    </h1>
                    <p className="text-zinc-500 dark:text-zinc-400">
                        Gerencie as configurações da loja
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" onClick={loadSettingsData} disabled={loading}>
                        <RefreshCw className={`w-4 h-4 mr-2 ${loading ? 'animate-spin' : ''}`} />
                        Recarregar
                    </Button>
                    <Button
                        className="bg-orange-500 hover:bg-orange-600"
                        onClick={handleSave}
                        disabled={saving}
                    >
                        {saving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                        Salvar Tudo
                    </Button>
                </div>
            </div>

            <Tabs defaultValue="identity" className="space-y-6">
                <TabsList className="bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 p-1 h-auto flex-wrap">
                    <TabsTrigger value="identity" className="flex items-center gap-2">
                        <Store className="w-4 h-4" />
                        <span className="hidden sm:inline">Identidade</span>
                    </TabsTrigger>
                    <TabsTrigger value="localization" className="flex items-center gap-2">
                        <Globe className="w-4 h-4" />
                        <span className="hidden sm:inline">Localização</span>
                    </TabsTrigger>
                    <TabsTrigger value="branding" className="flex items-center gap-2">
                        <Palette className="w-4 h-4" />
                        <span className="hidden sm:inline">Marca</span>
                    </TabsTrigger>
                    <TabsTrigger value="shipping" className="flex items-center gap-2">
                        <Truck className="w-4 h-4" />
                        <span className="hidden sm:inline">Frete</span>
                    </TabsTrigger>
                    <TabsTrigger value="payment" className="flex items-center gap-2">
                        <CreditCard className="w-4 h-4" />
                        <span className="hidden sm:inline">Pagamento</span>
                    </TabsTrigger>
                    <TabsTrigger value="notifications" className="flex items-center gap-2">
                        <Bell className="w-4 h-4" />
                        <span className="hidden sm:inline">Notificações</span>
                    </TabsTrigger>
                </TabsList>

                {/* Identity Tab */}
                <TabsContent value="identity">
                    <div className="grid gap-6">
                        <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                            <CardHeader>
                                <CardTitle>Identidade da Loja</CardTitle>
                                <CardDescription>Nome, logo e informações básicas</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <Label>Nome da Loja</Label>
                                        <Input
                                            value={settings.identity.name}
                                            onChange={(e) => updateIdentity('name', e.target.value)}
                                            placeholder="Nome da sua loja"
                                        />
                                    </div>
                                    <div>
                                        <Label>Slogan</Label>
                                        <Input
                                            value={settings.identity.tagline}
                                            onChange={(e) => updateIdentity('tagline', e.target.value)}
                                            placeholder="Sua tagline aqui"
                                        />
                                    </div>
                                    <div className="md:col-span-2">
                                        <Label>Descrição</Label>
                                        <Textarea
                                            value={settings.identity.description}
                                            onChange={(e) => updateIdentity('description', e.target.value)}
                                            placeholder="Descrição da sua loja"
                                            rows={3}
                                        />
                                    </div>
                                    <div>
                                        <Label>URL do Logo (Dark Mode)</Label>
                                        <Input
                                            value={settings.identity.logo}
                                            onChange={(e) => updateIdentity('logo', e.target.value)}
                                            placeholder="https://..."
                                        />
                                    </div>
                                    <div>
                                        <Label>URL do Logo (Light Mode)</Label>
                                        <Input
                                            value={settings.identity.logoLight}
                                            onChange={(e) => updateIdentity('logoLight', e.target.value)}
                                            placeholder="https://..."
                                        />
                                    </div>
                                    <div>
                                        <Label>URL do Favicon</Label>
                                        <Input
                                            value={settings.identity.favicon}
                                            onChange={(e) => updateIdentity('favicon', e.target.value)}
                                            placeholder="https://..."
                                        />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                            <CardHeader>
                                <CardTitle>Contato</CardTitle>
                                <CardDescription>Informações de contato e endereço</CardDescription>
                            </CardHeader>
                            <CardContent className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <Label>Email</Label>
                                        <Input
                                            type="email"
                                            value={settings.contact.email}
                                            onChange={(e) => updateContact('email', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <Label>Telefone</Label>
                                        <Input
                                            value={settings.contact.phone}
                                            onChange={(e) => updateContact('phone', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <Label>WhatsApp</Label>
                                        <Input
                                            value={settings.contact.whatsapp}
                                            onChange={(e) => updateContact('whatsapp', e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div>
                                        <Label>Rua/Endereço</Label>
                                        <Input
                                            value={settings.contact.address.street}
                                            onChange={(e) => updateAddress('street', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <Label>Cidade</Label>
                                        <Input
                                            value={settings.contact.address.city}
                                            onChange={(e) => updateAddress('city', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <Label>Província/Estado</Label>
                                        <Input
                                            value={settings.contact.address.province}
                                            onChange={(e) => updateAddress('province', e.target.value)}
                                        />
                                    </div>
                                    <div>
                                        <Label>País</Label>
                                        <Input
                                            value={settings.contact.address.country}
                                            onChange={(e) => updateAddress('country', e.target.value)}
                                        />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>

                        <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                            <CardHeader>
                                <CardTitle>Redes Sociais</CardTitle>
                                <CardDescription>Links para suas redes sociais</CardDescription>
                            </CardHeader>
                            <CardContent>
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                    <div>
                                        <Label>Facebook</Label>
                                        <Input
                                            value={settings.social.facebook}
                                            onChange={(e) => updateSocial('facebook', e.target.value)}
                                            placeholder="https://facebook.com/..."
                                        />
                                    </div>
                                    <div>
                                        <Label>Instagram</Label>
                                        <Input
                                            value={settings.social.instagram}
                                            onChange={(e) => updateSocial('instagram', e.target.value)}
                                            placeholder="https://instagram.com/..."
                                        />
                                    </div>
                                    <div>
                                        <Label>Twitter/X</Label>
                                        <Input
                                            value={settings.social.twitter}
                                            onChange={(e) => updateSocial('twitter', e.target.value)}
                                            placeholder="https://twitter.com/..."
                                        />
                                    </div>
                                    <div>
                                        <Label>YouTube</Label>
                                        <Input
                                            value={settings.social.youtube}
                                            onChange={(e) => updateSocial('youtube', e.target.value)}
                                            placeholder="https://youtube.com/..."
                                        />
                                    </div>
                                    <div>
                                        <Label>LinkedIn</Label>
                                        <Input
                                            value={settings.social.linkedin}
                                            onChange={(e) => updateSocial('linkedin', e.target.value)}
                                            placeholder="https://linkedin.com/..."
                                        />
                                    </div>
                                    <div>
                                        <Label>TikTok</Label>
                                        <Input
                                            value={settings.social.tiktok}
                                            onChange={(e) => updateSocial('tiktok', e.target.value)}
                                            placeholder="https://tiktok.com/..."
                                        />
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                </TabsContent>

                {/* Localization Tab */}
                <TabsContent value="localization">
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle>Localização e Moeda</CardTitle>
                            <CardDescription>Configure região, idioma e moeda</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label>País</Label>
                                    <Select
                                        value={settings.localization.country}
                                        onValueChange={(v) => updateLocalization('country', v)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="AO">Angola</SelectItem>
                                            <SelectItem value="PT">Portugal</SelectItem>
                                            <SelectItem value="BR">Brasil</SelectItem>
                                            <SelectItem value="MZ">Moçambique</SelectItem>
                                            <SelectItem value="CV">Cabo Verde</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <Label>Idioma</Label>
                                    <Select
                                        value={settings.localization.language}
                                        onValueChange={(v) => updateLocalization('language', v)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="pt-AO">Português (Angola)</SelectItem>
                                            <SelectItem value="pt-PT">Português (Portugal)</SelectItem>
                                            <SelectItem value="pt-BR">Português (Brasil)</SelectItem>
                                            <SelectItem value="en">English</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            <div className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
                                <h4 className="font-medium mb-4">Configuração de Moeda</h4>
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                                    <div>
                                        <Label>Código</Label>
                                        <Input
                                            value={settings.localization.currency.code}
                                            onChange={(e) => updateLocalization('currency.code', e.target.value)}
                                            placeholder="AOA"
                                        />
                                    </div>
                                    <div>
                                        <Label>Símbolo</Label>
                                        <Input
                                            value={settings.localization.currency.symbol}
                                            onChange={(e) => updateLocalization('currency.symbol', e.target.value)}
                                            placeholder="Kz"
                                        />
                                    </div>
                                    <div>
                                        <Label>Posição</Label>
                                        <Select
                                            value={settings.localization.currency.position}
                                            onValueChange={(v) => updateLocalization('currency.position', v)}
                                        >
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value="before">Antes ($ 100)</SelectItem>
                                                <SelectItem value="after">Depois (100 Kz)</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div>
                                        <Label>Separador Decimal</Label>
                                        <Select
                                            value={settings.localization.currency.decimalSeparator}
                                            onValueChange={(v) => updateLocalization('currency.decimalSeparator', v)}
                                        >
                                            <SelectTrigger>
                                                <SelectValue />
                                            </SelectTrigger>
                                            <SelectContent>
                                                <SelectItem value=",">Vírgula (,)</SelectItem>
                                                <SelectItem value=".">Ponto (.)</SelectItem>
                                            </SelectContent>
                                        </Select>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Branding Tab */}
                <TabsContent value="branding">
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle>Identidade Visual</CardTitle>
                            <CardDescription>Cores e estilo da sua marca</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <Label>Cor Primária</Label>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="color"
                                            value={settings.branding.primaryColor}
                                            onChange={(e) => updateBranding('primaryColor', e.target.value)}
                                            className="w-12 h-10 rounded cursor-pointer"
                                        />
                                        <Input
                                            value={settings.branding.primaryColor}
                                            onChange={(e) => updateBranding('primaryColor', e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <Label>Cor Secundária</Label>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="color"
                                            value={settings.branding.secondaryColor}
                                            onChange={(e) => updateBranding('secondaryColor', e.target.value)}
                                            className="w-12 h-10 rounded cursor-pointer"
                                        />
                                        <Input
                                            value={settings.branding.secondaryColor}
                                            onChange={(e) => updateBranding('secondaryColor', e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <Label>Cor de Destaque</Label>
                                    <div className="flex items-center gap-2">
                                        <input
                                            type="color"
                                            value={settings.branding.accentColor}
                                            onChange={(e) => updateBranding('accentColor', e.target.value)}
                                            className="w-12 h-10 rounded cursor-pointer"
                                        />
                                        <Input
                                            value={settings.branding.accentColor}
                                            onChange={(e) => updateBranding('accentColor', e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div>
                                    <Label>Estilo do Header</Label>
                                    <Select
                                        value={settings.branding.headerStyle}
                                        onValueChange={(v) => updateBranding('headerStyle', v)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="light">Claro</SelectItem>
                                            <SelectItem value="dark">Escuro</SelectItem>
                                            <SelectItem value="gradient">Gradiente</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <Label>Fonte</Label>
                                    <Select
                                        value={settings.branding.fontFamily}
                                        onValueChange={(v) => updateBranding('fontFamily', v)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="Inter">Inter</SelectItem>
                                            <SelectItem value="Roboto">Roboto</SelectItem>
                                            <SelectItem value="Poppins">Poppins</SelectItem>
                                            <SelectItem value="Open Sans">Open Sans</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div>
                                    <Label>Borda Arredondada</Label>
                                    <Select
                                        value={settings.branding.borderRadius}
                                        onValueChange={(v) => updateBranding('borderRadius', v)}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="none">Nenhum</SelectItem>
                                            <SelectItem value="sm">Pequeno</SelectItem>
                                            <SelectItem value="md">Médio</SelectItem>
                                            <SelectItem value="lg">Grande</SelectItem>
                                            <SelectItem value="full">Completo</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                            </div>

                            {/* Preview */}
                            <div className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
                                <h4 className="font-medium mb-4">Pré-visualização</h4>
                                <div className="flex items-center gap-4">
                                    <button
                                        className="px-4 py-2 rounded-lg text-white font-medium transition-colors"
                                        style={{ backgroundColor: settings.branding.primaryColor }}
                                    >
                                        Botão Primário
                                    </button>
                                    <button
                                        className="px-4 py-2 rounded-lg text-white font-medium transition-colors"
                                        style={{ backgroundColor: settings.branding.secondaryColor }}
                                    >
                                        Botão Secundário
                                    </button>
                                    <button
                                        className="px-4 py-2 rounded-lg text-white font-medium transition-colors"
                                        style={{ backgroundColor: settings.branding.accentColor }}
                                    >
                                        Destaque
                                    </button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Shipping Tab */}
                <TabsContent value="shipping">
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle>Configurações de Frete</CardTitle>
                            <CardDescription>Configure as opções de entrega</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label>Valor Padrão do Frete</Label>
                                    <Input
                                        type="number"
                                        value={settings.shipping.defaultPrice}
                                        onChange={(e) => updateShipping('defaultPrice', Number(e.target.value))}
                                    />
                                </div>
                                <div>
                                    <Label>Mínimo para Frete Grátis</Label>
                                    <Input
                                        type="number"
                                        value={settings.shipping.freeShippingMinimum}
                                        onChange={(e) => updateShipping('freeShippingMinimum', Number(e.target.value))}
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
                                <div>
                                    <p className="font-medium text-zinc-900 dark:text-white">Habilitar Frete Grátis</p>
                                    <p className="text-sm text-zinc-500">Ofereça frete grátis para pedidos acima do valor mínimo</p>
                                </div>
                                <Switch
                                    checked={settings.shipping.enableFreeShipping}
                                    onCheckedChange={(checked) => updateShipping('enableFreeShipping', checked)}
                                />
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Payment Tab */}
                <TabsContent value="payment">
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle>Métodos de Pagamento</CardTitle>
                            <CardDescription>Configure as formas de pagamento aceitas</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {/* Multicaixa */}
                            <div className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-zinc-900 dark:text-white">Multicaixa Express</p>
                                        <p className="text-sm text-zinc-500">Pagamentos via referência Multicaixa</p>
                                    </div>
                                    <Switch
                                        checked={settings.payments.multicaixa.enabled}
                                        onCheckedChange={(checked) => updatePaymentMethod('multicaixa', 'enabled', checked)}
                                    />
                                </div>
                                {settings.payments.multicaixa.enabled && (
                                    <div>
                                        <Label>ID do Comerciante</Label>
                                        <Input
                                            value={settings.payments.multicaixa.merchantId}
                                            onChange={(e) => updatePaymentMethod('multicaixa', 'merchantId', e.target.value)}
                                            placeholder="Ex: 12345"
                                        />
                                    </div>
                                )}
                            </div>

                            {/* Bank Transfer */}
                            <div className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-zinc-900 dark:text-white">Transferência Bancária</p>
                                        <p className="text-sm text-zinc-500">Pagamentos via transferência</p>
                                    </div>
                                    <Switch
                                        checked={settings.payments.bankTransfer.enabled}
                                        onCheckedChange={(checked) => updatePaymentMethod('bankTransfer', 'enabled', checked)}
                                    />
                                </div>
                                {settings.payments.bankTransfer.enabled && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <Label>Banco</Label>
                                            <Select
                                                value={settings.payments.bankTransfer.bankName}
                                                onValueChange={(v) => updatePaymentMethod('bankTransfer', 'bankName', v)}
                                            >
                                                <SelectTrigger>
                                                    <SelectValue placeholder="Selecione" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="BAI">BAI</SelectItem>
                                                    <SelectItem value="BFA">BFA</SelectItem>
                                                    <SelectItem value="BIC">BIC</SelectItem>
                                                    <SelectItem value="BPC">BPC</SelectItem>
                                                    <SelectItem value="Atlantico">Atlântico</SelectItem>
                                                    <SelectItem value="Standard Bank">Standard Bank</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                        <div>
                                            <Label>Titular da Conta</Label>
                                            <Input
                                                value={settings.payments.bankTransfer.accountHolder}
                                                onChange={(e) => updatePaymentMethod('bankTransfer', 'accountHolder', e.target.value)}
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <Label>IBAN</Label>
                                            <Input
                                                value={settings.payments.bankTransfer.iban}
                                                onChange={(e) => updatePaymentMethod('bankTransfer', 'iban', e.target.value)}
                                                placeholder="AO06 0000 0000 0000 0000 0000 0"
                                            />
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Cash on Delivery */}
                            <div className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-zinc-900 dark:text-white">Pagamento na Entrega</p>
                                        <p className="text-sm text-zinc-500">Clientes pagam ao receber o pedido</p>
                                    </div>
                                    <Switch
                                        checked={settings.payments.cashOnDelivery.enabled}
                                        onCheckedChange={(checked) => updatePaymentMethod('cashOnDelivery', 'enabled', checked)}
                                    />
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Notifications Tab */}
                <TabsContent value="notifications">
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle>Notificações</CardTitle>
                            <CardDescription>Configure as notificações do sistema</CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
                                <div>
                                    <p className="font-medium text-zinc-900 dark:text-white">Novos Pedidos</p>
                                    <p className="text-sm text-zinc-500">Receber email quando houver novo pedido</p>
                                </div>
                                <Switch
                                    checked={settings.notifications.emailNewOrder}
                                    onCheckedChange={(checked) => updateNotifications('emailNewOrder', checked)}
                                />
                            </div>

                            <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
                                <div>
                                    <p className="font-medium text-zinc-900 dark:text-white">Estoque Baixo</p>
                                    <p className="text-sm text-zinc-500">Alertar quando produtos estiverem com estoque baixo</p>
                                </div>
                                <Switch
                                    checked={settings.notifications.emailLowStock}
                                    onCheckedChange={(checked) => updateNotifications('emailLowStock', checked)}
                                />
                            </div>

                            <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
                                <div>
                                    <p className="font-medium text-zinc-900 dark:text-white">Novos Clientes</p>
                                    <p className="text-sm text-zinc-500">Receber email quando novo cliente se registrar</p>
                                </div>
                                <Switch
                                    checked={settings.notifications.emailNewCustomer}
                                    onCheckedChange={(checked) => updateNotifications('emailNewCustomer', checked)}
                                />
                            </div>

                            <div>
                                <Label>Limiar de Estoque Baixo</Label>
                                <Input
                                    type="number"
                                    min="1"
                                    value={settings.notifications.lowStockThreshold}
                                    onChange={(e) => updateNotifications('lowStockThreshold', Number(e.target.value))}
                                    className="max-w-[200px]"
                                />
                                <p className="text-sm text-zinc-500 mt-1">
                                    Alertar quando o estoque for menor ou igual a este valor
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
