export default function ReservationList({ reservations, onCancelReservation }) {
  return (
    <div>
      <h2>예약 내역</h2>
      {reservations.lenght == 0 ? (
        <p>아직 등록된 예약이 없습니다.</p>
      ) : (
        reservations.map((obj) => (
          <div key={obj.id}>
            <h3>{obj.restaurantName}</h3>
            <p>
              날짜: {obj.date} / 시간: {obj.time} / 인원: {obj.guests}명
            </p>
            <p>예약자: {obj.customerName}</p>
            {onCancelReservation && (
              <button type="button" onClick={() => onCancelReservation(obj.id)}>
                예약 취소
              </button>
            )}
          </div>
        ))
      )}
    </div>
  );
}
