💱 Real-Time Currency Converter (React App)

📌 Overview

The Real-Time Currency Converter is a React-based application that allows users to convert currencies instantly using live exchange rates from a public API. It demonstrates efficient state management, API integration, and performance optimization techniques in modern React.

🎯 Objective

Build a responsive and optimized React application that:

- Fetches real-time exchange rates from a public API
- Converts currencies dynamically based on user input
- Implements efficient state management and performance optimization
- Handles errors gracefully with user-friendly feedback

🚀 Features

🌐 API Integration
- Uses a public exchange rate API (e.g., ExchangeRate API or Frankfurter API)
- Fetches latest currency rates on component mount
- Optional real-time updates using periodic refresh

🔄 Currency Conversion
- Two dropdowns:
 - Source currency
 - Target currency
- Input field for amount
- Real-time conversion output
- Displays current exchange rate between selected currencies

⚙️ State Management
- useState:
 - Manage amount input
 - Selected currencies
- Context API / Redux:
 - Store user preferences (e.g., default currencies)

⚡ Performance Optimization
- useMemo:
 - Optimize conversion calculations
- React.memo:
 - Prevent unnecessary component re-renders

❗ Error Handling
- Handles API failures gracefully
- Displays clear and user-friendly error messages

📂 Project Structure
src/
│── components/
│   ├── CurrencySelector.js
│   ├── Converter.js
│   ├── ExchangeRateDisplay.js
│
│── context/
│   ├── CurrencyContext.js
│
│── App.js
│── index.js

⚙️ Installation & Setup
# Clone the repository
git clone <your-repo-link>

# Navigate to project directory
cd currency-converter

# Install dependencies
npm install

# Run the app
npm start