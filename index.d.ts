export interface DmvReleaseStateRule {
  slug: string;
  state: string;
  agencyName: string;
  governingCode: string;
  officialFormDesignation: string;
  statutoryDeadlineDays: number;
  onlineFilingAvailable: boolean;
  stateFilingFee: string;
  licensePlateRule: string;
  notarizationRule: string;
  filingInstruction: string;
  practicalChecklist: string;
  legislatureSourceUrl: string | null;
}

export const data: DmvReleaseStateRule[];
export function getStateDmvRule(slugOrName: string): DmvReleaseStateRule | null;
export function listStatesByDeadline(maxDays?: number): DmvReleaseStateRule[];
export function getAllDmvRules(): DmvReleaseStateRule[];
