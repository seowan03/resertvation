import { useState } from "react";

export default function HomePage({
  restaurants,
  selectedRestaurantId,
  onSelectRestaurant,
}) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("전체");

  const categories = [
    "전체",
    ...new Set(restaurants.map((obj) => obj.category).filter(Boolean)),
  ];

  const filteredRestaurants = restaurants.filter((obj) => {
    const matchesCategory =
      selectedCategory === "전체" || obj.category === selectedCategory;

    const keyword = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !keyword ||
      obj.name?.toLowerCase().includes(keyword) ||
      obj.category?.toLowerCase().includes(keyword) ||
      obj.region?.toLowerCase().includes(keyword);

    return matchesCategory && matchesSearch;
  });
  return (
    <div>
      <h2>맛집 목록</h2>

      <div>
        <input
          type="text"
          placeholder="식당 이름, 카테고리, 지역 검색"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      <div>
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setSelectedCategory(category)}
            disabled={selectedCategory === category}
          >
            {category}
          </button>
        ))}
      </div>

      {selectedRestaurantId && <p>선택된 식당 ID: {selectedRestaurantId}</p>}

      {filteredRestaurants.length === 0 ? (
        <p>조건에 맞는 식당이 없습니다.</p>
      ) : (
        filteredRestaurants.map((obj) => (
          <div key={obj.id}>
            <h3>{obj.name}</h3>
            <p>
              {obj.category} {obj.region} {obj.rating}
            </p>
            <p>{obj.description}</p>
            <button type="button" onClick={() => onSelectRestaurant(obj.id)}>
              {obj.id === selectedRestaurantId ? "선택됨" : "이 식당 선택"}
            </button>
          </div>
        ))
      )}
      {restaurants.map((obj) => (
        <div key={obj.id}>
          <h3>{obj.name}</h3>
          <p>
            {obj.category} {obj.region} {obj.rating}
          </p>
          <p>{obj.description}</p>
          <button type="button" onClick={() => onSelectRestaurant(obj.id)}>
            {obj.id === selectedRestaurantId ? "선택됨" : "이 식당 선택"}
          </button>
        </div>
      ))}
    </div>
  );
}
