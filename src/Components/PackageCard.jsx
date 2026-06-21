import { FaMapMarkerAlt, FaCalendarAlt, FaUser } from "react-icons/fa";

const PackageCard = ({ image, price, location, days, persons, title }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition duration-300">
      <div className="relative">
        <img src={image} alt={title} className="w-full h-64 object-cover" />

        <div className="absolute top-4 right-4 bg-blue-950 text-white px-4 py-2 rounded-full">
          ${price}
        </div>

        <div className="absolute bottom-0 left-0 w-full bg-black/50 text-white">
          <div className="grid grid-cols-3 text-sm">
            <div className="flex items-center justify-center gap-2 py-2 border-r">
              <FaMapMarkerAlt />
              {location}
            </div>

            <div className="flex items-center justify-center gap-2 py-2 border-r">
              <FaCalendarAlt />
              {days} Days
            </div>

            <div className="flex items-center justify-center gap-2 py-2">
              <FaUser />
              {persons}
            </div>
          </div>
        </div>
      </div>

      <div className="p-5 ">
        <h3 className="text-xl font-bold">{title}</h3>

        <p className="text-gray-500 py-3">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Laborum
          tempore nam, architecto doloremque velit explicabo? Voluptate sunt
          eveniet fuga eligendi!
        </p>

        <div className="flex justify-between bg-blue-950 rounded-2xl">
          <button className=" text-white px-4 py-2 rounded-full">
            Book Now
          </button>

          <button className="text-white px-4 py-2 ">Read More</button>
        </div>
      </div>
    </div>
  );
};

export default PackageCard;
