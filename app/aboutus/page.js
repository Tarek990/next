
export default function About() {
  return (

    <div>
      <section className="bg-pink-50 text-gray-800 py-16 px-8 md:px-24 mt-20">
          <h2 className="text-4xl font-bold text-pink-700 mb-6 text-center">Our Story</h2>
          <p className="leading-relaxed mb-4 text-lg">
            Sweet Home began as a small family bakery with a simple dream — to bring the joy of freshly baked sweets
            to every home in our community. What started in a cozy kitchen with a handful of family recipes has now
            grown into a well-loved destination for dessert lovers across the city.
          </p>

          <p className="leading-relaxed mb-4 text-lg">
            From the very beginning, our mission has been to create treats that not only taste amazing, but also
            remind you of the warmth of home. Every cake, cookie, and pastry is baked with care, using only the
            finest ingredients and traditional methods passed down through generations.
          </p>

          <p className="leading-relaxed mb-4 text-lg">
            Over the years, Sweet Home has become more than just a bakery — it’s a place where memories are made.
            Whether it’s a birthday, a celebration, or simply a sweet craving after a long day, we’re honored to be a
            part of your moments of happiness.
          </p>

          <p className="leading-relaxed text-lg">
            As we continue to grow, we stay true to our roots — family, passion, and quality. Thank you for trusting us
            to bring sweetness into your life. We promise to keep baking joy, one dessert at a time.
          </p>
      </section>
          <section className="bg-white text-gray-800 py-16 px-8 md:px-24">
          <h2 className="text-4xl font-bold text-pink-700 mb-8 text-center">Our Values</h2>

          <div className="grid md:grid-cols-3 gap-10 text-center">
            <div className="p-6 rounded-2xl shadow-md hover:shadow-lg transition bg-rose-100">
              <h3 className="text-2xl font-semibold text-pink-600 mb-3">Quality</h3>
              <p className="leading-relaxed text-lg">
                We use only the finest ingredients in every recipe. Each dessert is freshly
                baked with care, ensuring the perfect taste and texture in every bite.
              </p>
            </div>

            <div className="p-6 rounded-2xl shadow-md hover:shadow-lg transition bg-rose-100">
              <h3 className="text-2xl font-semibold text-pink-600 mb-3">Love & Passion</h3>
              <p className="leading-relaxed text-lg">
                Every treat we make comes from the heart. Our bakers pour their passion into
                every cake, cookie, and pastry to make your moments extra special.
              </p>
            </div>

            <div className="p-6 rounded-2xl shadow-md hover:shadow-lg transition bg-rose-100">
              <h3 className="text-2xl font-semibold text-pink-600 mb-3">Community</h3>
              <p className="leading-relaxed text-lg ">
                Sweet Home is proud to be part of our local community. We love bringing people
                together with the joy of delicious desserts and friendly smiles.
              </p>
            </div>
          </div>
        </section>

    </div>
  )
}

