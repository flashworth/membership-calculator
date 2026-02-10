# Online Membership Income Calculator

A powerful single-page application to model and visualize monthly recurring income for community businesses with membership platforms.

## Features

- **Interactive Income Modeling**: Visualize how membership revenue grows over time
- **Stacked Area Chart**: See the breakdown between platform costs and net profit
- **Dynamic Membership Tiers**: Create unlimited membership tiers with custom pricing
- **Configurable Platform Pricing**: Edit platform pricing tiers to match your actual costs
- **Growth Projections**: Model membership growth over 3, 6, 12, 24, or 36 months
- **Real-time Calculations**: All metrics update instantly as you modify inputs
- **Data Persistence**: Automatically saves to browser localStorage
- **Export/Import**: Backup and share scenarios as JSON files
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

The app will be available at `http://localhost:5173`

## Usage

### 1. Configure Membership Tiers

- Add your membership tiers (e.g., Basic, Premium, VIP)
- Set the number of current members
- Define the monthly price per member
- Set the expected monthly growth rate

### 2. Adjust Platform Pricing

- Default tiers are provided as sample data
- Click "Edit Tiers" to customize based on your actual platform costs
- Set member ranges and monthly costs for each tier

### 3. Select Projection Timeline

- Choose between 3, 6, 12, 24, or 36-month projections
- View how your income evolves as membership grows

### 4. Analyze Results

- **Summary Cards**: View key metrics at a glance
- **Stacked Area Chart**: Visualize revenue, costs, and profit over time
- **Hover Details**: Get month-by-month breakdowns on the chart

### 5. Save and Share

- Data auto-saves to your browser
- Export scenarios as JSON for backup
- Import saved scenarios to continue modeling

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **Context API + useReducer** - State management

## Project Structure

```
src/
├── components/          # React components
│   ├── CirclePricingConfig.tsx
│   ├── DataControls.tsx
│   ├── MembershipTierCard.tsx
│   ├── MembershipTierList.tsx
│   ├── ProjectionChart.tsx
│   ├── SummaryMetrics.tsx
│   └── TimelineSelector.tsx
├── context/            # State management
│   └── CalculatorContext.tsx
├── types/              # TypeScript types
│   └── index.ts
├── utils/              # Helper functions
│   ├── calculations.ts
│   └── storage.ts
├── App.tsx             # Main app component
└── main.tsx            # App entry point
```

## Deployment

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Deploy to Netlify

```bash
# Build the project
npm run build

# Deploy the dist folder to Netlify
```

## Default Configuration

The app comes with sensible defaults:

**Default Membership Tiers:**
- Basic: 30 members at £10/month, growing by 5/month
- Premium: 15 members at £25/month, growing by 3/month

**Default Platform Pricing:**
- Free: 0-25 members, £0/month
- Basic: 26-100 members, £39/month
- Professional: 101-500 members, £99/month
- Business: 501+ members, £199/month

## License

MIT

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.
