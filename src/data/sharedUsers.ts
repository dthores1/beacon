export type AccessLevel = 'owner' | 'admin' | 'member' | 'guest';

export interface SharedUser {
  id: string;
  name: string;
  email: string;
  accessLevel: AccessLevel;
  status: 'active' | 'pending';
  addedDate: string;
  lastActive: string;
  avatarInitials: string;
  avatarColor: string;
  permissions: {
    cameras: boolean;
    locks: boolean;
    speakers: boolean;
    settings: boolean;
  };
}

export const mockSharedUsers: SharedUser[] = [
{
  id: 'u1',
  name: 'Alex Chen',
  email: 'alex@example.com',
  accessLevel: 'owner',
  status: 'active',
  addedDate: 'Owner',
  lastActive: 'Active now',
  avatarInitials: 'AC',
  avatarColor: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
  permissions: { cameras: true, locks: true, speakers: true, settings: true }
},
{
  id: 'u2',
  name: 'Sarah Chen',
  email: 'sarah@example.com',
  accessLevel: 'admin',
  status: 'active',
  addedDate: 'Mar 2, 2024',
  lastActive: '2 hours ago',
  avatarInitials: 'SC',
  avatarColor: 'bg-sky-500/20 text-sky-400 border-sky-500/30',
  permissions: { cameras: true, locks: true, speakers: true, settings: true }
},
{
  id: 'u3',
  name: 'Jordan Chen',
  email: 'jordan@example.com',
  accessLevel: 'member',
  status: 'active',
  addedDate: 'Aug 14, 2024',
  lastActive: 'Yesterday',
  avatarInitials: 'JC',
  avatarColor: 'bg-violet-500/20 text-violet-400 border-violet-500/30',
  permissions: {
    cameras: true,
    locks: false,
    speakers: true,
    settings: false
  }
},
{
  id: 'u4',
  name: 'Maria Lopez',
  email: 'maria.l@example.com',
  accessLevel: 'guest',
  status: 'active',
  addedDate: 'Dec 1, 2024',
  lastActive: '3 days ago',
  avatarInitials: 'ML',
  avatarColor: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  permissions: {
    cameras: false,
    locks: true,
    speakers: false,
    settings: false
  }
}];