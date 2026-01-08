# Verizon Savings Calculator

A web-based calculator built for Clover Growth Partners to help businesses estimate their potential savings by switching to the exclusive Clover Growth Partners Verizon Business Plan.

## Features

- **Interactive Cost Calculator**: Input current phone and tablet line costs to see potential savings
- **BYOD Support**: Differentiated pricing for Bring Your Own Device vs. Company-owned devices
- **Device Credit Estimation**: Calculate additional savings from device upgrade credits
- **Real-time Results**: Instant calculation of monthly and annual savings
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Professional Branding**: Custom Clover Growth Partners branding with League Spartan and Playfair Display fonts

## Pricing Structure

The calculator uses the following Clover Growth Partners Verizon pricing:

- **Smartphone Lines**: $25.00/month per line (or $15.00/month for BYOD)
- **Tablet Lines**: $10.00/month per line
- **Device Credits** (when purchasing new devices):
  - iPhone 16 128GB: $20.27/month credit
  - iPhone 16e 128GB: $16.66/month credit
  - Samsung S24 128GB: $19.44/month credit
  - Other Smartphones ($500+ value): $13.88/month credit

## Getting Started

### Prerequisites

- Node.js (v16 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/stanleyf5658-oss/clover-verizon-calculator.git
   cd clover-verizon-calculator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:3000`

### Building for Production

To create an optimized production build:

```bash
npm run build
```

The built files will be in the `dist` directory.

To preview the production build:

```bash
npm run preview
```

## Tech Stack

- **React 19** - Frontend framework
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework (via CDN)
- **Google Fonts** - League Spartan & Playfair Display

## Project Structure

```
├── components/
│   ├── Calculator.tsx       # Main calculator logic and state management
│   ├── InputForm.tsx         # User input form with validation
│   ├── ResultsDisplay.tsx    # Savings results display
│   ├── Header.tsx            # App header with logo
│   ├── Footer.tsx            # App footer with disclaimer
│   ├── CTASection.tsx        # Call-to-action section
│   └── Logo.tsx              # Clover Growth Partners logo component
├── App.tsx                   # Main app component
├── index.tsx                 # App entry point
├── types.ts                  # TypeScript type definitions
├── constants.ts              # Pricing constants and external links
├── index.html                # HTML template with Tailwind config
├── vite.config.ts            # Vite configuration
└── package.json              # Project dependencies
```

## Customization

### Updating Pricing

To update pricing, modify the `PRICING` object in `constants.ts`:

```typescript
export const PRICING = {
  PHONE: {
    MONTHLY_ACCESS_FEE: 25.00,
    BYOD_FEE: 15.00,
  },
  TABLET: {
    MONTHLY_ACCESS_FEE: 10.00,
  },
  DEVICE_CREDITS: {
    IPHONE_16: 20.27,
    IPHONE_16E: 16.66,
    SAMSUNG_S24: 19.44,
    OTHER_SMARTPHONE: 13.88,
  }
};
```

### Updating the CTA Link

To change the "Schedule a Call" link, update the `LINKS` object in `constants.ts`:

```typescript
export const LINKS = {
  SCHEDULE_CALL: "https://meetings.hubspot.com/your-link",
};
```

### Branding & Colors

Colors are defined in the Tailwind configuration within `index.html`:

- `clover-green`: #008037 (Primary brand color)
- `secondary-green`: #85DB7D (Accent color)
- `brand-black`: #242724 (Dark backgrounds)
- `brand-gray`: #A6A6A6 (Secondary text)

## License

This project is private and proprietary to Clover Growth Partners.

## Support

For questions or support, please contact Clover Growth Partners.
