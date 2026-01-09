import React, { useState } from "react";
import Header from "./components/Header";
import RestaurantList from "./components/RestaurantList";

const App = () => {
  const [branchName, setBranchName] = useState('')

  return (
    <>
      <Header branchName={branchName} />
      <RestaurantList setBranchName={setBranchName} />
    </>
  )
}
export default App;