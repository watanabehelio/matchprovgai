import React from 'react';

const TermsOfUsePage = () => {
    return (
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-md">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Termos de Uso</h1>
            <p className="text-sm text-gray-500 mb-6">Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>

            <div className="space-y-6 text-gray-700">
                <p>
                    Bem-vindo à MatchPro. Ao utilizar nossa plataforma, você concorda com estes Termos de Uso. Por favor, leia-os com atenção. Estes termos governam o seu acesso e uso da plataforma e constituem um acordo legal vinculativo entre você e a MatchPro.
                </p>

                <section>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-2">1. Diretrizes Gerais</h2>
                    <ul className="list-disc list-inside pl-4 space-y-1">
                        <li><strong>Conduta Profissional:</strong> Todos os usuários devem manter um alto nível de profissionalismo e respeito em todas as interações.</li>
                        <li><strong>Comunicação na Plataforma:</strong> Para garantir a segurança e o registro adequado, toda a comunicação relacionada a projetos deve ser mantida dentro do sistema de chat seguro da MatchPro.</li>
                        <li><strong>Pagamentos:</strong> Todos os pagamentos de projetos devem ser processados através da plataforma para garantir a proteção de ambas as partes. A negociação de pagamentos fora da plataforma é uma violação destes termos.</li>
                        <li><strong>Veracidade das Informações:</strong> Os usuários são responsáveis pela veracidade e precisão das informações fornecidas em seus perfis, projetos e propostas.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-2">2. Diretrizes para Clientes</h2>
                     <ul className="list-disc list-inside pl-4 space-y-1">
                        <li><strong>Descrições de Projetos:</strong> Os clientes devem fornecer descrições claras, detalhadas e precisas dos projetos, incluindo escopo, entregáveis e expectativas.</li>
                        <li><strong>Feedback e Aprovações:</strong> Forneça feedback de forma construtiva e oportuna. Aprove as planilhas de horas e os entregáveis dentro de um prazo razoável para não atrasar o andamento do projeto.</li>
                        <li><strong>Propriedade Intelectual:</strong> Salvo acordo em contrário, o cliente detém os direitos de propriedade intelectual do trabalho final entregue após o pagamento integral.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-2">3. Diretrizes para Consultores</h2>
                    <ul className="list-disc list-inside pl-4 space-y-1">
                        <li><strong>Propostas Claras:</strong> As propostas devem ser detalhadas, indicando claramente o escopo do trabalho, o cronograma de entrega e o valor total.</li>
                        <li><strong>Qualidade do Trabalho:</strong> Os consultores devem entregar um trabalho de alta qualidade, cumprindo os prazos e requisitos acordados com o cliente.</li>
                        <li><strong>Confidencialidade:</strong> Mantenha a confidencialidade de todas as informações do projeto do cliente e não compartilhe dados sensíveis.</li>
                        <li><strong>Taxas da Plataforma:</strong> O consultor concorda em pagar a taxa da plataforma sobre o valor de cada projeto bem-sucedido, conforme detalhado no momento da aceitação da proposta.</li>
                    </ul>
                </section>

                <section>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-2">4. Resolução de Disputas</h2>
                    <p>
                        A MatchPro fornecerá um mecanismo para mediar disputas entre clientes e consultores. Encorajamos ambas as partes a tentar resolver os problemas de forma amigável primeiro.
                    </p>
                </section>
                
                <section>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-2">5. Alterações nos Termos</h2>
                    <p>
                        Podemos revisar e atualizar estes Termos de Uso de tempos em tempos. Todas as alterações são efetivas imediatamente quando as publicamos. Seu uso continuado da plataforma após a publicação dos termos revisados significa que você aceita e concorda com as alterações.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default TermsOfUsePage;
