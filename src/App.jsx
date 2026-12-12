import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import { restaurantData } from "./data/restaurantData";
import HomePage from "./pages/HomePage";

function App() {
  const [restaurants] = useState(restaurantData);

  return (
    <>
      <Header />
      <HomePage restaurants={restaurants} />
    </>
  );
}

export default App;
