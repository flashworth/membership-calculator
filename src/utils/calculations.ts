import type { MembershipTier, CirclePricingTier, ProjectionData } from '../types';

/**
 * Determines which platform pricing tier applies based on total member count
 */
export function determineCircleTier(
  totalMembers: number,
  circlePricingTiers: CirclePricingTier[]
): CirclePricingTier | null {
  // Sort tiers by minMembers ascending
  const sortedTiers = [...circlePricingTiers].sort((a, b) => a.minMembers - b.minMembers);
  
  for (const tier of sortedTiers) {
    const meetsMin = totalMembers >= tier.minMembers;
    const meetsMax = tier.maxMembers === null || totalMembers <= tier.maxMembers;
    
    if (meetsMin && meetsMax) {
      return tier;
    }
  }
  
  return null;
}

/**
 * Calculates monthly projections based on membership tiers and growth rates
 */
export function calculateProjections(
  membershipTiers: MembershipTier[],
  circlePricingTiers: CirclePricingTier[],
  projectionMonths: number
): ProjectionData[] {
  const projections: ProjectionData[] = [];
  
  // Create a working copy of membership tiers to track member counts over time
  const workingTiers = membershipTiers.map(tier => ({
    ...tier,
    members: tier.currentMembers,
  }));
  
  for (let month = 0; month <= projectionMonths; month++) {
    // Calculate total members across all tiers
    const totalMembers = workingTiers.reduce((sum, tier) => sum + tier.members, 0);
    
    // Calculate gross revenue (sum of all tier revenues)
    const grossRevenue = workingTiers.reduce(
      (sum, tier) => sum + (tier.members * tier.pricePerMember),
      0
    );
    
    // Determine platform tier and cost
    const circleTier = determineCircleTier(totalMembers, circlePricingTiers);
    const circleCost = circleTier ? circleTier.monthlyCost : 0;
    const circleTierName = circleTier ? circleTier.name : 'Unknown';
    
    // Calculate net profit
    const netProfit = grossRevenue - circleCost;
    
    projections.push({
      month,
      grossRevenue,
      circleCost,
      netProfit,
      totalMembers,
      circleTier: circleTierName,
    });
    
    // Apply growth for next month (don't apply on the last iteration)
    if (month < projectionMonths) {
      workingTiers.forEach(tier => {
        tier.members += tier.monthlyGrowth;
        // Ensure members don't go negative
        tier.members = Math.max(0, tier.members);
      });
    }
  }
  
  return projections;
}

/**
 * Formats currency for display (£)
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: 'GBP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Formats member count with comma separators
 */
export function formatNumber(num: number): string {
  return new Intl.NumberFormat('en-GB').format(Math.round(num));
}
