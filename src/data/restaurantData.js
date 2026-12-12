export const restaurantData = [
  {
    id: 1,
    name: "을지로 골목식당",
    category: "한식",
    area: "을지로",
    rating: 4.8,
    menu: "직화제육정식, 된장찌개",
    availableTimes: ["17:30", "18:30", "19:30"],
  },
  {
    id: 2,
    name: "연남 스시오마카세",
    category: "일식",
    area: "연남동",
    rating: 4.9,
    menu: "런치 스시 코스, 디너 오마카세",
    availableTimes: ["18:00", "19:30", "20:30"],
  },
  {
    id: 3,
    name: "성수 화덕파스타",
    category: "양식",
    area: "성수동",
    rating: 4.7,
    menu: "트러플 크림 파스타, 마르게리타 피자",
    availableTimes: ["17:00", "18:00", "19:00", "20:00"],
  },
];
export const initialReservations = [
  {
    id: 101,
    restaurantId: 1,
    restaurantName: "을지로 골목식당",
    date: "2026-12-23",
    guests: 2,
    time: "18:30",
    isVisited: false,
  },
];
