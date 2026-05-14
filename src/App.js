import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import Userlist from "./components/Userlist";


function App() {
  const [users, setusers] = useState([])

  useEffect(() => {
     axios.get("https://jsonplaceholder.typicode.com/users").then((res)=>setusers(res.data))
  }, [])

  console.log(users)

  return (
    <div className="App">

  <Userlist users={users}/>

    </div>
  );
}

export default App;
