# React Investment Calculator

A simple React-based investment calculator that helps users calculate the future value of their investments based on initial investment, annual contributions, expected return rate, and duration.

## Features

- Input fields for initial investment, annual investment, expected return, and duration
- Real-time calculation of investment growth
- Responsive design with a clean UI
- Built with React and Vite for fast development and optimized production builds

## Technologies Used

- **React**: For building the user interface
- **Vite**: For fast development and building
- **CSS**: For styling
- **JavaScript (ES6+)**: For logic and state management

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/anamateusn/React_InvestmentCalculator.git
   cd React_InvestmentCalculator
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:5173`.

## Usage

1. Enter your initial investment amount.
2. Input the annual investment amount.
3. Set the expected annual return rate (as a percentage).
4. Specify the duration in years.
5. The calculator will display the investment results in a table.

## Building for Production

To build the app for production:

```bash
npm run build
```

This creates an optimized `dist` folder ready for deployment.

## Deployment

The app is deployed using GitHub Pages. To deploy:

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy to GitHub Pages:
   ```bash
   npx gh-pages -d dist
   ```

3. Ensure GitHub Pages is set to deploy from the `gh-pages` branch in your repository settings.

Live demo: [https://anamateusn.github.io/React_InvestmentCalculator/](https://anamateusn.github.io/React_InvestmentCalculator/)

## Project Structure

```
src/
├── components/
│   ├── Header.jsx
│   ├── Input.jsx
│   └── Result.jsx
├── assets/
│   └── investment-calculator-logo.png
├── App.jsx
├── index.css
└── index.jsx
public/
├── investment-calculator-logo.png
└── index.html
```

## Contributing

Contributions are welcome! Please fork the repository and submit a pull request.

## License

This project is licensed under the MIT License.