import { Ellipsis } from "lucide-react";

export const userCards = [
  {
    id: 1,
    title: "Students",
    count: 1200,
    description: "Total number of active students in the system",
  },
  {
    id: 2,
    title: "Teachers",
    count: 85,
    description: "Registered teachers across all departments",
  },
  {
    id: 3,
    title: "Parents",
    count: 900,
    description: "Parents who are linked to student accounts",
  },
  {
    id: 4,
    title: "Staff",
    count: 38,
    description: "Administrative and support staff members",
  },
];

export default function UserCart() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {userCards.map((card) => (
        <div
          key={card.id}
          className="relative odd:bg-gray-200 even:bg-orange-200 p-4 rounded-xl"
        >
          <span className="absolute top-2 right-2 text-sm text-gray-500 cursor-pointer">
            <Ellipsis />
          </span>
          <h2 className="text-2xl font-bold px-4 my-4">{card.count}</h2>
          <p className="text-sm">{card.title}</p>
        </div>
      ))}
    </div>
  );
}
