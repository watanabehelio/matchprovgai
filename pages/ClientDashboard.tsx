import React from 'react';
import { useAuth } from '../App';
import { PROJECTS, PROPOSALS, SPONSORS } from '../constants';
import { Project, ProjectStatus } from '../types';
import { Link } from 'react-router-dom';
import { translateProjectStatus } from '../utils';

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
    const newProposalsCount = PROPOSALS.filter(p => p.projectId === project.id && p.status === 'PENDING').length;
    
    return (
        <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
            <div className="flex justify-between items-start">
                <h3 className="text-xl font-semibold text-gray-800">{project.title}</h3>
                <span className={`px-3 py-1 text-xs font-semibold rounded-full ${
                    project.status === ProjectStatus.Open ? 'bg-green-100 text-green-800' :
                    project.status === ProjectStatus.InProgress ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                }`}>
                    {translateProjectStatus(project.status)}
                </span>
            </div>
            <p className="text-gray-500 mt-2 text-sm">{project.category}</p>
            <p className="text-gray-700 mt-4 line-clamp-2">{project.description}</p>
            <div className="mt-6 flex justify-between items-center">
                <div className="text-lg font-bold text-indigo-600">R$ {project.budget.toLocaleString()}</div>
                <div className="flex items-center space-x-4">
                    {newProposalsCount > 0 && project.status === ProjectStatus.Open && (
                        <div className="relative">
                            <span className="absolute -top-2 -right-2 flex h-5 w-5">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-5 w-5 bg-red-500 text-white text-xs items-center justify-center">{newProposalsCount}</span>
                            </span>
                            <span className="text-sm text-red-600 font-semibold">Novas Propostas</span>
                        </div>
                    )}
                    <Link to={`/project/${project.id}`} className="px-4 py-2 bg-indigo-500 text-white rounded-md hover:bg-indigo-600 transition text-sm">
                        Ver Detalhes
                    </Link>
                </div>
            </div>
        </div>
    );
};

const ClientDashboard = () => {
    const { user } = useAuth();
    const clientProjects = PROJECTS.filter(p => p.clientId === user?.id);

    const openProjects = clientProjects.filter(p => p.status === ProjectStatus.Open).length;
    const inProgressProjects = clientProjects.filter(p => p.status === ProjectStatus.InProgress).length;

    return (
        <div className="space-y-8">
            <h1 className="text-3xl font-bold text-gray-900">Painel do Cliente</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <h2 className="text-lg font-semibold text-gray-500">Total de Demandas</h2>
                    <p className="text-4xl font-bold text-indigo-600 mt-2">{clientProjects.length}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <h2 className="text-lg font-semibold text-gray-500">Abertas para Propostas</h2>
                    <p className="text-4xl font-bold text-green-600 mt-2">{openProjects}</p>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                    <h2 className="text-lg font-semibold text-gray-500">Em Andamento</h2>
                    <p className="text-4xl font-bold text-blue-600 mt-2">{inProgressProjects}</p>
                </div>
            </div>

            <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Minhas Demandas</h2>
                <div className="space-y-6">
                    {clientProjects.length > 0 ? (
                        clientProjects.map(project => <ProjectCard key={project.id} project={project} />)
                    ) : (
                        <div className="text-center py-12 bg-white rounded-lg shadow-md">
                            <p className="text-gray-500">Você ainda não publicou nenhuma demanda.</p>
                            <Link to="/client/new-demand" className="mt-4 inline-block px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition">
                                Publique sua Primeira Demanda
                            </Link>
                        </div>
                    )}
                </div>
            </div>

            {/* Sponsors Banner */}
            <div className="pt-8">
                <h2 className="text-center text-sm font-semibold text-gray-500 tracking-wider uppercase">
                    Parceiros de Confiança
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

export default ClientDashboard;