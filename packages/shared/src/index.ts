export type RiskProfile = 'CONSERVATIVE' | 'MODERATE' | 'AGGRESSIVE';
export interface InvestorProfile {
  id: string;
  fullName: string;
  riskProfile: RiskProfile;
}
