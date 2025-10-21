
import { User, UserRole, Project, ProjectStatus, Proposal, ProposalStatus, TimesheetEntry, Review, PlatformPayment, Sponsor } from './types';

export const USERS: User[] = [
    { id: 'admin1', name: 'Admin User', email: 'admin@matchpro.com', role: UserRole.Admin, avatar: 'https://picsum.photos/seed/admin/100/100' },
    { id: 'client1', name: 'John Doe', email: 'john@innovate.com', role: UserRole.Client, companyName: 'Innovate Corp', avatar: 'https://picsum.photos/seed/client1/100/100' },
    { id: 'client2', name: 'Jane Smith', email: 'jane@techsolutions.com', role: UserRole.Client, companyName: 'Tech Solutions', avatar: 'https://picsum.photos/seed/client2/100/100' },
    { id: 'consultant1', name: 'Alice Johnson', email: 'alice@ajconsulting.com', role: UserRole.Consultant, title: 'Senior UX Designer', city: 'San Francisco', hourlyRate: 150, skills: ['UX', 'UI', 'Figma', 'Prototyping'], bio: '10+ years of experience in creating user-centered designs for SaaS products.', avgRating: 4.9, avatar: 'https://picsum.photos/seed/consultant1/100/100' },
    { id: 'consultant2', name: 'Bob Williams', email: 'bob@bwdev.io', role: UserRole.Consultant, title: 'Lead Backend Engineer', city: 'New York', hourlyRate: 180, skills: ['Node.js', 'Go', 'Kubernetes', 'AWS'], bio: 'Specializing in scalable microservices architecture and cloud infrastructure.', avgRating: 4.8, avatar: 'https://picsum.photos/seed/consultant2/100/100' },
    { id: 'consultant3', name: 'Charlie Brown', email: 'charlie@marketingpro.co', role: UserRole.Consultant, title: 'Digital Marketing Strategist', city: 'Chicago', hourlyRate: 120, skills: ['SEO', 'PPC', 'Content Marketing', 'Social Media'], bio: 'Expert in driving growth through data-driven marketing campaigns.', avgRating: 5.0, avatar: 'https://picsum.photos/seed/consultant3/100/100' },
];

export const PROJECTS: Project[] = [
    { id: 'proj1', clientId: 'client1', title: 'Redesign E-commerce Checkout Flow', description: 'We need to overhaul our current checkout process to improve conversion rates. Looking for an expert in UX/UI design with e-commerce experience.', category: 'UX/UI Design', budget: 15000, status: ProjectStatus.Open, createdAt: new Date('2023-10-01') },
    { id: 'proj2', clientId: 'client2', title: 'Develop a REST API for Mobile App', description: 'Seeking a backend developer to build a secure and scalable REST API for our new iOS and Android application. Tech stack should be Node.js or Go.', category: 'Backend Development', budget: 45000, status: ProjectStatus.InProgress, createdAt: new Date('2023-09-15'), acceptedProposalId: 'prop2' },
    { id: 'proj3', clientId: 'client1', title: 'Q4 SEO and Content Strategy', description: 'Looking for a marketing consultant to create and execute a comprehensive SEO and content strategy for the upcoming quarter to increase organic traffic.', category: 'Digital Marketing', budget: 8000, status: ProjectStatus.Completed, createdAt: new Date('2023-08-20'), acceptedProposalId: 'prop3' },
];

export const PROPOSALS: Proposal[] = [
    { id: 'prop1', projectId: 'proj1', consultantId: 'consultant1', amount: 12000, deliveryEstimate: '3 weeks', coverLetter: 'I have extensive experience with e-commerce UX and can deliver a high-converting design.', status: ProposalStatus.Pending, createdAt: new Date('2023-10-02') },
    { id: 'prop2', projectId: 'proj2', consultantId: 'consultant2', amount: 40000, deliveryEstimate: '8 weeks', coverLetter: 'My expertise in microservices is a perfect fit for this project. I can build a robust and scalable API.', status: ProposalStatus.Accepted, createdAt: new Date('2023-09-18') },
    { id: 'prop3', projectId: 'proj3', consultantId: 'consultant3', amount: 7500, deliveryEstimate: 'Ongoing (3 months)', coverLetter: 'I can boost your organic traffic by 40% in one quarter with my proven strategies.', status: ProposalStatus.Accepted, createdAt: new Date('2023-08-22') },
];

export const TIMESHEET_ENTRIES: TimesheetEntry[] = [
    { id: 'ts1', projectId: 'proj2', consultantId: 'consultant2', date: new Date('2023-10-05'), hours: 8, description: 'API architecture planning and database schema design.', approved: true },
    { id: 'ts2', projectId: 'proj2', consultantId: 'consultant2', date: new Date('2023-10-06'), hours: 6, description: 'Developed user authentication endpoints.', approved: false },
];

export const REVIEWS: Review[] = [
    { id: 'rev1', projectId: 'proj3', reviewerId: 'client1', revieweeId: 'consultant3', rating: 5, comment: 'Charlie was fantastic! Our traffic is already up. Highly recommend.', createdAt: new Date('2023-11-30') },
    { id: 'rev2', projectId: 'proj3', reviewerId: 'consultant3', revieweeId: 'client1', rating: 5, comment: 'Great client, very clear communication and prompt feedback.', createdAt: new Date('2023-11-30') },
];

export const PLATFORM_PAYMENTS: PlatformPayment[] = [
    { id: 'pay1', proposalId: 'prop2', consultantId: 'consultant2', amount: 299, paid: true, createdAt: new Date('2023-09-19') },
    { id: 'pay2', proposalId: 'prop3', consultantId: 'consultant3', amount: 99, paid: true, createdAt: new Date('2023-08-23') }
];

export const MESSAGES = [
    { id: 'msg1', projectId: 'proj2', senderId: 'client2', receiverId: 'consultant2', content: 'Hi Bob, excited to have you on board. When can we have a kickoff call?', timestamp: new Date('2023-09-18T10:00:00Z') },
    { id: 'msg2', projectId: 'proj2', senderId: 'consultant2', receiverId: 'client2', content: 'Hi Jane, thanks! I am available tomorrow at 10 AM EST. Does that work for you?', timestamp: new Date('2023-09-18T10:05:00Z') }
];

export const SPONSORS: Sponsor[] = [
    { id: 'sp1', name: 'Stripe', logoUrl: 'https://logo.clearbit.com/stripe.com', websiteUrl: 'https://stripe.com' },
    { id: 'sp2', name: 'Shopify', logoUrl: 'https://logo.clearbit.com/shopify.com', websiteUrl: 'https://shopify.com' },
    { id: 'sp3', name: 'Slack', logoUrl: 'https://logo.clearbit.com/slack.com', websiteUrl: 'https://slack.com' },
    { id: 'sp4', name: 'Notion', logoUrl: 'https://logo.clearbit.com/notion.so', websiteUrl: 'https://notion.so' },
    { id: 'sp5', name: 'Figma', logoUrl: 'https://logo.clearbit.com/figma.com', websiteUrl: 'https://figma.com' },
    { id: 'sp6', name: 'Vercel', logoUrl: 'https://logo.clearbit.com/vercel.com', websiteUrl: 'https://vercel.com' },
];
