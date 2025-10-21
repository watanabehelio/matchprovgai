import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const DataRequestPage = () => {
    const [formData, setFormData] = useState({
        fullName: '',
        email: '',
        requestType: '',
        details: ''
    });
    const [submitted, setSubmitted] = useState(false);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log('Solicitação de dados enviada:', formData);
        setSubmitted(true);
    };

    if (submitted) {
        return (
            <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md text-center">
                <h1 className="text-2xl font-bold text-gray-900 mb-4">Solicitação Recebida</h1>
                <p className="text-gray-700">Obrigado. Recebemos sua solicitação e entraremos em contato pelo e-mail <strong>{formData.email}</strong> em até 15 dias, conforme estipulado pela LGPD.</p>
                <Link to="/" className="mt-6 inline-block px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition">
                    Voltar para a Página Inicial
                </Link>
            </div>
        )
    }

    return (
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Canal de Atendimento de Solicitações de Titular (LGPD)</h1>
            <p className="text-gray-600 mb-6">Use este formulário para exercer seus direitos como titular de dados, conforme garantido pela Lei Geral de Proteção de Dados (LGPD).</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                    <label htmlFor="fullName" className="block text-sm font-medium text-gray-700">Nome Completo</label>
                    <input type="text" name="fullName" id="fullName" required onChange={handleInputChange} className="mt-1 block w-full input" />
                </div>
                <div>
                    <label htmlFor="email" className="block text-sm font-medium text-gray-700">E-mail de Cadastro na Plataforma</label>
                    <input type="email" name="email" id="email" required onChange={handleInputChange} className="mt-1 block w-full input" />
                </div>
                <div>
                    <label htmlFor="requestType" className="block text-sm font-medium text-gray-700">Tipo de Solicitação</label>
                    <select name="requestType" id="requestType" required onChange={handleInputChange} className="mt-1 block w-full input bg-white">
                        <option value="" disabled>Selecione uma opção...</option>
                        <option value="access">Acessar meus dados</option>
                        <option value="correct">Corrigir meus dados</option>
                        <option value="delete">Excluir meus dados</option>
                        <option value="other">Outra solicitação</option>
                    </select>
                </div>
                <div>
                    <label htmlFor="details" className="block text-sm font-medium text-gray-700">Detalhes da Solicitação</label>
                    <textarea name="details" id="details" rows={4} required onChange={handleInputChange} className="mt-1 block w-full input" placeholder="Por favor, forneça detalhes específicos sobre sua solicitação para que possamos atendê-la da melhor forma."></textarea>
                </div>
                <div className="flex justify-end">
                    <button type="submit" className="btn-primary">
                        Enviar Solicitação
                    </button>
                </div>
            </form>
             <style>{`
                .input {
                    px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500;
                }
                .btn-primary {
                    flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500;
                }
            `}</style>
        </div>
    );
};

export default DataRequestPage;
