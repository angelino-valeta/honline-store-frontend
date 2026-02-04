'use client';

import { useState } from 'react';
import {
    Store,
    Globe,
    Truck,
    CreditCard,
    Bell,
    Shield,
    Save,
    Loader2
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

export default function SettingsPage() {
    const [saving, setSaving] = useState(false);

    // Store Settings
    const [storeSettings, setStoreSettings] = useState({
        name: 'AO Market',
        email: 'contato@aomarket.ao',
        phone: '+244 923 456 789',
        address: 'Rua da Missão, 123, Luanda, Angola',
        description: 'A melhor loja online de Angola',
        currency: 'AOA',
        language: 'pt-AO'
    });

    // Shipping Settings
    const [shippingSettings, setShippingSettings] = useState({
        freeShippingMinimum: 50000,
        defaultShippingPrice: 2500,
        enableFreeShipping: true,
        provinces: ['Luanda', 'Benguela', 'Huambo', 'Cabinda', 'Huíla']
    });

    // Payment Settings
    const [paymentSettings, setPaymentSettings] = useState({
        enableMulticaixa: true,
        enableBankTransfer: true,
        enableCashOnDelivery: true,
        multicaixaEntityId: '',
        bankName: 'BAI',
        bankIban: '',
        bankAccountHolder: ''
    });

    // Notification Settings
    const [notificationSettings, setNotificationSettings] = useState({
        emailNewOrder: true,
        emailLowStock: true,
        emailNewCustomer: false,
        lowStockThreshold: 5
    });

    const handleSave = async (section: string) => {
        try {
            setSaving(true);
            // Simular chamada API
            await new Promise(resolve => setTimeout(resolve, 1000));
            toast.success(`Configurações de ${section} salvas com sucesso!`);
        } catch (error) {
            toast.error('Erro ao salvar configurações');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-zinc-900 dark:text-white">
                    Configurações
                </h1>
                <p className="text-zinc-500 dark:text-zinc-400">
                    Gerencie as configurações da loja
                </p>
            </div>

            <Tabs defaultValue="store" className="space-y-6">
                <TabsList className="bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 p-1 h-auto flex-wrap">
                    <TabsTrigger value="store" className="flex items-center gap-2">
                        <Store className="w-4 h-4" />
                        <span className="hidden sm:inline">Loja</span>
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

                {/* Store Settings */}
                <TabsContent value="store">
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle>Configurações da Loja</CardTitle>
                            <CardDescription>
                                Informações básicas da sua loja online
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="storeName">Nome da Loja</Label>
                                    <Input
                                        id="storeName"
                                        value={storeSettings.name}
                                        onChange={(e) => setStoreSettings(prev => ({ ...prev, name: e.target.value }))}
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="storeEmail">Email de Contato</Label>
                                    <Input
                                        id="storeEmail"
                                        type="email"
                                        value={storeSettings.email}
                                        onChange={(e) => setStoreSettings(prev => ({ ...prev, email: e.target.value }))}
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="storePhone">Telefone</Label>
                                    <Input
                                        id="storePhone"
                                        value={storeSettings.phone}
                                        onChange={(e) => setStoreSettings(prev => ({ ...prev, phone: e.target.value }))}
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="language">Idioma</Label>
                                    <Select
                                        value={storeSettings.language}
                                        onValueChange={(value) => setStoreSettings(prev => ({ ...prev, language: value }))}
                                    >
                                        <SelectTrigger>
                                            <SelectValue />
                                        </SelectTrigger>
                                        <SelectContent>
                                            <SelectItem value="pt-AO">Português (Angola)</SelectItem>
                                            <SelectItem value="pt-BR">Português (Brasil)</SelectItem>
                                            <SelectItem value="en">English</SelectItem>
                                        </SelectContent>
                                    </Select>
                                </div>
                                <div className="md:col-span-2">
                                    <Label htmlFor="storeAddress">Endereço</Label>
                                    <Input
                                        id="storeAddress"
                                        value={storeSettings.address}
                                        onChange={(e) => setStoreSettings(prev => ({ ...prev, address: e.target.value }))}
                                    />
                                </div>
                                <div className="md:col-span-2">
                                    <Label htmlFor="storeDescription">Descrição da Loja</Label>
                                    <Textarea
                                        id="storeDescription"
                                        value={storeSettings.description}
                                        onChange={(e) => setStoreSettings(prev => ({ ...prev, description: e.target.value }))}
                                        rows={3}
                                    />
                                </div>
                            </div>
                            <div className="flex justify-end">
                                <Button
                                    className="bg-orange-500 hover:bg-orange-600"
                                    onClick={() => handleSave('Loja')}
                                    disabled={saving}
                                >
                                    {saving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                                    Salvar
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Shipping Settings */}
                <TabsContent value="shipping">
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle>Configurações de Frete</CardTitle>
                            <CardDescription>
                                Configure as opções de entrega e frete
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <Label htmlFor="defaultShipping">Valor Padrão do Frete (AOA)</Label>
                                    <Input
                                        id="defaultShipping"
                                        type="number"
                                        value={shippingSettings.defaultShippingPrice}
                                        onChange={(e) => setShippingSettings(prev => ({ ...prev, defaultShippingPrice: Number(e.target.value) }))}
                                    />
                                </div>
                                <div>
                                    <Label htmlFor="freeShippingMin">Mínimo para Frete Grátis (AOA)</Label>
                                    <Input
                                        id="freeShippingMin"
                                        type="number"
                                        value={shippingSettings.freeShippingMinimum}
                                        onChange={(e) => setShippingSettings(prev => ({ ...prev, freeShippingMinimum: Number(e.target.value) }))}
                                    />
                                </div>
                            </div>

                            <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
                                <div>
                                    <p className="font-medium text-zinc-900 dark:text-white">Habilitar Frete Grátis</p>
                                    <p className="text-sm text-zinc-500">
                                        Ofereça frete grátis para pedidos acima do valor mínimo
                                    </p>
                                </div>
                                <Switch
                                    checked={shippingSettings.enableFreeShipping}
                                    onCheckedChange={(checked) => setShippingSettings(prev => ({ ...prev, enableFreeShipping: checked }))}
                                />
                            </div>

                            <div className="flex justify-end">
                                <Button
                                    className="bg-orange-500 hover:bg-orange-600"
                                    onClick={() => handleSave('Frete')}
                                    disabled={saving}
                                >
                                    {saving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                                    Salvar
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Payment Settings */}
                <TabsContent value="payment">
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle>Métodos de Pagamento</CardTitle>
                            <CardDescription>
                                Configure as formas de pagamento aceitas
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            {/* Multicaixa Express */}
                            <div className="p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg space-y-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="font-medium text-zinc-900 dark:text-white">Multicaixa Express</p>
                                        <p className="text-sm text-zinc-500">Pagamentos via referência Multicaixa</p>
                                    </div>
                                    <Switch
                                        checked={paymentSettings.enableMulticaixa}
                                        onCheckedChange={(checked) => setPaymentSettings(prev => ({ ...prev, enableMulticaixa: checked }))}
                                    />
                                </div>
                                {paymentSettings.enableMulticaixa && (
                                    <div>
                                        <Label htmlFor="multicaixaEntity">ID da Entidade</Label>
                                        <Input
                                            id="multicaixaEntity"
                                            value={paymentSettings.multicaixaEntityId}
                                            onChange={(e) => setPaymentSettings(prev => ({ ...prev, multicaixaEntityId: e.target.value }))}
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
                                        checked={paymentSettings.enableBankTransfer}
                                        onCheckedChange={(checked) => setPaymentSettings(prev => ({ ...prev, enableBankTransfer: checked }))}
                                    />
                                </div>
                                {paymentSettings.enableBankTransfer && (
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <Label htmlFor="bankName">Banco</Label>
                                            <Select
                                                value={paymentSettings.bankName}
                                                onValueChange={(value) => setPaymentSettings(prev => ({ ...prev, bankName: value }))}
                                            >
                                                <SelectTrigger>
                                                    <SelectValue />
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
                                            <Label htmlFor="bankHolder">Titular da Conta</Label>
                                            <Input
                                                id="bankHolder"
                                                value={paymentSettings.bankAccountHolder}
                                                onChange={(e) => setPaymentSettings(prev => ({ ...prev, bankAccountHolder: e.target.value }))}
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <Label htmlFor="bankIban">IBAN</Label>
                                            <Input
                                                id="bankIban"
                                                value={paymentSettings.bankIban}
                                                onChange={(e) => setPaymentSettings(prev => ({ ...prev, bankIban: e.target.value }))}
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
                                        checked={paymentSettings.enableCashOnDelivery}
                                        onCheckedChange={(checked) => setPaymentSettings(prev => ({ ...prev, enableCashOnDelivery: checked }))}
                                    />
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <Button
                                    className="bg-orange-500 hover:bg-orange-600"
                                    onClick={() => handleSave('Pagamento')}
                                    disabled={saving}
                                >
                                    {saving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                                    Salvar
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>

                {/* Notification Settings */}
                <TabsContent value="notifications">
                    <Card className="bg-white dark:bg-zinc-800 border-zinc-200 dark:border-zinc-700">
                        <CardHeader>
                            <CardTitle>Notificações</CardTitle>
                            <CardDescription>
                                Configure as notificações do sistema
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-6">
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
                                    <div>
                                        <p className="font-medium text-zinc-900 dark:text-white">Novos Pedidos</p>
                                        <p className="text-sm text-zinc-500">Receber email quando houver novo pedido</p>
                                    </div>
                                    <Switch
                                        checked={notificationSettings.emailNewOrder}
                                        onCheckedChange={(checked) => setNotificationSettings(prev => ({ ...prev, emailNewOrder: checked }))}
                                    />
                                </div>

                                <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
                                    <div>
                                        <p className="font-medium text-zinc-900 dark:text-white">Estoque Baixo</p>
                                        <p className="text-sm text-zinc-500">Alertar quando produtos estiverem com estoque baixo</p>
                                    </div>
                                    <Switch
                                        checked={notificationSettings.emailLowStock}
                                        onCheckedChange={(checked) => setNotificationSettings(prev => ({ ...prev, emailLowStock: checked }))}
                                    />
                                </div>

                                <div className="flex items-center justify-between p-4 bg-zinc-50 dark:bg-zinc-900 rounded-lg">
                                    <div>
                                        <p className="font-medium text-zinc-900 dark:text-white">Novos Clientes</p>
                                        <p className="text-sm text-zinc-500">Receber email quando novo cliente se registrar</p>
                                    </div>
                                    <Switch
                                        checked={notificationSettings.emailNewCustomer}
                                        onCheckedChange={(checked) => setNotificationSettings(prev => ({ ...prev, emailNewCustomer: checked }))}
                                    />
                                </div>
                            </div>

                            <div>
                                <Label htmlFor="lowStockThreshold">Limiar de Estoque Baixo</Label>
                                <Input
                                    id="lowStockThreshold"
                                    type="number"
                                    min="1"
                                    value={notificationSettings.lowStockThreshold}
                                    onChange={(e) => setNotificationSettings(prev => ({ ...prev, lowStockThreshold: Number(e.target.value) }))}
                                    className="max-w-[200px]"
                                />
                                <p className="text-sm text-zinc-500 mt-1">
                                    Alertar quando o estoque for menor ou igual a este valor
                                </p>
                            </div>

                            <div className="flex justify-end">
                                <Button
                                    className="bg-orange-500 hover:bg-orange-600"
                                    onClick={() => handleSave('Notificações')}
                                    disabled={saving}
                                >
                                    {saving ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Save className="w-4 h-4 mr-2" />}
                                    Salvar
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </TabsContent>
            </Tabs>
        </div>
    );
}
