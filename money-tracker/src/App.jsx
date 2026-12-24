import accountsData from "./data/accounts";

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
    </>
  );
}

export default App;