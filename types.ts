
export enum UserRole {
    Client = 'CLIENT',
    Consultant = 'CONSULTANT',
    Admin = 'ADMIN',
}

export enum ProjectStatus {
    Open = 'OPEN',
    InProgress = 'IN_PROGRESS',
    Delivered = 'DELIVERED',
    Completed = 'COMPLETED',
    Closed = 'CLOSED',
}

export enum ProposalStatus {
    Pending = 'PENDING',
    Accepted = 'ACCEPTED',
    Rejected = 'REJECTED',
}

export interface User {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    avatar: string;
    // Consultant specific
    title?: string;
    city?: string;
    hourlyRate?: number;
    skills?: string[];
    bio?: string;
    avgRating?: number;
    // Client specific
    companyName?: string;
}

export interface Project {
    id: string;
    clientId: string;
    title: string;
    description: string;
    category: string;
    budget: number;
    status: ProjectStatus;
    createdAt: Date;
    acceptedProposalId?: string;
}

export interface Proposal {
    id: string;
    projectId: string;
    consultantId: string;
    amount: number;
    deliveryEstimate: string; // e.g., "4 weeks"
    coverLetter: string;
    status: ProposalStatus;
    createdAt: Date;
}

export interface Message {
    id: string;
    projectId: string;
    senderId: string;
    receiverId: string;
    content: string;
    timestamp: Date;
}

export interface TimesheetEntry {
    id: string;
    projectId: string;
    consultantId: string;
    date: Date;
    hours: number;
    description: string;
    approved: boolean;
}

export interface Review {
    id: string;
    projectId: string;
    reviewerId: string;
    revieweeId: string;
    rating: number; // 1-5
    comment: string;
    createdAt: Date;
}

export interface PlatformPayment {
    id: string;
    proposalId: string;
    consultantId: string;
    amount: number;
    paid: boolean;
    createdAt: Date;
}

export interface Sponsor {
    id: string;
    name: string;
    logoUrl: string;
    websiteUrl: string;
}
