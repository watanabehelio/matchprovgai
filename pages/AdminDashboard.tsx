import React from 'react';
import { USERS, PROJECTS, PLATFORM_PAYMENTS, PROPOSALS } from '../constants';
import { UserRole } from '../types';

const AdminDashboard = () => {
    const totalClients = USERS.filter(u => u.role === UserRole.Client).length;
    const totalConsultants = USERS.filter(u => u.role === UserRole.Consultant).length;
    const totalProjects = PROJECTS.length;
    const totalRevenue = PLATFORM_PAYMENTS.filter(p => p.paid).reduce((sum, p) => sum + p.amount, 0);

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-gray-900">Painel do Admin</h1>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <h2 className="text-lg font-semibold text-gray-500">Total de Clientes</h2>
                    <p className="text-4xl font-bold text-blue-600 mt-2">{totalClients}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <h2 className="text-lg font-semibold text-gray-500">Total de Consultores</h2>
                    <p className="text-4xl font-bold text-green-600 mt-2">{totalConsultants}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <h2 className="text-lg font-semibold text-gray-500">Total de Projetos</h2>
                    <p className="text-4xl font-bold text-purple-600 mt-2">{totalProjects}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <h2 className="text-lg font-semibold text-gray-500">Receita da Plataforma</h2>
                    <p className="text-4xl font-bold text-indigo-600 mt-2">R$ {totalRevenue.toLocaleString()}</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Pagamentos Recentes na Plataforma</h2>
                 <div className="overflow-x-auto">
                    <table className="min-w-full">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">ID do Pagamento</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Consultor</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valor do Projeto</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Valor da Taxa</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {PLATFORM_PAYMENTS.map(payment => {
                                const consultant = USERS.find(u => u.id === payment.consultantId);
                                const proposal = PROPOSALS.find(p => p.id === payment.proposalId);
                                return (
                                <tr key={payment.id}>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{payment.id}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">{consultant?.name}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">R$ {proposal?.amount.toLocaleString()}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-indigo-600">R$ {payment.amount.toLocaleString()}</td>
                                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                                        <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${payment.paid ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                            {payment.paid ? 'Pago' : 'Não Pago'}
                                        </span>
                                    </td>
                                </tr>
                                )
                            })}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;