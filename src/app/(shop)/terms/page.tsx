'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { FileText, ArrowLeft } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useStoreSettings } from '@/stores/store-settings-store';

export default function TermsPage() {
    const { settings } = useStoreSettings();
    const storeName = settings.identity?.name || 'Minha Loja';

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
            {/* Hero */}
            <section className="pt-28 py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-violet-600 to-purple-700">
                <div className="max-w-4xl mx-auto text-center text-white">
                    <Badge className="mb-4 bg-white/10 border-white/20 text-white">
                        <FileText className="h-3 w-3 mr-1" />
                        Documento Legal
                    </Badge>
                    <h1 className="text-4xl font-bold mb-2">Termos e Condições</h1>
                    <p className="text-white/80">Última atualização: 1 de Fevereiro de 2026</p>
                </div>
            </section>

            {/* Content */}
            <section className="py-12 px-4 sm:px-6 lg:px-8">
                <div className="max-w-3xl mx-auto">
                    <Link href="/" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8">
                        <ArrowLeft className="h-4 w-4 mr-2" />
                        Voltar à Página Inicial
                    </Link>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="prose prose-zinc dark:prose-invert max-w-none"
                    >
                        <h2>1. Aceitação dos Termos</h2>
                        <p>
                            Ao aceder e utilizar a plataforma {storeName} (doravante "Plataforma"), o utilizador concorda em cumprir e estar vinculado aos presentes Termos e Condições de utilização. Se não concordar com qualquer parte destes termos, não deverá utilizar a nossa Plataforma.
                        </p>

                        <h2>2. Definições</h2>
                        <p>Para efeitos destes Termos e Condições:</p>
                        <ul>
                            <li><strong>"{storeName}"</strong> refere-se à empresa proprietária da plataforma, com sede em Luanda, Angola.</li>
                            <li><strong>"Utilizador"</strong> refere-se a qualquer pessoa que aceda ou utilize a Plataforma.</li>
                            <li><strong>"Produtos"</strong> refere-se a todos os artigos disponíveis para compra na Plataforma.</li>
                            <li><strong>"Conta"</strong> refere-se ao registo pessoal do utilizador na Plataforma.</li>
                        </ul>

                        <h2>3. Registo e Conta</h2>
                        <p>
                            Para efetuar compras na Plataforma, o utilizador deve criar uma conta fornecendo informações verdadeiras, atuais e completas. O utilizador é responsável por manter a confidencialidade das suas credenciais de acesso e por todas as atividades realizadas na sua conta.
                        </p>

                        <h2>4. Produtos e Preços</h2>
                        <p>
                            Todos os preços apresentados estão em Kwanzas Angolanos (AOA/Kz) e incluem IVA quando aplicável. A {storeName} reserva-se o direito de alterar preços sem aviso prévio. O preço aplicável será sempre o exibido no momento da confirmação da compra.
                        </p>
                        <p>
                            Fazemos todos os esforços para garantir que as descrições e imagens dos produtos são precisas. No entanto, não garantimos que as cores exibidas no seu dispositivo correspondam exatamente às cores reais dos produtos.
                        </p>

                        <h2>5. Processamento de Pedidos</h2>
                        <p>
                            A confirmação da receção do pedido não constitui aceitação do mesmo. A {storeName} reserva-se o direito de recusar ou cancelar qualquer pedido por razões que incluem, mas não se limitam a:
                        </p>
                        <ul>
                            <li>Erro no preço ou descrição do produto</li>
                            <li>Disponibilidade insuficiente de stock</li>
                            <li>Suspeita de fraude ou atividade ilegítima</li>
                            <li>Problemas com o pagamento</li>
                        </ul>

                        <h2>6. Pagamentos</h2>
                        <p>
                            Aceitamos os seguintes métodos de pagamento: Multicaixa Express, Unitel Money, Africell Money, Transferência Bancária e cartões Visa/Mastercard. Todos os pagamentos são processados através de gateways seguros e encriptados.
                        </p>

                        <h2>7. Entregas</h2>
                        <p>
                            Fazemos entregas para todas as 18 províncias de Angola. Os prazos de entrega variam conforme a localização:
                        </p>
                        <ul>
                            <li><strong>Luanda:</strong> 24-48 horas úteis</li>
                            <li><strong>Outras províncias:</strong> 3-7 dias úteis</li>
                        </ul>
                        <p>
                            Os custos de entrega são calculados durante o checkout e podem variar conforme o peso, volume e destino.
                        </p>

                        <h2>8. Devoluções e Reembolsos</h2>
                        <p>
                            O utilizador tem o direito de devolver produtos no prazo de 7 dias após a receção, desde que:
                        </p>
                        <ul>
                            <li>O produto esteja em condições originais, não usado</li>
                            <li>Mantenha todas as etiquetas e embalagem original</li>
                            <li>Apresente o comprovativo de compra</li>
                        </ul>
                        <p>
                            Produtos personalizados, roupa interior e artigos de higiene pessoal não são elegíveis para devolução.
                        </p>

                        <h2>9. Garantia</h2>
                        <p>
                            Todos os produtos vendidos pela {storeName} beneficiam da garantia legal aplicável em Angola. Defeitos de fabrico são cobertos pela garantia do fabricante.
                        </p>

                        <h2>10. Propriedade Intelectual</h2>
                        <p>
                            Todo o conteúdo da Plataforma, incluindo textos, imagens, logotipos e design, é propriedade da {storeName} ou dos seus licenciadores e está protegido por direitos de autor e outras leis de propriedade intelectual.
                        </p>

                        <h2>11. Limitação de Responsabilidade</h2>
                        <p>
                            A {storeName} não será responsável por danos indiretos, incidentais, especiais ou consequenciais resultantes do uso ou incapacidade de uso da Plataforma ou dos produtos adquiridos.
                        </p>

                        <h2>12. Alterações aos Termos</h2>
                        <p>
                            A {storeName} reserva-se o direito de modificar estes Termos e Condições a qualquer momento. As alterações entram em vigor imediatamente após a sua publicação na Plataforma. O uso continuado da Plataforma constitui aceitação dos termos modificados.
                        </p>

                        <h2>13. Lei Aplicável</h2>
                        <p>
                            Estes Termos e Condições são regidos pelas leis da República de Angola. Quaisquer disputas serão submetidas aos tribunais competentes de Luanda, Angola.
                        </p>

                        <h2>14. Contacto</h2>
                        <p>
                            Para questões relacionadas com estes Termos e Condições, entre em contacto:
                        </p>
                        <ul>
                            <li>Email: legal@cassilosport.ao</li>
                            <li>Telefone: +244 923 456 789</li>
                            <li>Morada: Rua Comandante Che Guevara, 123, Ingombota, Luanda, Angola</li>
                        </ul>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
