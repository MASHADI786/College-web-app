
// data/chat.ts
export interface ChatParticipant {
  id: string;
  name: string;
  avatarInitials: string;
}

export interface Message {
  id: string;
  senderId: string;
  text: string;
  timestamp: string; // ISO string
}

export interface Conversation {
  id: string;
  participantIds: string[];
  messages: Message[];
}

export const allParticipants: ChatParticipant[] = [
    { id: 'student1', name: 'Aditya Sharma', avatarInitials: 'AS' },
    { id: 'admin1', name: 'Admin User', avatarInitials: 'AU' },
    { id: 'agency1', name: 'Partner Inc.', avatarInitials: 'PI' },
    { id: 'freelancer2', name: 'Jane Doe', avatarInitials: 'JD' },
    { id: 'agency2', name: 'Innovatech Solutions', avatarInitials: 'IS' },
];

export let conversationsData: Conversation[] = [
    {
        id: 'conv1',
        participantIds: ['student1', 'agency2'],
        messages: [
            { id: 'msg1', senderId: 'agency2', text: 'Hi Aditya, we saw your portfolio and were very impressed. Are you available for a new project?', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString() },
            { id: 'msg2', senderId: 'student1', text: 'Hello! Thank you, I appreciate that. I have some availability starting next week. Could you tell me more about the project?', timestamp: new Date(Date.now() - 1000 * 60 * 55).toISOString() },
            { id: 'msg3', senderId: 'agency2', text: 'Excellent. It\'s a frontend role for a new SaaS platform. We\'re using React and TypeScript. I can send over the full job description.', timestamp: new Date(Date.now() - 1000 * 60 * 30).toISOString() },
        ],
    },
    {
        id: 'conv2',
        participantIds: ['student1', 'admin1'],
        messages: [
             { id: 'msg4', senderId: 'admin1', text: 'Hi Aditya, just a reminder that your course fee payment is due soon.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString() },
        ],
    },
    {
        id: 'conv3',
        participantIds: ['agency1', 'freelancer2'],
        messages: [
             { id: 'msg5', senderId: 'agency1', text: 'Hi Jane, we have an urgent UI/UX project. Are you interested?', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString() },
             { id: 'msg6', senderId: 'freelancer2', text: 'Hi there! Yes, I might be. Send me the details.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4).toISOString() },
        ],
    },
];

export const getParticipantById = (id: string): ChatParticipant | undefined => allParticipants.find(p => p.id === id);
