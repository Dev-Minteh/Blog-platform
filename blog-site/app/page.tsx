import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col justify-center py-6 max-w-4xl mx-auto">
      <div className="image-container  bg-amber-50 rounded-lg px-100 py-25  mb-8">
      </div>

      <div className="px-20">
      <h5 className="mb-4 uppercase font-light">feature post</h5>
      <h1 className="text-4xl font-bold mb-4">why building in public changes how you think about code</h1>
      
      <div className="flex items-center mt-4">
        <img src="/images/author.jpg" alt="author" className="w-10 h-10 rounded-full mr-2 inline-block" />
        <span className="text-sm text-gray-600">John Doe</span>    
        <span className="text-sm text-gray-600 ml-4">3 min read</span>
      </div>
      <div className="border-t my-8"></div>
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <img src="/images/author.jpg" alt="author" className="w-10 h-10 bg-amber-50 rounded-md" />
          <div>
          <span className="text-sm text-gray-600">Design</span>
          <p className="text-lg font-semibold">Components Libraries that don't fight you</p>
          <p className="text-sm text-gray-500">2 min read</p>
          </div>
        </div>
        <div className="border-t my-4"></div>
        <div className="flex items-center gap-2">
          <img src="/images/author.jpg" alt="author" className="w-10 h-10 bg-amber-50 rounded-md" />
          <span className="text-sm text-gray-600">Alice Johnson</span>
        </div>
        <div className="border-t my-4"></div>
        <div className="flex items-center gap-2">
          <img src="/images/author.jpg" alt="author" className="w-10 h-10 bg-amber-50 rounded-md" />
          <span className="text-sm text-gray-600">Bob Williams</span>
        </div>
        </div>
      </div>
    </div>
  );
}
