export default function Navbar() {
  return (
    <nav className="w-full px-8 py-2 flex items-center justify-between backdrop-blur-md relative">
      {/* Logo */}
      <div className="flex items-center">
        <img
          src="/images/pngegg.png"
          alt="Logo"
          className="w-20 invert brightness-0"
        />
      </div>

      {/* Menu */}
      <ul className="flex gap-4 bg-white/10 px-5 py-2 rounded-full text-white shadow-sm">
        {["Menu", "About", "Shop", "Contact"].map((item) => (
          <li
            key={item}
            className="cursor-pointer px-4 py-2 rounded-full hover:bg-white hover:text-black transition"
          >
            {item}
          </li>
        ))}
      </ul>

      {/* Profile */}
      <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white">
        <span className="font-bold">👤</span>
      </div>

      <hr className="absolute bottom-0 left-0 w-full border-white/20" />
    </nav>
  );
}
