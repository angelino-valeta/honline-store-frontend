'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CreditCard, Wallet, QrCode, ChevronRight, Lock, Check, ArrowLeft, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Separator } from '@/components/ui/separator';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useCartStore } from '@/stores/cart-store';
import { formatCurrency } from '@/lib/utils';
import { toast } from 'sonner';

const steps = ['Endereço', 'Pagamento', 'Confirmação'];

export default function CheckoutPage() {
    const { cart } = useCartStore();
    const [currentStep, setCurrentStep] = useState(0);
    const [isProcessing, setIsProcessing] = useState(false);
    const [paymentMethod, setPaymentMethod] = useState('credit');
    const [address, setAddress] = useState({ cep: '', street: '', number: '', complement: '', neighborhood: '', city: '', state: '' });

    const subtotal = cart?.subtotal || 0;
    const shipping = subtotal >= 299 ? 0 : 29.90;
    const total = subtotal + shipping;

    const handleCepChange = async (cep: string) => {
        setAddress({ ...address, cep });
        if (cep.replace(/\D/g, '').length === 8) {
            // Simulate CEP lookup
            setAddress(prev => ({ ...prev, street: 'Av. Paulista', neighborhood: 'Bela Vista', city: 'São Paulo', state: 'SP' }));
        }
    };

    const handlePlaceOrder = async () => {
        setIsProcessing(true);
        await new Promise(r => setTimeout(r, 2000));
        toast.success('Pedido realizado com sucesso!');
        window.location.href = '/orders';
    };

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
            <div className="max-w-5xl mx-auto px-4 py-8">
                {/* Breadcrumb */}
                <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-8">
                    <Link href="/" className="hover:text-violet-600">Início</Link>
                    <ChevronRight className="h-4 w-4" />
                    <Link href="/cart" className="hover:text-violet-600">Carrinho</Link>
                    <ChevronRight className="h-4 w-4" />
                    <span className="text-foreground font-medium">Checkout</span>
                </nav>

                {/* Steps */}
                <div className="flex items-center justify-center mb-12">
                    {steps.map((step, i) => (
                        <div key={step} className="flex items-center">
                            <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 font-semibold ${i <= currentStep ? 'bg-violet-500 border-violet-500 text-white' : 'border-zinc-300 text-zinc-400'}`}>
                                {i < currentStep ? <Check className="h-5 w-5" /> : i + 1}
                            </div>
                            <span className={`ml-2 hidden sm:block ${i <= currentStep ? 'text-foreground font-medium' : 'text-muted-foreground'}`}>{step}</span>
                            {i < steps.length - 1 && <div className={`w-16 sm:w-24 h-0.5 mx-4 ${i < currentStep ? 'bg-violet-500' : 'bg-zinc-300'}`} />}
                        </div>
                    ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Forms */}
                    <div className="lg:col-span-2 space-y-6">
                        {currentStep === 0 && (
                            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                                <Card>
                                    <CardHeader><CardTitle>Endereço de Entrega</CardTitle></CardHeader>
                                    <CardContent className="space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div><Label>CEP</Label><Input placeholder="00000-000" value={address.cep} onChange={e => handleCepChange(e.target.value)} /></div>
                                            <div className="flex items-end"><Button variant="outline" type="button">Buscar CEP</Button></div>
                                        </div>
                                        <div className="grid grid-cols-3 gap-4">
                                            <div className="col-span-2"><Label>Rua</Label><Input placeholder="Nome da rua" value={address.street} onChange={e => setAddress({ ...address, street: e.target.value })} /></div>
                                            <div><Label>Número</Label><Input placeholder="123" value={address.number} onChange={e => setAddress({ ...address, number: e.target.value })} /></div>
                                        </div>
                                        <div><Label>Complemento</Label><Input placeholder="Apto, bloco, etc." value={address.complement} onChange={e => setAddress({ ...address, complement: e.target.value })} /></div>
                                        <div className="grid grid-cols-3 gap-4">
                                            <div><Label>Bairro</Label><Input value={address.neighborhood} onChange={e => setAddress({ ...address, neighborhood: e.target.value })} /></div>
                                            <div><Label>Cidade</Label><Input value={address.city} onChange={e => setAddress({ ...address, city: e.target.value })} /></div>
                                            <div><Label>Estado</Label><Input value={address.state} onChange={e => setAddress({ ...address, state: e.target.value })} /></div>
                                        </div>
                                        <Button onClick={() => setCurrentStep(1)} className="w-full bg-gradient-to-r from-violet-500 to-purple-600">Continuar para Pagamento</Button>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        )}

                        {currentStep === 1 && (
                            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                                <Card>
                                    <CardHeader><CardTitle>Método de Pagamento</CardTitle></CardHeader>
                                    <CardContent className="space-y-6">
                                        <RadioGroup value={paymentMethod} onValueChange={setPaymentMethod} className="space-y-3">
                                            {[
                                                { value: 'credit', icon: CreditCard, label: 'Cartão de Crédito', desc: 'Até 12x sem juros' },
                                                { value: 'debit', icon: Wallet, label: 'Cartão de Débito', desc: 'Pagamento à vista' },
                                                { value: 'pix', icon: QrCode, label: 'PIX', desc: '10% de desconto' },
                                            ].map(m => (
                                                <div key={m.value} className={`flex items-center space-x-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${paymentMethod === m.value ? 'border-violet-500 bg-violet-50 dark:bg-violet-950' : 'border-zinc-200'}`}>
                                                    <RadioGroupItem value={m.value} id={m.value} />
                                                    <m.icon className="h-6 w-6 text-violet-500" />
                                                    <div><Label htmlFor={m.value} className="cursor-pointer font-medium">{m.label}</Label><p className="text-sm text-muted-foreground">{m.desc}</p></div>
                                                </div>
                                            ))}
                                        </RadioGroup>

                                        {paymentMethod === 'credit' && (
                                            <div className="space-y-4 mt-6">
                                                <div><Label>Número do Cartão</Label><Input placeholder="0000 0000 0000 0000" /></div>
                                                <div className="grid grid-cols-2 gap-4">
                                                    <div><Label>Validade</Label><Input placeholder="MM/AA" /></div>
                                                    <div><Label>CVV</Label><Input placeholder="123" /></div>
                                                </div>
                                                <div><Label>Nome no Cartão</Label><Input placeholder="Como está no cartão" /></div>
                                            </div>
                                        )}

                                        {paymentMethod === 'pix' && (
                                            <div className="text-center p-6 bg-zinc-100 dark:bg-zinc-800 rounded-xl">
                                                <QrCode className="h-48 w-48 mx-auto text-zinc-800 dark:text-zinc-200" />
                                                <p className="mt-4 text-sm text-muted-foreground">Escaneie o QR Code para pagar</p>
                                            </div>
                                        )}

                                        <div className="flex gap-3">
                                            <Button variant="outline" onClick={() => setCurrentStep(0)}><ArrowLeft className="mr-2 h-4 w-4" />Voltar</Button>
                                            <Button onClick={() => setCurrentStep(2)} className="flex-1 bg-gradient-to-r from-violet-500 to-purple-600">Revisar Pedido</Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        )}

                        {currentStep === 2 && (
                            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
                                <Card>
                                    <CardHeader><CardTitle>Confirmar Pedido</CardTitle></CardHeader>
                                    <CardContent className="space-y-6">
                                        <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-xl">
                                            <h4 className="font-medium mb-2">Endereço de Entrega</h4>
                                            <p className="text-sm text-muted-foreground">{address.street}, {address.number} {address.complement && `- ${address.complement}`}<br />{address.neighborhood}, {address.city} - {address.state}<br />CEP: {address.cep}</p>
                                        </div>
                                        <div className="p-4 bg-zinc-50 dark:bg-zinc-800 rounded-xl">
                                            <h4 className="font-medium mb-2">Método de Pagamento</h4>
                                            <p className="text-sm text-muted-foreground">{paymentMethod === 'credit' ? 'Cartão de Crédito' : paymentMethod === 'debit' ? 'Cartão de Débito' : 'PIX'}</p>
                                        </div>
                                        <div className="flex gap-3">
                                            <Button variant="outline" onClick={() => setCurrentStep(1)}><ArrowLeft className="mr-2 h-4 w-4" />Voltar</Button>
                                            <Button onClick={handlePlaceOrder} disabled={isProcessing} className="flex-1 bg-gradient-to-r from-violet-500 to-purple-600 h-14 text-lg">
                                                {isProcessing ? <><Loader2 className="mr-2 h-5 w-5 animate-spin" />Processando...</> : <><Lock className="mr-2 h-5 w-5" />Finalizar Pedido - {formatCurrency(total)}</>}
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            </motion.div>
                        )}
                    </div>

                    {/* Order Summary */}
                    <div>
                        <Card className="sticky top-24">
                            <CardHeader><CardTitle>Resumo</CardTitle></CardHeader>
                            <CardContent className="space-y-4">
                                {cart?.items.map(item => (
                                    <div key={item._id} className="flex justify-between text-sm">
                                        <span>{item.quantity}x {item.product.name}</span>
                                        <span>{formatCurrency(item.price * item.quantity)}</span>
                                    </div>
                                ))}
                                <Separator />
                                <div className="flex justify-between text-sm"><span>Subtotal</span><span>{formatCurrency(subtotal)}</span></div>
                                <div className="flex justify-between text-sm"><span>Frete</span>{shipping === 0 ? <span className="text-emerald-600">Grátis</span> : <span>{formatCurrency(shipping)}</span>}</div>
                                <Separator />
                                <div className="flex justify-between font-bold text-lg"><span>Total</span><span className="text-violet-600">{formatCurrency(total)}</span></div>
                                <div className="flex items-center justify-center space-x-2 text-xs text-muted-foreground pt-4"><Lock className="h-4 w-4" /><span>Pagamento 100% seguro</span></div>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </div>
    );
}
