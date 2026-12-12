import React from "react";

export default function Header({ activeTab, onChangeTab }) {
  return (
    <header>
      <h1>🍽️식당 예약</h1>
      <nav>
        <button
          type="button"
          onClick={() => onChangeTab("home")}
          disabled={activeTab === "home"}
        >
          맛집 목록
        </button>
        <button
          type="button"
          onClick={() => onChangeTab("reserve")}
          disabled={activeTab === "reserve"}
        >
          예약하기
        </button>
        <button
          type="button"
          onClick={() => onChangeTab("list")}
          disabled={activeTab === "list"}
        >
          예약 내역
        </button>
      </nav>
    </header>
  );
}
