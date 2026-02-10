export interface MembershipTier {
  id: string;
  name: string;
  currentMembers: number;
  pricePerMember: number;
  monthlyGrowth: number; // absolute number of members added per month
}

export interface CirclePricingTier {
  id: string;
  name: string;
  minMembers: number;
  maxMembers: number | null; // null = unlimited
  monthlyCost: number;
}

export interface ProjectionData {
  month: number;
  grossRevenue: number;
  circleCost: number;
  netProfit: number;
  totalMembers: number;
  circleTier: string;
}

export interface CalculatorState {
  membershipTiers: MembershipTier[];
  circlePricingTiers: CirclePricingTier[];
  projectionMonths: number;
  projections: ProjectionData[];
}

export type CalculatorAction =
  | { type: 'ADD_MEMBERSHIP_TIER'; payload: MembershipTier }
  | { type: 'UPDATE_MEMBERSHIP_TIER'; payload: MembershipTier }
  | { type: 'REMOVE_MEMBERSHIP_TIER'; payload: string }
  | { type: 'ADD_CIRCLE_TIER'; payload: CirclePricingTier }
  | { type: 'UPDATE_CIRCLE_TIER'; payload: CirclePricingTier }
  | { type: 'REMOVE_CIRCLE_TIER'; payload: string }
  | { type: 'SET_PROJECTION_MONTHS'; payload: number }
  | { type: 'SET_PROJECTIONS'; payload: ProjectionData[] }
  | { type: 'LOAD_STATE'; payload: CalculatorState };
