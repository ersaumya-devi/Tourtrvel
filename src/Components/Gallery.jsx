import { useState } from "react";

const galleryData = [
  {
    id: 1,
    category: "World Tour",
    image: "/Images/gallery-1.jpg",
  },
  {
    id: 2,
    category: "Ocean Tour",
    image: "/Images/gallery-2.jpg",
  },
  {
    id: 3,
    category: "Summer Tour",
    image: "/Images/gallery-3.jpg",
  },
  {
    id: 4,
    category: "Sport Tour",
    image: "/Images/gallery-4.jpg",
  },
  {
    id: 5,
    category: "World Tour",
    image: "/Images/gallery-5.jpg",
  },

  {
    id: 6,
    category: "World Tour",
    image: "/Images/gallery-6.jpg",
  },
  {
    id: 7,
    category: "World Tour",
    image: "/Images/gallery-7.jpg",
  },
  {
    id: 8,
    category: "World Tour",
    image: "/Images/gallery-8.jpg",
  },
  {
    id: 9,
    category: "World Tour",
    image: "/Images/gallery-9.jpg",
  },
  {
    id: 10,
    category: "World Tour",
    image: "/Images/gallery-10.jpg",
  },
  {
    id: 11,
    category: "World Tour",
    image: "/Images/destination-7.jpg",
  },
  {
    id: 12,
    category: "World Tour",
    image: "/Images/gallery-6.jpg",
  },
];

export default function Gallery() {
  const [active, setActive] = useState("All");

  const categories = [
    "All",
    "World Tour",
    "Ocean Tour",
    "Summer Tour",
    "Sport Tour",
  ];

  const filtered =
    active === "All"
      ? galleryData
      : galleryData.filter((item) => item.category === active);

  return (
    <section className="py-20 px-5">
      <div className="max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-10">
          <p className="uppercase text-blue-900 font-semibold tracking-wider">
            Our Gallery
          </p>

          <h2 className="text-4xl md:text-5xl font-bold mt-3">
            Tourism & Traveling Gallery
          </h2>

          <p className="text-gray-500 mt-4 max-w-2xl mx-auto">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum
            tempore nam, architecto doloremque velit explicabo? Voluptate sunt
            eveniet fuga eligendi! Expedita laudantium fugiat corrupti eum cum
            repellat a laborum quasi.
          </p>
        </div>

        {/* Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setActive(item)}
              className={`px-8 py-3 rounded-full border transition-all
              ${
                active === item
                  ? "bg-blue-900 text-white"
                  : "bg-white text-gray-700 hover:bg-blue-50"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        {/* Gallery */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-xl group cursor-pointer"
            >
              <img
                src={item.image}
                alt=""
                className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"
              />

              <div className="absolute"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
