import { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { MembershipTier } from '../types';
import { MembershipTierCard } from './MembershipTierCard';
import { useCalculator } from '../context/CalculatorContext';

export function MembershipTierList() {
  const { state, dispatch } = useCalculator();
  const [isAdding, setIsAdding] = useState(false);
  const [newTier, setNewTier] = useState<Omit<MembershipTier, 'id'>>({
    name: '',
    currentMembers: 0,
    pricePerMember: 0,
    monthlyGrowth: 0,
  });

  const handleAdd = () => {
    if (newTier.name.trim()) {
      dispatch({
        type: 'ADD_MEMBERSHIP_TIER',
        payload: {
          id: uuidv4(),
          ...newTier,
        },
      });
      setNewTier({
        name: '',
        currentMembers: 0,
        pricePerMember: 0,
        monthlyGrowth: 0,
      });
      setIsAdding(false);
    }
  };

  const handleUpdate = (tier: MembershipTier) => {
    dispatch({
      type: 'UPDATE_MEMBERSHIP_TIER',
      payload: tier,
    });
  };

  const handleRemove = (id: string) => {
    dispatch({
      type: 'REMOVE_MEMBERSHIP_TIER',
      payload: id,
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-black">Membership Tiers</h2>
        {!isAdding && (
          <button
            onClick={() => setIsAdding(true)}
            className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 font-medium text-sm transition-colors"
          >
            + Add Tier
          </button>
        )}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {state.membershipTiers.map((tier) => (
          <MembershipTierCard
            key={tier.id}
            tier={tier}
            onUpdate={handleUpdate}
            onRemove={handleRemove}
          />
        ))}

        {isAdding && (
          <div className="bg-white border-2 border-blue-500 rounded-md p-5">
            <h3 className="text-black mb-4">New Tier</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-2">
                  Tier Name
                </label>
                <input
                  type="text"
                  value={newTier.name}
                  onChange={(e) => setNewTier({ ...newTier, name: e.target.value })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g. Basic, Premium"
                  autoFocus
                />
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-2">
                  Current Members
                </label>
                <input
                  type="number"
                  value={newTier.currentMembers}
                  onChange={(e) => setNewTier({ ...newTier, currentMembers: Math.max(0, parseInt(e.target.value) || 0) })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="0"
                />
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-2">
                  Price per Member (£/month)
                </label>
                <input
                  type="number"
                  value={newTier.pricePerMember}
                  onChange={(e) => setNewTier({ ...newTier, pricePerMember: Math.max(0, parseFloat(e.target.value) || 0) })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  min="0"
                  step="0.01"
                />
              </div>
              
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-2">
                  Monthly Growth (members/month)
                </label>
                <input
                  type="number"
                  value={newTier.monthlyGrowth}
                  onChange={(e) => setNewTier({ ...newTier, monthlyGrowth: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div className="flex gap-2 pt-3">
                <button
                  onClick={handleAdd}
                  className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 font-medium text-sm transition-colors"
                >
                  Add
                </button>
                <button
                  onClick={() => setIsAdding(false)}
                  className="flex-1 bg-white text-gray-500 border border-gray-200 px-4 py-2 rounded-md hover:bg-gray-50 font-medium text-sm transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
