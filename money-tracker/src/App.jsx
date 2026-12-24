import accountsData from "./data/accounts";
import TotalBalance from "./components/TotalBalance";

function App(){
  return (
    <>
    <div className="App">
      <h1>Money Tracker</h1>
      <p>Welcome to the Money Tracker!</p>
    </div>
    <TotalBalance accounts={accountsData}/>
    </>
  );
}

export default App;