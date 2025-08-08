import Link from "next/link";

const nav = [
  { href: "/dashboard/donor", label: "Donor Dashboard" },
  { href: "/dashboard/receiver", label: "Receiver Dashboard" },
  { href: "/dashboard/admin", label: "Admin Dashboard" },
];

export default function Sidebar() {
  return (
    <nav className="bg-white rounded-lg shadow p-4 space-y-2">
      <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider">Dashboards</h2>
      <ul className="mt-2 space-y-1">
        {nav.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="block rounded-md px-3 py-2 text-gray-700 hover:bg-red-50 hover:text-red-700 transition"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}



