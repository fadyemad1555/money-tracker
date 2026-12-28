import accountsData from "./data/accounts";
import TotalBalance from "./components/TotalBalance";
import AccountCard from "./components/AccountCard";
import { Button } from "@/components/ui/button";function App(){
  return (
    <div className="App max-w-md mx-auto p-4 flex flex-col gap-4">
      <h1 className="text-2xl font-blod">Money Tracker</h1>
      <p>Welcome to the Money Tracker!</p>
      <TotalBalance accounts={accountsData}/>
      {accountsData.map((acc)=>{
        return (<AccountCard account={acc} key={acc.id}/>)})}
      <Button className="bg-indigo-700 text-white">+ Add Transaction</Button>
    </div>
  );
}

export default App;