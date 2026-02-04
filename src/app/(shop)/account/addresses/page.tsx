'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
    ArrowLeft,
    MapPin,
    Plus,
    Edit2,
    Trash2,
    Home,
    Building2,
    CheckCircle,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select';
import { toast } from 'sonner';

const provinces = [
    'Luanda', 'Benguela', 'Huambo', 'Huíla', 'Cabinda', 'Lunda Norte', 'Lunda Sul',
    'Malanje', 'Moxico', 'Namibe', 'Uíge', 'Zaire', 'Bié', 'Cuanza Norte', 'Cuanza Sul',
    'Cuando Cubango', 'Cunene', 'Bengo',
];

const mockAddresses = [
    {
        id: '1',
        name: 'Casa',
        recipientName: 'João Sebastião',
        phone: '+244 923 456 789',
        street: 'Rua da Missão, 45',
        neighborhood: 'Maianga',
        city: 'Luanda',
        province: 'Luanda',
        isDefault: true,
        type: 'home',
    },
    {
        id: '2',
        name: 'Escritório',
        recipientName: 'João Sebastião',
        phone: '+244 923 456 789',
        street: 'Av. 4 de Fevereiro, 120, 5º andar',
        neighborhood: 'Ingombota',
        city: 'Luanda',
        province: 'Luanda',
        isDefault: false,
        type: 'work',
    },
];

export default function AddressesPage() {
    const [addresses, setAddresses] = useState(mockAddresses);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const setAsDefault = (id: string) => {
        setAddresses(addresses.map(addr => ({
            ...addr,
            isDefault: addr.id === id,
        })));
        toast.success('Endereço principal atualizado');
    };

    const deleteAddress = (id: string) => {
        setAddresses(addresses.filter(addr => addr.id !== id));
        toast.success('Endereço removido');
    };

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 py-28 py-28 px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mb-8"
                >
                    <Link href="/account" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-4">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Voltar à Conta
                    </Link>
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-3xl font-bold flex items-center gap-3">
                                <MapPin className="h-8 w-8 text-violet-600" />
                                Meus Endereços
                            </h1>
                            <p className="text-muted-foreground">{addresses.length} endereços guardados</p>
                        </div>
                        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                            <DialogTrigger asChild>
                                <Button className="bg-violet-600 hover:bg-violet-700">
                                    <Plus className="h-4 w-4 mr-2" />
                                    Novo Endereço
                                </Button>
                            </DialogTrigger>
                            <DialogContent className="max-w-lg">
                                <DialogHeader>
                                    <DialogTitle>Adicionar Endereço</DialogTitle>
                                    <DialogDescription>
                                        Preencha os dados do novo endereço de entrega
                                    </DialogDescription>
                                </DialogHeader>
                                <form className="space-y-4 mt-4">
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="name">Nome do Endereço</Label>
                                            <Input id="name" placeholder="Ex: Casa, Escritório" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="recipientName">Nome do Destinatário</Label>
                                            <Input id="recipientName" placeholder="Nome completo" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="phone">Telefone</Label>
                                        <Input id="phone" placeholder="+244 9XX XXX XXX" />
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="street">Morada</Label>
                                        <Input id="street" placeholder="Rua, número, andar" />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <Label htmlFor="neighborhood">Bairro</Label>
                                            <Input id="neighborhood" placeholder="Bairro" />
                                        </div>
                                        <div className="space-y-2">
                                            <Label htmlFor="city">Cidade</Label>
                                            <Input id="city" placeholder="Cidade" />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <Label htmlFor="province">Província</Label>
                                        <Select>
                                            <SelectTrigger>
                                                <SelectValue placeholder="Selecione a província" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {provinces.map((province) => (
                                                    <SelectItem key={province} value={province.toLowerCase()}>
                                                        {province}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </div>
                                    <div className="flex justify-end gap-3 pt-4">
                                        <Button variant="outline" type="button" onClick={() => setIsDialogOpen(false)}>
                                            Cancelar
                                        </Button>
                                        <Button type="submit" className="bg-violet-600 hover:bg-violet-700">
                                            Guardar Endereço
                                        </Button>
                                    </div>
                                </form>
                            </DialogContent>
                        </Dialog>
                    </div>
                </motion.div>

                {/* Address List */}
                <div className="space-y-4">
                    {addresses.map((address, index) => (
                        <motion.div
                            key={address.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <Card className={`border-0 shadow-lg ${address.isDefault ? 'ring-2 ring-violet-500' : ''}`}>
                                <CardContent className="p-6">
                                    <div className="flex items-start justify-between">
                                        <div className="flex items-start gap-4">
                                            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${address.type === 'home'
                                                ? 'bg-violet-100 dark:bg-violet-900/30'
                                                : 'bg-blue-100 dark:bg-blue-900/30'
                                                }`}>
                                                {address.type === 'home' ? (
                                                    <Home className="h-6 w-6 text-violet-600" />
                                                ) : (
                                                    <Building2 className="h-6 w-6 text-blue-600" />
                                                )}
                                            </div>
                                            <div>
                                                <div className="flex items-center gap-2 mb-1">
                                                    <h3 className="font-bold text-lg">{address.name}</h3>
                                                    {address.isDefault && (
                                                        <Badge className="bg-violet-100 text-violet-700 border-0">
                                                            Principal
                                                        </Badge>
                                                    )}
                                                </div>
                                                <p className="font-medium">{address.recipientName}</p>
                                                <p className="text-muted-foreground text-sm">{address.phone}</p>
                                                <p className="text-sm mt-2">{address.street}</p>
                                                <p className="text-sm text-muted-foreground">
                                                    {address.neighborhood}, {address.city}, {address.province}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex flex-col gap-2">
                                            <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-foreground">
                                                <Edit2 className="h-4 w-4" />
                                            </Button>
                                            {!address.isDefault && (
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    className="text-red-500 hover:text-red-600 hover:bg-red-50"
                                                    onClick={() => deleteAddress(address.id)}
                                                >
                                                    <Trash2 className="h-4 w-4" />
                                                </Button>
                                            )}
                                        </div>
                                    </div>
                                    {!address.isDefault && (
                                        <Button
                                            variant="outline"
                                            size="sm"
                                            className="mt-4"
                                            onClick={() => setAsDefault(address.id)}
                                        >
                                            <CheckCircle className="h-4 w-4 mr-2" />
                                            Definir como Principal
                                        </Button>
                                    )}
                                </CardContent>
                            </Card>
                        </motion.div>
                    ))}
                </div>

                {addresses.length === 0 && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-center py-16"
                    >
                        <MapPin className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                        <h3 className="text-xl font-semibold mb-2">Nenhum endereço guardado</h3>
                        <p className="text-muted-foreground mb-6">
                            Adicione um endereço para facilitar as suas compras
                        </p>
                        <Button onClick={() => setIsDialogOpen(true)}>
                            <Plus className="h-4 w-4 mr-2" />
                            Adicionar Endereço
                        </Button>
                    </motion.div>
                )}
            </div>
        </div>
    );
}
