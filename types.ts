export interface Message {
  role: 'user' | 'model' | 'system';
  text: string;
  isError?: boolean;
}

export interface PatientData {
  fullName: string | null;
  dob: string | null;
  address: string | null;
  contact: string | null;
}

export interface SystemState {
  isComplete: boolean;
  generatedId: string | null;
  complianceWarning: boolean;
}
