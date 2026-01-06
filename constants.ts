
import { FamilyMember, Contribution } from './types';

export const WITHDRAWAL_DATE = "2024-12-16T00:00:00Z";
export const TARGET_AMOUNT = 5000;

export const INITIAL_MEMBERS: FamilyMember[] = [
  { id: '1', name: 'John Doe', role: 'admin', avatar: 'https://picsum.photos/seed/john/100/100', passcode: '1234' },
  { id: '2', name: 'Jane Smith', role: 'member', avatar: 'https://picsum.photos/seed/jane/100/100', passcode: '1111' },
  { id: '3', name: 'Alice Wilson', role: 'member', avatar: 'https://picsum.photos/seed/alice/100/100', passcode: '2222' },
  { id: '4', name: 'Bob Brown', role: 'member', avatar: 'https://picsum.photos/seed/bob/100/100', passcode: '3333' },
];

export const INITIAL_CONTRIBUTIONS: Contribution[] = [
  { id: 'c1', userId: '1', userName: 'John Doe', amount: 500, date: '2024-10-01', note: 'First contribution' },
  { id: 'c2', userId: '2', userName: 'Jane Smith', amount: 300, date: '2024-10-15', note: 'October savings' },
  { id: 'c3', userId: '3', userName: 'Alice Wilson', amount: 1000, date: '2024-11-05', note: 'Christmas bonus' },
  { id: 'c4', userId: '4', userName: 'Bob Brown', amount: 200, date: '2024-11-12', note: 'Small gift' },
  { id: 'c5', userId: '1', userName: 'John Doe', amount: 450, date: '2024-11-20', note: 'Monthly share' },
];
