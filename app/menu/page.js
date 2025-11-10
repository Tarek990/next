

  
"use client";
  

 export default function Menu() {
      return (
        <section className="bg-pink-50 min-h-screen py-16 px-8 md:px-24">
          {/* Title */}
          <h2 className="text-4xl font-bold text-pink-700 mb-10 text-center">
            Our Delicious Menu
          </h2>

          {/* Intro Text */}
          <p className="text-center text-gray-700 max-w-2xl mx-auto mb-12 text-lg leading-relaxed">
            At <span className="font-semibold text-pink-600">Sweet Home</span>, every dessert
            is made with love and the finest ingredients. Explore our delightful selection of
            cakes, pastries, and sweets — baked fresh every day to make your moments sweeter.
          </p>

          {/* Menu Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {/* 🍰 Item 1 */}
            <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-6 text-center">
              <img src="/basbosa.jpg" alt=""/>
              <h3 className="text-2xl font-semibold text-pink-700 mb-2">
                Basbosa sharki
              </h3>
              <p className="text-gray-700 mb-3">
                A traditional Middle Eastern delight soaked in sweet syrup — soft, rich, and unforgettable
              </p>
              <p className="text-pink-600 font-bold text-lg">$12.99</p>
            </div>

            {/* 🧁 Item 2 */}
            <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-6 text-center">
              <img src="/cupcake.jpg" alt="" className=" h-80"/>
              <h3 className="text-2xl font-semibold text-pink-700 mb-2">
                Vanilla Cupcakes
              </h3>
              <p className="text-gray-700 mb-3">
                Soft vanilla cupcakes topped with creamy frosting — simple, sweet, and full of flavor
              </p>
              <p className="text-pink-600 font-bold text-lg">$4.50</p>
            </div>

            {/* 🍪 Item 3 */}
            <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-6 text-center">
             <img src="/baskoot.jpg" alt=""/>
              <h3 className="text-2xl font-semibold text-pink-700 mb-2">
                Butter Cookies
              </h3>
              <p className="text-gray-700 mb-3">
                Crispy golden cookies made with butter, sugar, and a touch of love.
              </p>
              <p className="text-pink-600 font-bold text-lg">$6.99</p>
            </div>

            {/* 🍩 Item 4 */}
            <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-6 text-center">
              <img src="/donut.jpg" alt=""/>
              <h3 className="text-2xl font-semibold text-pink-700 mb-2">
                Glazed Donuts
              </h3>
              <p className="text-gray-700 mb-3">
                Soft, fluffy donuts glazed with sugar and topped with colorful sprinkles.
              </p>
              <p className="text-pink-600 font-bold text-lg">$3.99</p>
            </div>

            {/* 🍮 Item 5 */}
            <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-6 text-center">
              <img src="/caramel.jpg" alt="" className=" h-90"/>
              <h3 className="text-2xl font-semibold text-pink-700 mb-2">
                Caramel Pudding
              </h3>
              <p className="text-gray-700 mb-3">
                Smooth and creamy pudding with a rich caramel layer on top.
              </p>
              <p className="text-pink-600 font-bold text-lg">$5.50</p>
            </div>

            {/* 🍓 Item 6 */}
            <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition p-6 text-center">
              <img src="/strwaberry.jpg" alt=""  className=" h-90"/>
              <h3 className="text-2xl font-semibold text-pink-700 mb-2">
                Strawberry Delight
              </h3>
              <p className="text-gray-700 mb-3">
                A fresh strawberry sponge cake topped with whipped cream and fruit glaze.
              </p>
              <p className="text-pink-600 font-bold text-lg">$10.99</p>
            </div>
          </div>
        </section>
      );
    }

 
