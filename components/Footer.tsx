import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => (
    <footer className="bg-white border-t mt-auto">
        <div className="container mx-auto px-6 py-4 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-500">
            <p className="mb-2 sm:mb-0">&copy; {new Date().getFullYear()} MatchPro. Todos os direitos reservados.</p>
            <div className="flex space-x-4">
                 <Link to="/terms-of-use" className="hover:text-indigo-600">Termos de Uso</Link>
                <Link to="/privacy-policy" className="hover:text-indigo-600">Política de Privacidade</Link>
                <Link to="/data-request" className="hover:text-indigo-600">Canal de Solicitações (LGPD)</Link>
            </div>
        </div>
    </footer>
);

export default Footer;
