import React from 'react';
import { useAuth } from '../App';
import { PROPOSALS, PROJECTS, PLATFORM_PAYMENTS, USERS, SPONSORS } from '../constants';
import { ProposalStatus, ProjectStatus } from '../types';
import { Link } from 'react-router-dom';

const ConsultantDashboard = () => {
    const { user } = useAuth();
    const consultantProposals = PROPOSALS.filter(p => p.consultantId === user?.id);
    const acceptedProposals = consultantProposals.filter(p => p.status === ProposalStatus.Accepted);
    const activeContracts = PROJECTS.filter(p => acceptedProposals.some(ap => ap.id === p.acceptedProposalId) && p.status === ProjectStatus.InProgress);

    const pendingProposalsCount = consultantProposals.filter(p => p.status === ProposalStatus.Pending).length;
    const totalEarnings = acceptedProposals.reduce((sum, p) => sum + p.amount, 0);

    const unpaidFees = PLATFORM_PAYMENTS.filter(p => p.consultantId === user?.id && !p.paid);

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-gray-900">Painel do Consultor</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <h2 className="text-lg font-semibold text-gray-500">Avaliação Média</h2>
                    <p className="text-4xl font-bold text-amber-500 mt-2">{user?.avgRating?.toFixed(1) || 'N/A'}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <h2 className="text-lg font-semibold text-gray-500">Propostas Pendentes</h2>
                    <p className="text-4xl font-bold text-blue-600 mt-2">{pendingProposalsCount}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <h2 className="text-lg font-semibold text-gray-500">Contratos Ativos</h2>
                    <p className="text-4xl font-bold text-green-600 mt-2">{activeContracts.length}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <h2 className="text-lg font-semibold text-gray-500">Valor Total Fechado</h2>
                    <p className="text-4xl font-bold text-indigo-600 mt-2">R$ {totalEarnings.toLocaleString()}</p>
                </div>
            </div>

            {unpaidFees.length > 0 && (
                <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 rounded-r-lg">
                    <div className="flex">
                        <div className="py-1">
                            <svg className="h-6 w-6 text-yellow-500 mr-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.21 3.03-1.742 3.03H4.42c-1.532 0-2.492-1.696-1.742-3.03l5.58-9.92zM10 13a1 1 0 110-2 1 1 0 010 2zm-1-8a1 1 0 011-1h.008a1 1 0 011 1v3a1 1 0 01-1 1h-.008a1 1 0 01-1-1V5z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <div>
                            <p className="font-bold">Ação Necessária</p>
                            <p className="text-sm">Você possui {unpaidFees.length} taxa(s) da plataforma pendente(s). Por favor, realize o pagamento para iniciar seus projetos.</p>
                        </div>
                    </div>
                </div>
            )}

            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Meus Contratos Ativos</h2>
                <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <table className="min-w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Título do Projeto</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Cliente</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valor do Contrato</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ações</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {activeContracts.map(project => {
                                const proposal = acceptedProposals.find(p => p.id === project.acceptedProposalId);
                                const client = USERS.find(u => u.id === project.clientId);
                                return (
                                    <tr key={project.id}>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{project.title}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{client?.companyName}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">R$ {proposal?.amount.toLocaleString()}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                            <Link to={`/project/${project.id}`} className="text-indigo-600 hover:text-indigo-900">Gerenciar</Link>
                                        </td>
                                    </tr>
                                );
                            })}
                            {activeContracts.length === 0 && (
                                <tr>
                                    <td colSpan={4} className="text-center py-8 text-gray-500">Nenhum contrato ativo.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Sponsors Banner */}
            <div className="pt-8">
                <h2 className="text-center text-sm font-semibold text-gray-500 tracking-wider uppercase">
                    Capacitando os melhores talentos
                </h2>
                <div className="mt-6 flow-root">
                    <div className="-mt-4 -ml-8 flex flex-wrap justify-center lg:-ml-4">
                        {SPONSORS.map((sponsor) => (
                            <a
                                key={sponsor.id}
                                href={sponsor.websiteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="mt-4 ml-8 flex flex-shrink-0 flex-grow items-center justify-center lg:ml-4 lg:flex-grow-0"
                                title={sponsor.name}
                            >
                                <img
                                    className="h-10 transition-all duration-300 filter grayscale hover:grayscale-0 opacity-70 hover:opacity-100"
                                    src={sponsor.logoUrl}
                                    alt={sponsor.name}
                                />
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConsultantDashboard;