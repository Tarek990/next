import Link from "next/link"
export default function Home() {
  return (
    <div>
      <div className="flex justify-between main p-50 h-vw">
        <div className="">
          <p className="text-7xl w-110 text-rose-700 mt-20">Where Every Bite Feels Like Coming Home.</p>
        </div>
        <div className="flex justify-end">
         <img src="/cake-removebg-preview.png" alt="The cake" width={550} />
        </div>
      </div>
      <div className="bg-pink-50 text-gray-800 p-10 rounded-2xl shadow-lg w-4/5 mt-24 mx-auto leading-relaxed min-h-96">
        <h2 className="text-3xl font-bold text-pink-700 mb-4">About Us</h2>
        <p className="text-2xl">
          Welcome to <span className="font-semibold text-pink-600">Sweet House</span>, 
          where every dessert is made with love and passion! We started as a small family bakery 
          with a simple dream — to make every day a little sweeter. Our team carefully selects 
          the finest ingredients to bring you freshly baked cakes, pastries, and candies that melt in your mouth.
        </p>
        <p className="mt-3 text-2xl">
          At Sweet House, we believe that desserts are more than just treats — they’re moments of joy, 
          celebration, and comfort. Whether you're celebrating a birthday, hosting an event, 
          or simply craving something delicious, we have something special for you.
        </p>
        <p className="mt-3 text-2xl">
          Visit us today and let the aroma of freshly baked sweets brighten your day. 
          Every bite tells a story of flavor, happiness, and a touch of magic. 
          Sweet House — where sweetness meets love.
        </p>
        <button className="mt-6 bg-pink-600 text-white px-6 py-2 rounded-lg shadow-lg hover:bg-pink-700 transition duration-300">
          Learn More
        </button>

       
      </div>
        
    </div>
  )
}

