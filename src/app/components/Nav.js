export default function Nav() {
  return (
    <nav className="bg-gray-50 h-screen w-64 p-4 flex flex-col sticky top-0">

      {/* Title */}
      <div className="text-xl font-bold mb-8 mt-8 pl-8">
        <a href="/" className="">🫩 Jan Wang</a>
      </div>

      {/* Links */}
      <a href="/projects" className="py-2 px-4 ml-4 rounded-lg hover:bg-gray-200">Projects</a>
      <a href="/notes" className="py-2 px-4 ml-4 rounded-lg hover:bg-gray-200">Notes</a>
      <a href="/photos" className="py-2 px-4 ml-4 rounded-lg hover:bg-gray-200">Photos</a>
      <a href="/about" className="py-2 px-4 ml-4 rounded-lg hover:bg-gray-200">About</a>
    </nav>
  );
}
