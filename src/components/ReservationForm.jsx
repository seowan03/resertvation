import { useEffect, useState } from "react";
import { resume } from "react-dom/server";

export default function ReservationForm({
  restaurants,
  selectedRestaurantId,
  onAddReservation,
}) {
  const [restaurantId, setRestaurantId] = useState(
    selectedRestaurantId ?? restaurants[0]?.id ?? "",
  );
  const [date, setDate] = useState("");
  const [time, setTime] = useState("18:00");
  const [guests, setGuests] = useState(2);
  const [customerName, setCustomerName] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (selectedRestaurantId !== null && selectedRestaurantId !== undefined) {
      // !== 가 먼저 &&가 나중에
      setRestaurantId(selectedRestaurantId);
    }
  }, [selectedRestaurantId]);

  function handleSubmit(e) {
    e.preventDefault();

    if (!restaurantId) {
      setErrorMessage("식당을 선택해 주세요.");
      return;
    }
    if (!date) {
      setErrorMessage("예약 날짜를 선택해 주세요");
      return;
    }
    if (!customerName.trim()) {
      setErrorMessage("예약자명을 입력해 주세요.");
      return;
    }
    if (Number(guests) < 1) {
      setErrorMessage("인원은 1명 이상이어야 합니다.");
      return;
    }
    const targetRestaurant = restaurants.find(
      (obj) => String(obj.id) === String(restaurantId),
    );
    setErrorMessage("");
    onAddReservation({
      id: Date.now(),
      restaurantId,
      restaurantName: targetRestaurant ? targetRestaurant.name : "",
      date,
      time,
      guests: Number(guests),
      customerName: customerName.trim(),
    });
    setCustomerName("");
  }
  return (
    <form onSubmit={handleSubmit}>
      <h2>예약하기</h2>
      {errorMessage && <p role="alert">{errorMessage}</p>}
      <div>
        <label>식당 선택</label>
        <select
          value={restaurantId}
          onChange={(e) => {
            setRestaurantId(e.target.value);
            if (errorMessage) setErrorMessage("");
          }}
        >
          {restaurants.map((obj) => (
            <option key={obj.id} value={obj.id}>
              {obj.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label>날짜: </label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
      </div>
      <div>
        <label>시간: </label>
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
        />
      </div>
      <div>
        <label>인원: </label>
        <input
          type="number"
          max="20"
          value={guests}
          onChange={(e) => setGuests(e.target.value)}
        />
      </div>
      <div>
        <label>예약자명: </label>
        <input
          type="text"
          placeholder="이름 입력"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />
      </div>

      <button type="submit">예약 확정</button>
    </form>
  );
}
