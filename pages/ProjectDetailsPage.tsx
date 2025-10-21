import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAuth } from '../App';
import { PROJECTS, PROPOSALS, USERS, TIMESHEET_ENTRIES, MESSAGES, REVIEWS } from '../constants';
import { UserRole, ProjectStatus, ProposalStatus, TimesheetEntry, Message, Review } from '../types';
import { translateProjectStatus } from '../utils';

// --- Helper Functions & Components ---

const getPlatformFee = (amount: number): number => {
    if (amount <= 10000) return 99;
    if (amount <= 30000) return 199;
    if (amount <= 60000) return 299;
    if (amount <= 90000) return 399;
    if (amount <= 150000) return 499;
    return 799;
};

const ChatWindow = ({ projectId, participantIds }: { projectId: string, participantIds: string[] }) => {
    const { user } = useAuth();
    const [messages, setMessages] = useState<Message[]>(MESSAGES.filter(m => m.projectId === projectId));
    const [newMessage, setNewMessage] = useState('');

    const handleSendMessage = (e: React.FormEvent) => {
        e.preventDefault();
        if (!newMessage.trim()) return;

        // Block external data
        const blockedPattern = /(?:[a-z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-z0-9!#$%&'*+/=?^_`{|}~-]+)*|"(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21\x23-\x5b\x5d-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])*")@(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z0-9](?:[a-z0-9-]*[a-z0-9])?|\[(?:(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?)\.){3}(?:25[0-5]|2[0-4][0-9]|[01]?[0-9][0-9]?|[a-z0-9-]*[a-z0-9]:(?:[\x01-\x08\x0b\x0c\x0e-\x1f\x21-\x5a\x53-\x7f]|\\[\x01-\x09\x0b\x0c\x0e-\x7f])+)\])|https?:\/\//i;
        if (blockedPattern.test(newMessage)) {
            alert("O compartilhamento de links externos ou informações de contato não é permitido.");
            return;
        }

        const receiverId = participantIds.find(id => id !== user?.id) || '';
        const msg: Message = {
            id: `msg${Date.now()}`,
            projectId,
            senderId: user!.id,
            receiverId,
            content: newMessage,
            timestamp: new Date(),
        };
        setMessages([...messages, msg]);
        setNewMessage('');
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Chat Seguro</h3>
             <div className="bg-yellow-50 border border-yellow-200 text-yellow-800 text-sm p-3 rounded-md mb-4">
                Para sua segurança, mantenha toda a comunicação e pagamentos dentro da MatchPro. Não compartilhe informações de contato pessoal.
            </div>
            <div className="h-80 overflow-y-auto space-y-4 pr-2">
                {messages.map(msg => {
                    const isSender = msg.senderId === user?.id;
                    const sender = USERS.find(u => u.id === msg.senderId);
                    return (
                        <div key={msg.id} className={`flex items-end gap-2 ${isSender ? 'justify-end' : 'justify-start'}`}>
                            {!isSender && <img src={sender?.avatar} className="w-8 h-8 rounded-full" />}
                            <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-xl ${isSender ? 'bg-indigo-500 text-white rounded-br-none' : 'bg-gray-200 text-gray-800 rounded-bl-none'}`}>
                                <p className="text-sm">{msg.content}</p>
                            </div>
                        </div>
                    );
                })}
            </div>
            <form onSubmit={handleSendMessage} className="mt-4 flex gap-2">
                <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Digite sua mensagem..."
                    className="flex-grow px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
                <button type="submit" className="px-4 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700 transition">Enviar</button>
            </form>
        </div>
    );
};

const Timesheet = ({ projectId, projectStatus }: { projectId: string; projectStatus: ProjectStatus }) => {
    const { user } = useAuth();
    const [entries, setEntries] = useState<TimesheetEntry[]>(TIMESHEET_ENTRIES.filter(t => t.projectId === projectId));

    const handleApprove = (id: string) => {
        setEntries(entries.map(e => e.id === id ? { ...e, approved: true } : e));
    };

    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Planilha de Horas</h3>
            <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Data</th>
                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Horas</th>
                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Descrição</th>
                            <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                            {user?.role === UserRole.Client && <th className="px-4 py-2"></th>}
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {entries.map(entry => (
                            <tr key={entry.id}>
                                <td className="px-4 py-2 whitespace-nowrap text-sm">{new Date(entry.date).toLocaleDateString()}</td>
                                <td className="px-4 py-2 whitespace-nowrap text-sm">{entry.hours}</td>
                                <td className="px-4 py-2 text-sm max-w-sm truncate">{entry.description}</td>
                                <td className="px-4 py-2 whitespace-nowrap text-sm">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${entry.approved ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                        {entry.approved ? 'Aprovado' : 'Pendente'}
                                    </span>
                                </td>
                                {user?.role === UserRole.Client && (
                                    <td className="px-4 py-2">
                                        {!entry.approved && <button onClick={() => handleApprove(entry.id)} className="text-indigo-600 hover:text-indigo-900 text-sm">Aprovar</button>}
                                    </td>
                                )}
                            </tr>
                        ))}
                    </tbody>
                </table>
                 {user?.role === UserRole.Consultant && projectStatus === ProjectStatus.InProgress && (
                    <button className="mt-4 px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300 transition text-sm">Adicionar Novo Lançamento</button>
                 )}
            </div>
        </div>
    );
};

const ReviewSection = ({projectId}: {projectId: string}) => {
    const reviews = REVIEWS.filter(r => r.projectId === projectId);
    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4 text-gray-800">Avaliações do Projeto</h3>
            {reviews.length > 0 ? (
                <div className="space-y-4">
                    {reviews.map(review => {
                         const reviewer = USERS.find(u => u.id === review.reviewerId);
                         return (
                            <div key={review.id} className="border-b pb-4">
                                <div className="flex items-center gap-2">
                                    <img src={reviewer?.avatar} className="w-10 h-10 rounded-full" />
                                    <div>
                                        <p className="font-semibold">{reviewer?.name}</p>
                                        <div className="flex items-center">
                                            {[...Array(5)].map((_, i) => (
                                                <svg key={i} className={`w-5 h-5 ${i < review.rating ? 'text-amber-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"></path></svg>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                                <p className="text-gray-600 mt-2 text-sm italic">"{review.comment}"</p>
                            </div>
                         );
                    })}
                </div>
            ) : (
                 <p className="text-gray-500">Nenhuma avaliação ainda. As avaliações podem ser enviadas após a conclusão do projeto.</p>
            )}
        </div>
    );
}

// --- MAIN COMPONENT ---

const ProjectDetailsPage = () => {
    const { id } = useParams();
    const { user } = useAuth();
    const [project, setProject] = useState(PROJECTS.find(p => p.id === id));
    
    if (!project) return <div>Projeto não encontrado</div>;

    const proposals = PROPOSALS.filter(p => p.projectId === project.id);
    const client = USERS.find(u => u.id === project.clientId);
    const acceptedProposal = proposals.find(p => p.id === project.acceptedProposalId);
    const consultant = acceptedProposal ? USERS.find(u => u.id === acceptedProposal.consultantId) : null;
    const hasSubmittedProposal = user?.role === UserRole.Consultant && proposals.some(p => p.consultantId === user.id);

    const handleAcceptProposal = (proposalId: string) => {
        const accepted = proposals.find(p => p.id === proposalId)!;
        const fee = getPlatformFee(accepted.amount);
        
        const confirmed = window.confirm(
            `Você está prestes a aceitar esta proposta de R$ ${accepted.amount.toLocaleString()}.\n` +
            `O consultor será cobrado uma taxa de plataforma de R$ ${fee}.\n` +
            `Esta ação é irreversível. Deseja continuar?`
        );

        if (confirmed) {
            setProject({ ...project, status: ProjectStatus.InProgress, acceptedProposalId: proposalId });
            // In a real app, you'd also update the proposal statuses
            alert('Proposta aceita! O contrato está agora ativo.');
        }
    };

    const isProjectParticipant = user?.id === project.clientId || user?.id === consultant?.id;

    return (
        <div className="space-y-8">
            {/* Project Header */}
            <div className="bg-white p-6 rounded-lg shadow-md">
                <div className="flex justify-between items-center">
                    <h1 className="text-3xl font-bold text-gray-900">{project.title}</h1>
                     <span className={`px-3 py-1 text-sm font-semibold rounded-full ${
                        project.status === ProjectStatus.Open ? 'bg-green-100 text-green-800' :
                        project.status === ProjectStatus.InProgress ? 'bg-blue-100 text-blue-800' :
                        project.status === ProjectStatus.Completed ? 'bg-purple-100 text-purple-800' :
                        'bg-gray-100 text-gray-800'
                    }`}>
                        {translateProjectStatus(project.status)}
                    </span>
                </div>
                <p className="text-gray-500 mt-1">Publicado por: {client?.companyName}</p>
                <p className="mt-4 text-gray-700">{project.description}</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 space-y-8">
                    {/* Interaction Area: Proposals, Chat, Timesheet */}
                    {project.status === ProjectStatus.Open && user?.role === UserRole.Client && (
                         <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold mb-4 text-gray-800">Propostas Recebidas</h3>
                            {proposals.length > 0 ? (
                                <div className="space-y-4">
                                    {proposals.map(p => {
                                        const c = USERS.find(u => u.id === p.consultantId);
                                        return (
                                            <div key={p.id} className="border rounded-md p-4 flex justify-between items-center">
                                                <div>
                                                    <p className="font-semibold text-lg">{c?.name} - <span className="text-indigo-600">R$ {p.amount.toLocaleString()}</span></p>
                                                    <p className="text-sm text-gray-500">{p.coverLetter}</p>
                                                </div>
                                                <button onClick={() => handleAcceptProposal(p.id)} className="px-4 py-2 bg-green-500 text-white rounded-md hover:bg-green-600 transition">Aceitar</button>
                                            </div>
                                        )
                                    })}
                                </div>
                            ) : <p className="text-gray-500">Nenhuma proposta ainda.</p>}
                        </div>
                    )}

                    {project.status === ProjectStatus.Open && user?.role === UserRole.Consultant && !hasSubmittedProposal && (
                         <div className="bg-white p-6 rounded-lg shadow-md">
                            <h3 className="text-xl font-semibold mb-4 text-gray-800">Envie sua Proposta</h3>
                            <form className="space-y-4">
                                {/* Form fields */}
                                <button type="submit" className="px-6 py-2 bg-indigo-600 text-white rounded-md hover:bg-indigo-700">Enviar Proposta</button>
                            </form>
                         </div>
                    )}
                    
                    {project.status !== ProjectStatus.Open && isProjectParticipant && (
                       <>
                        <ChatWindow projectId={project.id} participantIds={[project.clientId, consultant!.id]} />
                        <Timesheet projectId={project.id} projectStatus={project.status} />
                       </>
                    )}
                    
                    { (project.status === ProjectStatus.Completed || project.status === ProjectStatus.Closed) && <ReviewSection projectId={project.id}/> }


                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                    <div className="bg-white p-6 rounded-lg shadow-md">
                         <h3 className="text-lg font-semibold mb-4 border-b pb-2">Informações do Projeto</h3>
                         <div className="space-y-2 text-sm">
                            <p><strong>Categoria:</strong> {project.category}</p>
                            <p><strong>Orçamento:</strong> <span className="font-bold text-green-600">R$ {project.budget.toLocaleString()}</span></p>
                            <p><strong>Publicado em:</strong> {new Date(project.createdAt).toLocaleDateString()}</p>
                         </div>
                    </div>
                     {consultant && (
                        <div className="bg-white p-6 rounded-lg shadow-md">
                             <h3 className="text-lg font-semibold mb-4 border-b pb-2">Consultor</h3>
                             <div className="flex items-center gap-4">
                                <img src={consultant.avatar} className="w-16 h-16 rounded-full" />
                                <div>
                                    <p className="font-bold text-lg">{consultant.name}</p>
                                    <p className="text-indigo-600">{consultant.title}</p>
                                </div>
                             </div>
                        </div>
                     )}
                     {acceptedProposal && (
                         <div className="bg-white p-6 rounded-lg shadow-md">
                             <h3 className="text-lg font-semibold mb-4 border-b pb-2">Detalhes do Contrato</h3>
                             <div className="space-y-2 text-sm">
                                <p><strong>Valor Final:</strong> <span className="font-bold text-green-600">R$ {acceptedProposal.amount.toLocaleString()}</span></p>
                                <p><strong>Prazo de Entrega:</strong> {acceptedProposal.deliveryEstimate}</p>
                                <p><strong>Taxa da Plataforma:</strong> <span className="font-semibold text-red-600">R$ {getPlatformFee(acceptedProposal.amount)}</span> (paga pelo consultor)</p>
                             </div>
                         </div>
                     )}
                </div>
            </div>

        </div>
    );
};

export default ProjectDetailsPage;