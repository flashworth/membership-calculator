import React, { createContext, useContext, useReducer, useEffect } from 'react';
import type { ReactNode } from 'react';
import type { CalculatorState, CalculatorAction, MembershipTier, CirclePricingTier } from '../types';
import { calculateProjections } from '../utils/calculations';
import { saveState, loadState } from '../utils/storage';
import { v4 as uuidv4 } from 'uuid';

// Default platform pricing tiers (sample data)
const defaultCircleTiers: CirclePricingTier[] = [
  { id: uuidv4(), name: 'Free', minMembers: 0, maxMembers: 25, monthlyCost: 0 },
  { id: uuidv4(), name: 'Basic', minMembers: 26, maxMembers: 100, monthlyCost: 39 },
  { id: uuidv4(), name: 'Professional', minMembers: 101, maxMembers: 500, monthlyCost: 99 },
  { id: uuidv4(), name: 'Business', minMembers: 501, maxMembers: null, monthlyCost: 199 },
];

// Default membership tiers (sample data)
const defaultMembershipTiers: MembershipTier[] = [
  { id: uuidv4(), name: 'Basic', currentMembers: 30, pricePerMember: 10, monthlyGrowth: 5 },
  { id: uuidv4(), name: 'Premium', currentMembers: 15, pricePerMember: 25, monthlyGrowth: 3 },
];

const initialState: CalculatorState = {
  membershipTiers: defaultMembershipTiers,
  circlePricingTiers: defaultCircleTiers,
  projectionMonths: 12,
  projections: [],
};

// Calculate initial projections
initialState.projections = calculateProjections(
  initialState.membershipTiers,
  initialState.circlePricingTiers,
  initialState.projectionMonths
);

function calculatorReducer(state: CalculatorState, action: CalculatorAction): CalculatorState {
  let newState: CalculatorState;

  switch (action.type) {
    case 'ADD_MEMBERSHIP_TIER':
      newState = {
        ...state,
        membershipTiers: [...state.membershipTiers, action.payload],
      };
      break;

    case 'UPDATE_MEMBERSHIP_TIER':
      newState = {
        ...state,
        membershipTiers: state.membershipTiers.map(tier =>
          tier.id === action.payload.id ? action.payload : tier
        ),
      };
      break;

    case 'REMOVE_MEMBERSHIP_TIER':
      newState = {
        ...state,
        membershipTiers: state.membershipTiers.filter(tier => tier.id !== action.payload),
      };
      break;

    case 'ADD_CIRCLE_TIER':
      newState = {
        ...state,
        circlePricingTiers: [...state.circlePricingTiers, action.payload],
      };
      break;

    case 'UPDATE_CIRCLE_TIER':
      newState = {
        ...state,
        circlePricingTiers: state.circlePricingTiers.map(tier =>
          tier.id === action.payload.id ? action.payload : tier
        ),
      };
      break;

    case 'REMOVE_CIRCLE_TIER':
      newState = {
        ...state,
        circlePricingTiers: state.circlePricingTiers.filter(tier => tier.id !== action.payload),
      };
      break;

    case 'SET_PROJECTION_MONTHS':
      newState = {
        ...state,
        projectionMonths: action.payload,
      };
      break;

    case 'SET_PROJECTIONS':
      return {
        ...state,
        projections: action.payload,
      };

    case 'LOAD_STATE':
      return action.payload;

    default:
      return state;
  }

  // Recalculate projections for any state change
  newState.projections = calculateProjections(
    newState.membershipTiers,
    newState.circlePricingTiers,
    newState.projectionMonths
  );

  return newState;
}

interface CalculatorContextType {
  state: CalculatorState;
  dispatch: React.Dispatch<CalculatorAction>;
}

const CalculatorContext = createContext<CalculatorContextType | undefined>(undefined);

export function CalculatorProvider({ children }: { children: ReactNode }) {
  // Try to load saved state, otherwise use initial state
  const savedState = loadState();
  const [state, dispatch] = useReducer(
    calculatorReducer,
    savedState || initialState
  );

  // Save state to localStorage whenever it changes
  useEffect(() => {
    saveState(state);
  }, [state]);

  return (
    <CalculatorContext.Provider value={{ state, dispatch }}>
      {children}
    </CalculatorContext.Provider>
  );
}

export function useCalculator() {
  const context = useContext(CalculatorContext);
  if (context === undefined) {
    throw new Error('useCalculator must be used within a CalculatorProvider');
  }
  return context;
}
