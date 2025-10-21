import React from 'react';
import { Link } from 'react-router-dom';

const PrivacyPolicyPage = () => {
    return (
        <div className="max-w-4xl mx-auto bg-white p-8 rounded-lg shadow-md">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Política de Privacidade</h1>
            <p className="text-sm text-gray-500 mb-6">Última atualização: {new Date().toLocaleDateString('pt-BR')}</p>

            <div className="space-y-6 text-gray-700">
                <p>
                    A sua privacidade é importante para nós. É política da MatchPro respeitar a sua privacidade em relação a qualquer informação sua que possamos coletar na nossa plataforma.
                </p>

                <section>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-2">1. Coleta de Dados</h2>
                    <p>
                        Solicitamos informações pessoais apenas quando realmente precisamos delas para lhe fornecer um serviço. Fazemo-lo por meios justos e legais, com o seu conhecimento e consentimento. Também informamos por que estamos coletando e como será usado.
                        <br /><br />
                        Coletamos dados como nome, e-mail, informações de perfil profissional (para consultores), e detalhes de projetos (para clientes) para permitir o funcionamento da plataforma.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-2">2. Uso de Dados</h2>
                    <p>
                        Utilizamos os dados coletados para operar, manter e melhorar nossos serviços, para processar transações, para nos comunicarmos com você, e para garantir a segurança da plataforma. Não compartilhamos informações de identificação pessoal publicamente ou com terceiros, exceto quando exigido por lei.
                    </p>
                </section>

                <section>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-2">3. Seus Direitos (LGPD)</h2>
                    <p>
                        De acordo com a Lei Geral de Proteção de Dados (Lei nº 13.709/18), você tem o direito de:
                    </p>
                    <ul className="list-disc list-inside pl-4 space-y-1 mt-2">
                        <li>Confirmar a existência de tratamento de seus dados.</li>
                        <li>Acessar seus dados.</li>
                        <li>Corrigir dados incompletos, inexatos ou desatualizados.</li>
                        <li>Anonimização, bloqueio ou eliminação de dados desnecessários ou excessivos.</li>
                        <li>Portabilidade dos dados a outro fornecedor de serviço ou produto.</li>
                        <li>Eliminação dos dados pessoais tratados com o consentimento do titular.</li>
                        <li>Informação sobre o compartilhamento de seus dados.</li>
                    </ul>
                     <p className="mt-2">
                        Para exercer seus direitos, por favor, utilize nosso <Link to="/data-request" className="text-indigo-600 hover:underline">Canal de Atendimento de Solicitações de Titular</Link>.
                    </p>
                </section>
                
                <section>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-2">4. Segurança</h2>
                    <p>
                        Empregamos medidas de segurança técnicas e administrativas aptas a proteger os dados pessoais de acessos não autorizados e de situações acidentais ou ilícitas de destruição, perda, alteração, comunicação ou difusão.
                    </p>
                </section>
                
                <section>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-2">5. Cookies</h2>
                    <p>
                        Nosso site pode usar cookies para melhorar a experiência do usuário. Cookies são pequenos arquivos de dados que são colocados no seu computador ou dispositivo móvel quando você visita um site. Você pode configurar seu navegador para recusar cookies, mas isso pode limitar o uso de algumas funcionalidades da plataforma.
                    </p>
                </section>
                
                <section>
                    <h2 className="text-2xl font-semibold text-gray-800 mb-2">6. Contato</h2>
                    <p>
                        Se você tiver alguma dúvida sobre como lidamos com dados do usuário e informações pessoais, entre em contato conosco através do e-mail: <a href="mailto:privacidade@matchpro.com" className="text-indigo-600 hover:underline">privacidade@matchpro.com</a>.
                    </p>
                </section>
            </div>
        </div>
    );
};

export default PrivacyPolicyPage;
