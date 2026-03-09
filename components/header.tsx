import { NAV_ITEMS } from "@/data/nav";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#CBCBCB] backdrop-blur">
      <nav className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between text-base">
        <span className="text-2xl text-[#4A4A4A] font-medium">
          Timothy Aluko
        </span>
        <div className="flex gap-x-6">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className="relative font-bold text-[#4A4A4A] hover:text-[#6D8196] transition-colors after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:bg-[#6D8196] after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
