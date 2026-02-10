import { useState } from 'react';
import type { MembershipTier } from '../types';

interface MembershipTierCardProps {
  tier: MembershipTier;
  onUpdate: (tier: MembershipTier) => void;
  onRemove: (id: string) => void;
}

export function MembershipTierCard({ tier, onUpdate, onRemove }: MembershipTierCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedTier, setEditedTier] = useState(tier);

  const handleSave = () => {
    onUpdate(editedTier);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditedTier(tier);
    setIsEditing(false);
  };

  if (isEditing) {
    return (
      <div className="bg-white border-2 border-blue-500 rounded-md p-5">
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-2">
              Tier Name
            </label>
            <input
              type="text"
              value={editedTier.name}
              onChange={(e) => setEditedTier({ ...editedTier, name: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="e.g. Basic, Premium"
            />
          </div>
          
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-2">
              Current Members
            </label>
            <input
              type="number"
              value={editedTier.currentMembers}
              onChange={(e) => setEditedTier({ ...editedTier, currentMembers: Math.max(0, parseInt(e.target.value) || 0) })}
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
              value={editedTier.pricePerMember}
              onChange={(e) => setEditedTier({ ...editedTier, pricePerMember: Math.max(0, parseFloat(e.target.value) || 0) })}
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
              value={editedTier.monthlyGrowth}
              onChange={(e) => setEditedTier({ ...editedTier, monthlyGrowth: parseInt(e.target.value) || 0 })}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          
          <div className="flex gap-2 pt-3">
            <button
              onClick={handleSave}
              className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 font-medium text-sm transition-colors"
            >
              Save
            </button>
            <button
              onClick={handleCancel}
              className="flex-1 bg-white text-gray-500 border border-gray-200 px-4 py-2 rounded-md hover:bg-gray-50 font-medium text-sm transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white border border-gray-200 rounded-md p-5 hover:border-gray-300 transition-colors">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-black">{tier.name}</h3>
        <div className="flex gap-3">
          <button
            onClick={() => setIsEditing(true)}
            className="text-blue-600 hover:text-blue-700 text-xs font-medium transition-colors"
          >
            Edit
          </button>
          <button
            onClick={() => onRemove(tier.id)}
            className="text-gray-400 hover:text-red-600 text-xs font-medium transition-colors"
          >
            Remove
          </button>
        </div>
      </div>
      
      <div className="space-y-2 text-xs">
        <div className="flex justify-between">
          <span className="text-gray-500">Members:</span>
          <span className="font-medium text-black">{tier.currentMembers}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Price:</span>
          <span className="font-medium text-black">£{tier.pricePerMember}/month</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Growth:</span>
          <span className="font-medium text-black">
            {tier.monthlyGrowth > 0 ? '+' : ''}{tier.monthlyGrowth}/month
          </span>
        </div>
        <div className="flex justify-between pt-3 mt-3 border-t border-gray-200">
          <span className="text-gray-500">Monthly Revenue:</span>
          <span className="font-bold text-emerald-600">
            £{(tier.currentMembers * tier.pricePerMember).toFixed(0)}
          </span>
        </div>
      </div>
    </div>
  );
}
