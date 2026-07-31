const Navbar = () => {
  return (
    <nav className="flex items-center justify-between bg-[#223ebb] px-6 py-4 text-[#f5f5f5]">
      <h1 className="text-2xl font-bold">DevBook</h1>
      
      <ul className="flex space-x-4 text-lg font-bold">
        <li>
          <a href="/" className="hover:underline">Home</a>
        </li>
        <li>
          <a href="/about" className="hover:underline">About</a>
        </li>
        <li>
          <a href="/communities" className="hover:underline">Communities</a>
        </li>
        <li>
          <a href="/topics" className="hover:underline">Topics</a>
        </li>
        <li>
          <a href="/developers" className="hover:underline">Developers</a>
        </li>
      </ul>
    </nav>
  );
};

export default Navbar;