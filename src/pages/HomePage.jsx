import React from "react";

export default function HomePage({ restaurants }) {
  return (
    <div>
      <h2>맛집 목록</h2>
      {restaurants.map((obj) => (
        <div key={obj.id}>
          <h3>{obj.name}</h3>
          <p>
            {obj.category} {obj.region} {obj.rating}
          </p>
          <p>{obj.description}</p>
        </div>
      ))}
    </div>
  );
}
