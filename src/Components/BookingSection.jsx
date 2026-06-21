export default function BookingSection() {
  return (
    <section
      className="py-20 bg-cover bg-center relative -mt-8"
      style={{
         backgroundImage: "url('/Images/background-1.jpg')"
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-blue-900/60"></div>

      <div className="relative max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div className="text-white ml-10 -mt-40">
          <p className="uppercase font-semibold tracking-widest mb-3" >
            Booking
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Online Booking
          </h2>

          <p className="mb-6 leading-8 text-gray-100">
            Plan your dream vacation with ease. Explore amazing destinations,
            customize your trip and enjoy unforgettable experiences.
          </p>

          <p className="mb-8 leading-8 text-gray-100">
            Get exclusive deals and discounts on your first booking. Our team
            is here to make your journey smooth and memorable.
          </p>

          <button className="px-8 py-3  bg-white text-blue-950 font-bold  rounded-full hover:bg-blue-950 hover:text-white transition">
            Read More
          </button>
        </div>

        {/* Right Form */}
        <div>
          <h2 className="text-4xl font-bold text-white mb-3">
            Book A Tour Deals
          </h2>

          <p className="text-white mb-8">
            Get 50% Off On Your First Adventure Trip.
          </p>

          <form className="space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="text"
                placeholder="Your Name"
                className="p-4 rounded-lg w-full outline-none bg-white"
              />

              <input
                type="email"
                placeholder="Your Email "
                className="p-4 rounded-lg w-full outline-none bg-white"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <input
                type="datetime-local"
                className="p-4 rounded-lg w-full outline-none bg-white"
              />

              <select className="p-4 rounded-lg w-full outline-none bg-white">
                <option>Destination 1</option>
                <option>Destination 2</option>
              </select>
            </div>

            <div className="grid md:grid-cols-2 gap-4 ">
              <select className="p-4 rounded-lg w-full outline-none bg-white">
                <option>Persons 1</option>
                <option>Persons 2</option>
                <option>Persons 3</option>
              </select>

              <select className="p-4 rounded-lg w-full outline-none bg-white ">
                <option>Kids</option>
                <option>Adults</option>
              </select>
            </div>

            <textarea
              rows="4"
              placeholder="Special Request"
              className="w-full p-4 rounded-lg outline-none bg-white"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-blue-950 text-white py-4 rounded-lg font-semibold hover:bg-white hover:text-blue-950 hover:font-bold transition"
            >
              Book Now
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}