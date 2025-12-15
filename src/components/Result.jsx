import { calculateInvestmentResults, formatter } from "../util/investment"

export default function Result({ userInputProp }){
    
    // We're able to use the userInputProp directly on this function because
    // the userInput state in App component is an object with the expected properties, 
    // matching the object in the investment.js file.
    const resultsData = calculateInvestmentResults(userInputProp); 
    console.log(resultsData);

    return (
            <table id="result">
                <thead>
                    <tr>
                        <th>Year</th>
                        <th>Investment Value</th>
                        <th>Interest (Year)</th>
                        <th>Total Interest</th>
                        <th>Invested Capital</th>
                    </tr>
                </thead>
                <tbody>
                    {resultsData.map((yearData) => {
                        // total interest earned until this year (multiplying the annual investment by the year and subtracting it from the value at the end of the year)
                        const totalInterest = yearData.valueEndOfYear - yearData.annualInvestment * yearData.year;
                        
                        // total amount invested until this year
                        const totalAmountInvested = yearData.valueEndOfYear - totalInterest;

                        return(
                            <tr key={yearData.year}>
                                <td>{yearData.year}</td>
                                <td>{formatter.format(yearData.valueEndOfYear)}</td>
                                <td>{formatter.format(yearData.interest)}</td>
                                <td>{formatter.format(totalInterest)}</td>
                                <td>{formatter.format(totalAmountInvested)}</td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
    )
}