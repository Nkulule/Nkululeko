
export interface Contribution {
  id: string;
  userId: string;
  userName: string;
  amount: number;
  date: string;
  note?: string;
  paymentMethod?: 'Apple Pay' | 'Google Pay' | 'EFT';
}

export interface FamilyMember {
  id: string;
  name: string;
  role: 'member' | 'admin';
  avatar?: string;
  passcode: string; // Added for mock auth
}

export interface FundState {
  targetAmount: number;
  contributions: Contribution[];
  members: FamilyMember[];
  nominatedAccountId: string;
  withdrawalDate: string; // ISO string
}

export type ChatMessage = {
  role: 'user' | 'model';
  text: string;
};

export interface AuthUser extends FamilyMember {}
