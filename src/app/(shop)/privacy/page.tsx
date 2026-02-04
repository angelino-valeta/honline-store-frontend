'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Shield, ArrowLeft } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { useStoreSettings } from '@/stores/store-settings-store';

export default function PrivacyPage() {
    const { settings } = useStoreSettings();
    const storeName = settings.identity?.name || 'Minha Loja';

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
            {/* Hero */}
            <section className="pt-28 py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-violet-600 to-purple-700">
                <div className="max-w-4xl mx-auto text-center text-white">
                    <Badge className="mb-4 bg-white/10 border-white/20 text-white">
                        <Shield className="h-3 w-3 mr-1" />
                        Privacidade
                    </Badge>
                    <h1 className="text-4xl font-bold mb-2">Política de Privacidade</h1>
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
                        <h2>1. Introdução</h2>
                        <p>
                            A {storeName} está comprometida com a proteção da privacidade dos seus utilizadores. Esta Política de Privacidade explica como recolhemos, utilizamos, armazenamos e protegemos as suas informações pessoais quando utiliza a nossa plataforma.
                        </p>

                        <h2>2. Informações que Recolhemos</h2>
                        <h3>2.1 Informações fornecidas diretamente</h3>
                        <ul>
                            <li><strong>Dados de registo:</strong> nome, email, telefone, senha</li>
                            <li><strong>Dados de entrega:</strong> morada completa, província, código postal</li>
                            <li><strong>Dados de pagamento:</strong> método de pagamento selecionado, últimos 4 dígitos do cartão (quando aplicável)</li>
                            <li><strong>Comunicações:</strong> mensagens enviadas ao nosso suporte</li>
                        </ul>

                        <h3>2.2 Informações recolhidas automaticamente</h3>
                        <ul>
                            <li><strong>Dados de navegação:</strong> endereço IP, tipo de navegador, páginas visitadas</li>
                            <li><strong>Dados do dispositivo:</strong> tipo de dispositivo, sistema operativo</li>
                            <li><strong>Cookies:</strong> identificadores de sessão, preferências</li>
                        </ul>

                        <h2>3. Como Utilizamos as Suas Informações</h2>
                        <p>Utilizamos as informações recolhidas para:</p>
                        <ul>
                            <li>Processar e gerir os seus pedidos</li>
                            <li>Comunicar sobre o estado das suas encomendas</li>
                            <li>Fornecer suporte ao cliente</li>
                            <li>Melhorar a nossa plataforma e serviços</li>
                            <li>Enviar comunicações de marketing (com o seu consentimento)</li>
                            <li>Prevenir fraudes e garantir a segurança</li>
                            <li>Cumprir obrigações legais</li>
                        </ul>

                        <h2>4. Partilha de Informações</h2>
                        <p>
                            A {storeName} não vende as suas informações pessoais a terceiros. Podemos partilhar informações com:
                        </p>
                        <ul>
                            <li><strong>Prestadores de serviços:</strong> empresas de entrega, processadores de pagamento</li>
                            <li><strong>Parceiros tecnológicos:</strong> serviços de hosting, análise de dados</li>
                            <li><strong>Autoridades:</strong> quando exigido por lei ou ordem judicial</li>
                        </ul>

                        <h2>5. Segurança dos Dados</h2>
                        <p>
                            Implementamos medidas de segurança técnicas e organizacionais para proteger os seus dados:
                        </p>
                        <ul>
                            <li>Encriptação SSL/TLS em todas as transmissões</li>
                            <li>Armazenamento seguro com acesso restrito</li>
                            <li>Monitorização contínua de ameaças</li>
                            <li>Backups regulares e planos de recuperação</li>
                        </ul>

                        <h2>6. Retenção de Dados</h2>
                        <p>
                            Mantemos os seus dados pessoais apenas pelo tempo necessário para os fins descritos nesta política ou conforme exigido por lei. Após esse período, os dados são eliminados ou anonimizados.
                        </p>

                        <h2>7. Os Seus Direitos</h2>
                        <p>Tem o direito de:</p>
                        <ul>
                            <li><strong>Acesso:</strong> solicitar uma cópia dos seus dados pessoais</li>
                            <li><strong>Retificação:</strong> corrigir dados incorretos ou incompletos</li>
                            <li><strong>Eliminação:</strong> solicitar a eliminação dos seus dados</li>
                            <li><strong>Portabilidade:</strong> receber os seus dados em formato estruturado</li>
                            <li><strong>Oposição:</strong> opor-se ao tratamento para fins de marketing</li>
                            <li><strong>Retirar consentimento:</strong> a qualquer momento, sem afetar a legalidade do tratamento anterior</li>
                        </ul>
                        <p>
                            Para exercer estes direitos, contacte-nos através do email: privacidade@cassilosport.ao
                        </p>

                        <h2>8. Cookies</h2>
                        <p>
                            Utilizamos cookies para melhorar a sua experiência na plataforma. Os cookies permitem-nos:
                        </p>
                        <ul>
                            <li>Manter a sua sessão ativa</li>
                            <li>Lembrar as suas preferências</li>
                            <li>Analisar o uso da plataforma</li>
                            <li>Personalizar conteúdos e anúncios</li>
                        </ul>
                        <p>
                            Pode gerir as suas preferências de cookies nas definições do seu navegador.
                        </p>

                        <h2>9. Menores de Idade</h2>
                        <p>
                            A nossa plataforma não se destina a menores de 18 anos. Não recolhemos conscientemente informações de menores. Se tomarmos conhecimento de que recolhemos dados de um menor, eliminaremos essas informações.
                        </p>

                        <h2>10. Alterações à Política</h2>
                        <p>
                            Podemos atualizar esta Política de Privacidade periodicamente. Notificaremos sobre alterações significativas através de email ou aviso na plataforma. A data da última atualização está indicada no início deste documento.
                        </p>

                        <h2>11. Contacto</h2>
                        <p>
                            Para questões sobre esta Política de Privacidade ou sobre o tratamento dos seus dados:
                        </p>
                        <ul>
                            <li>Email: privacidade@cassilosport.ao</li>
                            <li>Telefone: +244 923 456 789</li>
                            <li>Morada: Rua Comandante Che Guevara, 123, Ingombota, Luanda, Angola</li>
                        </ul>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
