import React, { useState, createContext, useContext, useMemo } from 'react';
import { HashRouter, Routes, Route, Link, Navigate, Outlet, useLocation } from 'react-router-dom';
import { User, UserRole } from './types';
import { USERS } from './constants';

// Components
import Footer from './components/Footer';

// Pages
import LoginPage from './pages/LoginPage';
import RegistrationPage from './pages/RegistrationPage';
import ClientDashboard from './pages/ClientDashboard';
import ConsultantDashboard from './pages/ConsultantDashboard';
import AdminDashboard from './pages/AdminDashboard';
import ConsultantCatalog from './pages/ConsultantCatalog';
import NewDemandPage from './pages/NewDemandPage';
import ProjectDetailsPage from './pages/ProjectDetailsPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import TermsOfUsePage from './pages/TermsOfUsePage';
import DataRequestPage from './pages/DataRequestPage';


// --- AUTH CONTEXT ---
interface AuthContextType {
    user: User | null;
    login: (email: string) => boolean;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType>(null!);

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
    const [user, setUser] = useState<User | null>(null);

    const login = (email: string) => {
        const foundUser = USERS.find(u => u.email === email);
        if (foundUser) {
            setUser(foundUser);
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
    };

    const value = useMemo(() => ({
        user,
        login,
        logout,
    }), [user]);

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    return useContext(AuthContext);
};


// --- LAYOUT & ROUTING ---
const ProtectedRoute = ({ allowedRoles }: { allowedRoles: UserRole[] }) => {
    const { user } = useAuth();
    const location = useLocation();

    if (!user) {
        return <Navigate to="/" state={{ from: location }} replace />;
    }

    return allowedRoles.includes(user.role) ? <Outlet /> : <Navigate to="/unauthorized" replace />;
};

const Header = () => {
    const { user, logout } = useAuth();
    if (!user) return null;

    const navLinks = {
        [UserRole.Client]: [
            { path: '/client/dashboard', label: 'Painel' },
            { path: '/consultants', label: 'Encontrar Consultores' },
            { path: '/client/new-demand', label: 'Nova Demanda' },
        ],
        [UserRole.Consultant]: [
            { path: '/consultant/dashboard', label: 'Painel' },
        ],
        [UserRole.Admin]: [
            { path: '/admin/dashboard', label: 'Painel do Admin' },
        ]
    };

    return (
        <header className="bg-white shadow-md">
            <nav className="container mx-auto px-6 py-3 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold text-indigo-600">MatchPro</Link>
                <div className="flex items-center space-x-6">
                    {navLinks[user.role].map(link => (
                        <Link key={link.path} to={link.path} className="text-gray-600 hover:text-indigo-600">{link.label}</Link>
                    ))}
                </div>
                <div className="flex items-center">
                    <span className="text-gray-700 mr-4">Bem-vindo(a), {user.name}</span>
                    <img src={user.avatar} alt="avatar" className="w-10 h-10 rounded-full mr-4" />
                    <button onClick={logout} className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition">Sair</button>
                </div>
            </nav>
        </header>
    );
};

const App = () => {
    return (
        <AuthProvider>
            <HashRouter>
                <MainApp />
            </HashRouter>
        </AuthProvider>
    );
}

const MainApp = () => {
    const { user } = useAuth();
    
    const getHomeRoute = () => {
        if (!user) return "/";
        switch (user.role) {
            case UserRole.Client: return "/client/dashboard";
            case UserRole.Consultant: return "/consultant/dashboard";
            case UserRole.Admin: return "/admin/dashboard";
            default: return "/";
        }
    };

    return (
        <div className="min-h-screen flex flex-col">
            {user && <Header />}
            <main className="flex-grow container mx-auto p-6">
                <Routes>
                    <Route path="/" element={!user ? <LoginPage /> : <Navigate to={getHomeRoute()} />} />
                    <Route path="/register" element={<RegistrationPage />} />
                    
                    {/* Client Routes */}
                    <Route element={<ProtectedRoute allowedRoles={[UserRole.Client]} />}>
                        <Route path="/client/dashboard" element={<ClientDashboard />} />
                        <Route path="/client/new-demand" element={<NewDemandPage />} />
                        <Route path="/consultants" element={<ConsultantCatalog />} />
                         <Route path="/project/:id" element={<ProjectDetailsPage />} />
                    </Route>

                    {/* Consultant Routes */}
                    <Route element={<ProtectedRoute allowedRoles={[UserRole.Consultant]} />}>
                        <Route path="/consultant/dashboard" element={<ConsultantDashboard />} />
                         <Route path="/project/:id" element={<ProjectDetailsPage />} />
                    </Route>

                    {/* Admin Routes */}
                    <Route element={<ProtectedRoute allowedRoles={[UserRole.Admin]} />}>
                        <Route path="/admin/dashboard" element={<AdminDashboard />} />
                    </Route>
                    
                    <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
                    <Route path="/terms-of-use" element={<TermsOfUsePage />} />
                    <Route path="/data-request" element={<DataRequestPage />} />
                    <Route path="/unauthorized" element={<div><h1>Acesso Não Autorizado</h1></div>} />
                </Routes>
            </main>
            <Footer />
        </div>
    );
};


export default App;