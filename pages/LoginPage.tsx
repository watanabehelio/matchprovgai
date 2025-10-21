import React, { useState } from 'react';
import { useAuth } from '../App';
import { UserRole } from '../types';
import { USERS, SPONSORS } from '../constants';
import { Link } from 'react-router-dom';

const LoginPage = () => {
    const [activeTab, setActiveTab] = useState<UserRole>(UserRole.Client);
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const auth = useAuth();

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        const userToLogin = USERS.find(u => u.email === email && u.role === activeTab);
        if (userToLogin) {
            auth.login(email);
        } else {
            setError('Credenciais inválidas para este perfil.');
        }
    };

    const getTestCredentials = (role: UserRole) => {
        return USERS.find(u => u.role === role)?.email || '';
    };

    const renderTab = (role: UserRole, label: string) => (
        <button
            onClick={() => { setActiveTab(role); setEmail(''); setError(''); }}
            className={`px-4 py-2 font-semibold border-b-2 transition-colors duration-300 ${activeTab === role ? 'border-indigo-500 text-indigo-600' : 'border-transparent text-gray-500 hover:text-indigo-500'}`}
        >
            {label}
        </button>
    );

    return (
        <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
            <div className="w-full max-w-md bg-white rounded-xl shadow-2xl p-8 space-y-6">
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-gray-800">Bem-vindo(a) à MatchPro</h1>
                    <p className="text-gray-500">Conectando empresas com consultores de ponta.</p>
                </div>
                <div className="border-b border-gray-200">
                    <nav className="-mb-px flex justify-center space-x-6">
                        {renderTab(UserRole.Client, 'Cliente')}
                        {renderTab(UserRole.Consultant, 'Consultor')}
                        {renderTab(UserRole.Admin, 'Admin')}
                    </nav>
                </div>
                <form onSubmit={handleLogin} className="space-y-6">
                    <div>
                        <label htmlFor="email" className="text-sm font-medium text-gray-700">Endereço de E-mail</label>
                        <input
                            id="email"
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            placeholder="voce@exemplo.com"
                        />
                    </div>
                    {error && <p className="text-sm text-red-600">{error}</p>}
                    <div>
                        <button type="submit" className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                            Entrar
                        </button>
                    </div>
                </form>
                 <p className="text-center text-sm text-gray-600">
                    Não tem uma conta? <Link to="/register" className="font-medium text-indigo-600 hover:text-indigo-500">Cadastre-se</Link>
                </p>
                <div className="text-center text-xs text-gray-400 p-2 bg-gray-50 rounded-md">
                    <p className="font-semibold">Credenciais de Teste:</p>
                    <p>Use o e-mail: <span className="font-mono text-indigo-500">{getTestCredentials(activeTab)}</span></p>
                </div>
            </div>

            {/* Sponsors Banner */}
            <div className="w-full max-w-4xl mx-auto mt-16">
                <h2 className="text-center text-sm font-semibold text-gray-500 tracking-wider uppercase">
                    Com a confiança de empresas inovadoras em todo o mundo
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

export default LoginPage;