import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UserRole } from '../types';

const RegistrationPage = () => {
    const [activeTab, setActiveTab] = useState<UserRole>(UserRole.Client);
    const [formData, setFormData] = useState({
        name: '',
        companyName: '',
        title: '',
        email: '',
        password: '',
        confirmPassword: '',
        agreedToTerms: false,
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (formData.password !== formData.confirmPassword) {
            setError('As senhas não coincidem.');
            return;
        }

        if (!formData.agreedToTerms) {
            setError('Você deve aceitar os Termos de Uso e a Política de Privacidade.');
            return;
        }

        // Simulação de cadastro
        console.log('Novo usuário cadastrado:', {
            role: activeTab,
            ...formData
        });
        
        alert('Cadastro realizado com sucesso! Você será redirecionado para a página de login.');
        navigate('/');
    };

    const renderTab = (role: UserRole, label: string) => (
        <button
            type="button"
            onClick={() => { setActiveTab(role); setError(''); }}
            className={`w-full px-4 py-2 font-semibold border-b-2 transition-colors duration-300 ${activeTab === role ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-indigo-500'}`}
        >
            {label}
        </button>
    );

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
            <div className="w-full max-w-lg bg-white rounded-xl shadow-2xl p-8 space-y-6">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-800">Crie sua Conta na MatchPro</h1>
                    <p className="text-gray-500">Comece a transformar seus projetos em realidade.</p>
                </div>
                <div className="border-b border-gray-200">
                    <nav className="-mb-px flex justify-center space-x-2">
                        {renderTab(UserRole.Client, 'Sou Cliente')}
                        {renderTab(UserRole.Consultant, 'Sou Consultor')}
                    </nav>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Campos Comuns */}
                    <div>
                        <label className="text-sm font-medium text-gray-700">Nome Completo</label>
                        <input name="name" type="text" required onChange={handleInputChange} className="mt-1 block w-full input" />
                    </div>
                    
                    {/* Campos Específicos */}
                    {activeTab === UserRole.Client && (
                        <div>
                            <label className="text-sm font-medium text-gray-700">Nome da Empresa</label>
                            <input name="companyName" type="text" required onChange={handleInputChange} className="mt-1 block w-full input" />
                        </div>
                    )}
                    {activeTab === UserRole.Consultant && (
                        <div>
                            <label className="text-sm font-medium text-gray-700">Seu Título Profissional</label>
                            <input name="title" type="text" required onChange={handleInputChange} placeholder="ex: Designer de Produto Sênior" className="mt-1 block w-full input" />
                        </div>
                    )}
                    
                    <div>
                        <label className="text-sm font-medium text-gray-700">E-mail</label>
                        <input name="email" type="email" required onChange={handleInputChange} className="mt-1 block w-full input" />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className="text-sm font-medium text-gray-700">Senha</label>
                            <input name="password" type="password" required onChange={handleInputChange} className="mt-1 block w-full input" />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-700">Confirmar Senha</label>
                            <input name="confirmPassword" type="password" required onChange={handleInputChange} className="mt-1 block w-full input" />
                        </div>
                    </div>

                    <div className="flex items-start">
                        <input id="agreedToTerms" name="agreedToTerms" type="checkbox" onChange={handleInputChange} className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded mt-1" />
                        <label htmlFor="agreedToTerms" className="ml-2 block text-sm text-gray-900">
                            Eu li e concordo com os <Link to="/terms-of-use" target="_blank" className="font-medium text-indigo-600 hover:text-indigo-500">Termos de Uso</Link> e a <Link to="/privacy-policy" target="_blank" className="font-medium text-indigo-600 hover:text-indigo-500">Política de Privacidade</Link>.
                        </label>
                    </div>

                    {error && <p className="text-sm text-red-600">{error}</p>}
                    
                    <div>
                        <button type="submit" className="w-full btn-primary">
                            Cadastrar
                        </button>
                    </div>
                    <p className="text-center text-sm text-gray-600">
                        Já tem uma conta? <Link to="/" className="font-medium text-indigo-600 hover:text-indigo-500">Faça login</Link>
                    </p>
                </form>
            </div>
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

export default RegistrationPage;
