import accountsData from "./data/accounts";
import TotalBalance from "./components/TotalBalance";

function App(){
  return (
    <div className="App max-w-md mx-auto p-4 flex flex-col gap-4">
      <h1 className="text-2xl font-blod">Money Tracker</h1>
      <p>Welcome to the Money Tracker!</p>
      <TotalBalance accounts={accountsData}/>
    </div>
  );
}

export default App;