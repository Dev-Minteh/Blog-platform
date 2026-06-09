
export default function Navbar() {
  return (
    <div>
        <nav className="bg-gray-900 p-4">
            <div className="max-w-6xl mx-auto">
                <div className="flex items-center justify-between">
                <h1>The ink</h1>
                <ul className="flex space-x-4">
                    <li>
                    <a href="/home" className="text-white hover:text-gray-300">Home</a>
                    </li>
                    <li>
                    <a href="/about" className="text-white hover:text-gray-300">Blog</a>
                    </li>
                    <li>
                    <a href="/authors" className="text-white hover:text-gray-300">Authors</a>
                    </li>
                </ul>
                <div className="flex gap-4 ">
                    <button className="border rounded-md px-3 py-1 cursor-pointer">log in</button>
                    <button className="border rounded-md px-3 py-1 cursor-pointer">write</button>
                </div>
                </div>
            </div>
        </nav>
        </div>
  );
}
