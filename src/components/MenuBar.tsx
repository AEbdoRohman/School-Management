import { House } from "lucide-react";
import Link from "next/link";
const menuItems = [
  {
    title: "Menu",
    items: [
      { icon: <House size={20} />, label: "Home", path: "/" },
      { icon: <House size={20} />, label: "Teacher", path: "/" },
      { icon: <House size={20} />, label: "Student", path: "/" },
      { icon: <House size={20} />, label: "Parent", path: "/" },
      { icon: <House size={20} />, label: "Clases", path: "/" },
      { icon: <House size={20} />, label: "lessons", path: "/" },
      { icon: <House size={20} />, label: "Exams", path: "/" },
      { icon: <House size={20} />, label: "Assignment", path: "/" },
      { icon: <House size={20} />, label: "Attendance", path: "/" },
      { icon: <House size={20} />, label: "Event", path: "/" },
      { icon: <House size={20} />, label: "Messages", path: "/" },
      { icon: <House size={20} />, label: "Announcement", path: "/" },
    ],
  },
  {
    title: "Others",
    items: [
      { icon: <House size={20} />, label: "profile", path: "/" },
      { icon: <House size={20} />, label: "setting", path: "/" },
      { icon: <House size={20} />, label: "logout", path: "/" },
    ],
  },
];

export default function Menubar() {
  return (
    <div className="mt-4 pb-4 text-sm">
      {menuItems.map((item) => (
        <div key={item.title}>
          <span className="hidden lg:block text-gray-500 mb-2">
            {item.title}
          </span>
          {item.items.map((subItem) => (
            <Link
              href={subItem.path}
              key={subItem.label}
              className="flex items-center justify-center lg:justify-start gap-2 px-2 mb-4"
            >
              {subItem.icon}
              <span className="hidden lg:block">{subItem.label}</span>
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
}
