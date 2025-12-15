import Header from "./components/Header.jsx";
import Input from "./components/Input.jsx";
import Result from "./components/Result.jsx";
import { useState } from "react";

function App() {
  // The state is lifted up to the App component to share user input data between the Input and Result components.
  // This allows the Input component to update the state and the Result component to read from it for calculations.
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1500,
    expectedReturn: 6,
    duration: 10,
  });

  const inputIsValid = userInput.duration > 0;

  function handleChange(inputIdentifier, newValue) {
    // inputIdentifier is a string that identifies which input field is being changed
    setUserInput((prevInput) => {
      // to ensure immutability
      return {
        ...prevInput,
        [inputIdentifier]: +newValue, // we've added the unary plus operator to convert string to number as the event.target.value on the Input.jsx returns a string and calculates string + string, returning for example: "15000" + "1200" = "150001200"
      };
    });
  }

  return (
    <>
      <Header />
      <Input onChangeInput={handleChange} userInputProp={userInput} /> 

      {/* if the inputIsValid is false (the duration is less than 1) then render an error message */} 
      {!inputIsValid && <p className="center">Please enter a valid duration (must be above 0)</p>}

      {/* if inputIsValid is true (the duration is above 0) then render the Result component */}
      {inputIsValid && <Result userInputProp={userInput} />} 
    </>
  );
}

export default App;
