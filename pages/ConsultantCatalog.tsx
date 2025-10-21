import React, { useState, useMemo } from 'react';
import { USERS, SPONSORS } from '../constants';
import { User, UserRole } from '../types';

const ConsultantCard: React.FC<{ consultant: User }> = ({ consultant }) => (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden transform hover:-translate-y-2 transition-transform duration-300">
        <div className="p-6">
            <div className="flex items-center">
                <img className="h-16 w-16 rounded-full object-cover" src={consultant.avatar} alt={consultant.name} />
                <div className="ml-4">
                    <h3 className="text-xl font-bold text-gray-900">{consultant.name}</h3>
                    <p className="text-indigo-600 font-semibold">{consultant.title}</p>
                </div>
            </div>
            <p className="text-gray-600 mt-4 text-sm line-clamp-3 h-16">{consultant.bio}</p>
            <div className="mt-4 flex flex-wrap gap-2">
                {consultant.skills?.slice(0, 4).map(skill => (
                    <span key={skill} className="px-2 py-1 bg-gray-200 text-gray-800 text-xs font-medium rounded-full">{skill}</span>
                ))}
            </div>
            <div className="mt-6 border-t pt-4 flex justify-between items-center">
                <div>
                    <span className="text-sm text-gray-500">Avaliação Média</span>
                    <p className="text-amber-500 font-bold text-lg">★ {consultant.avgRating?.toFixed(1)}</p>
                </div>
                <div>
                    <span className="text-sm text-gray-500">Valor</span>
                    <p className="text-green-600 font-bold text-lg">R$ {consultant.hourlyRate}/hr</p>
                </div>
                <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition">
                    Ver Perfil
                </button>
            </div>
        </div>
    </div>
);


const ConsultantCatalog = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [city, setCity] = useState('');
    const [maxRate, setMaxRate] = useState(500);

    const consultants = USERS.filter(u => u.role === UserRole.Consultant);

    const filteredConsultants = useMemo(() => {
        return consultants.filter(c => {
            const matchesSearch = searchTerm === '' ||
                c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                c.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
                c.skills?.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));
            
            const matchesCity = city === '' || c.city?.toLowerCase() === city.toLowerCase();
            
            const matchesRate = !c.hourlyRate || c.hourlyRate <= maxRate;

            return matchesSearch && matchesCity && matchesRate;
        });
    }, [consultants, searchTerm, city, maxRate]);

    const uniqueCities = [...new Set(consultants.map(c => c.city).filter(Boolean))];

    return (
        <div className="space-y-8">
            <div className="text-center">
                <h1 className="text-4xl font-extrabold text-gray-900">Encontre seu Especialista</h1>
                <p className="mt-2 text-lg text-gray-600">Navegue em nossa lista de consultores de alto nível.</p>
            </div>
            
            <div className="bg-white p-4 rounded-lg shadow-md sticky top-0 z-10">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                    <div className="md:col-span-2">
                        <label className="block text-sm font-medium text-gray-700">Busque por nome, habilidade ou cargo</label>
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            placeholder="ex: Designer UX, Node.js, Alice Johnson"
                            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Cidade</label>
                        <select
                            value={city}
                            onChange={e => setCity(e.target.value)}
                             className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 bg-white"
                        >
                            <option value="">Todas as Cidades</option>
                            {uniqueCities.map(c => <option key={c} value={c}>{c}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Valor Máx. (R$/hr): {maxRate}</label>
                        <input
                            type="range"
                            min="50"
                            max="500"
                            step="10"
                            value={maxRate}
                            onChange={e => setMaxRate(Number(e.target.value))}
                            className="mt-1 w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                        />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredConsultants.map(consultant => (
                    <ConsultantCard key={consultant.id} consultant={consultant} />
                ))}
            </div>

            {filteredConsultants.length === 0 && (
                <div className="text-center py-16 bg-white rounded-lg shadow-md col-span-full">
                    <p className="text-gray-500 text-lg">Nenhum consultor corresponde aos seus critérios.</p>
                </div>
            )}

            {/* Sponsors Banner */}
            <div className="pt-8">
                <h2 className="text-center text-sm font-semibold text-gray-500 tracking-wider uppercase">
                    Em Destaque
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

export default ConsultantCatalog;