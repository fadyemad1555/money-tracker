import accountsData from "./data/accounts";
import TotalBalance from "./components/TotalBalance";

function App(){
  return (
    <>
    <div className="App">
      <h1>Money Tracker</h1>
      <p>Welcome to the Money Tracker!</p>
    </div>
    <div>
      <h1>{accountsData.reduce((accumulator,currentValue)=>accumulator + currentValue.balance,0)}</h1>
    </div>
    <TotalBalance/>
    </>
  );
}

export default App;