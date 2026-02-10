import { useState } from 'react';
import { useCalculator } from '../context/CalculatorContext';
import type { CirclePricingTier } from '../types';

export function CirclePricingConfig() {
  const { state, dispatch } = useCalculator();
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdate = (tier: CirclePricingTier) => {
    dispatch({
      type: 'UPDATE_CIRCLE_TIER',
      payload: tier,
    });
  };

  // Sort tiers by minMembers for display
  const sortedTiers = [...state.circlePricingTiers].sort((a, b) => a.minMembers - b.minMembers);

  return (
    <div className="bg-white border border-gray-200 rounded-md p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-black">Platform Pricing</h2>
        <button
          onClick={() => setIsEditing(!isEditing)}
          className="text-blue-600 hover:text-blue-700 text-xs font-medium transition-colors"
        >
          {isEditing ? 'Done Editing' : 'Edit Tiers'}
        </button>
      </div>

      <div className="space-y-3">
        {sortedTiers.map((tier) => (
          <CircleTierRow
            key={tier.id}
            tier={tier}
            isEditing={isEditing}
            onUpdate={handleUpdate}
          />
        ))}
      </div>

      {!isEditing && (
        <div className="mt-6 pt-6 border-t border-gray-200">
          <p className="text-xs text-gray-400">
            Current tier applies automatically based on total member count across all membership tiers.
          </p>
        </div>
      )}
    </div>
  );
}

interface CircleTierRowProps {
  tier: CirclePricingTier;
  isEditing: boolean;
  onUpdate: (tier: CirclePricingTier) => void;
}

function CircleTierRow({ tier, isEditing, onUpdate }: CircleTierRowProps) {
  const [editedTier, setEditedTier] = useState(tier);

  // Update parent whenever changes are made in edit mode
  const handleChange = (updates: Partial<CirclePricingTier>) => {
    const newTier = { ...editedTier, ...updates };
    setEditedTier(newTier);
    onUpdate(newTier);
  };

  if (isEditing) {
    return (
      <div className="grid grid-cols-4 gap-3 p-4 bg-gray-50 rounded-md border border-gray-200">
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Tier Name
          </label>
          <input
            type="text"
            value={editedTier.name}
            onChange={(e) => handleChange({ name: e.target.value })}
            className="w-full px-2 py-1 text-xs border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Min Members
          </label>
          <input
            type="number"
            value={editedTier.minMembers}
            onChange={(e) => handleChange({ minMembers: Math.max(0, parseInt(e.target.value) || 0) })}
            className="w-full px-2 py-1 text-xs border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            min="0"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Max Members
          </label>
          <input
            type="number"
            value={editedTier.maxMembers ?? ''}
            onChange={(e) => {
              const val = e.target.value;
              handleChange({ maxMembers: val === '' ? null : Math.max(0, parseInt(val) || 0) });
            }}
            className="w-full px-2 py-1 text-xs border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Unlimited"
            min="0"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">
            Cost (£/month)
          </label>
          <input
            type="number"
            value={editedTier.monthlyCost}
            onChange={(e) => handleChange({ monthlyCost: Math.max(0, parseFloat(e.target.value) || 0) })}
            className="w-full px-2 py-1 text-xs border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            min="0"
            step="0.01"
          />
        </div>
      </div>
    );
  }

  const rangeText = tier.maxMembers === null 
    ? `${tier.minMembers}+ members`
    : `${tier.minMembers}-${tier.maxMembers} members`;

  return (
    <div className="flex justify-between items-center p-4 bg-gray-50 rounded-md border border-gray-100">
      <div>
        <span className="font-medium text-black text-sm">{tier.name}</span>
        <span className="text-xs text-gray-400 ml-2">({rangeText})</span>
      </div>
      <div className="text-right">
        <span className="font-bold text-black">£{tier.monthlyCost}</span>
        <span className="text-xs text-gray-400">/month</span>
      </div>
    </div>
  );
}
