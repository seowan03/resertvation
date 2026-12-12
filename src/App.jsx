import { useState } from "react";
import "./App.css";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import ReservationForm from "./components/ReservationForm";
import ReservationList from "./components/ReservationList";
import { restaurantData, initialReservations } from "./data/restaurantData";

function App() {
  const [restaurants] = useState(restaurantData);
  const [reservations, setReservations] = useState(initialReservations);
  const [selectedRestaurantId, setSelectedRestaurantId] = useState(null);
  const [activeTab, setActiveTab] = useState("home");

  function handleSelectRestaurant(restaurantId) {
    setSelectedRestaurantId(restaurantId);
    setActiveTab("reserve");
  }

  function handleAddReservation(newReservation) {
    setReservations((prev) => [...prev, newReservation]);
    setActiveTab("list");
  }

  function handleCannelReservation(restaurantId) {
    setReservations((prev) => prev.filter((obj) => obj.id !== restaurantId));
  }
  return (
    <>
      <Header activeTab={activeTab} onChangeTab={setActiveTab} />

      {activeTab === "home" && (
        <HomePage
          restaurants={restaurants}
          selectedRestaurantId={selectedRestaurantId}
          onSelectRestaurant={handleSelectRestaurant}
        />
      )}
      {activeTab === "reserve" && (
        <ReservationForm
          restaurants={restaurants}
          selectedRestaurantId={selectedRestaurantId}
          onAddReservation={handleAddReservation}
        />
      )}
      {activeTab === "list" && (
        <ReservationList
          reservations={reservations}
          onCancelReservation={handleCannelReservation}
        />
      )}
    </>
  );
}

export default App;
