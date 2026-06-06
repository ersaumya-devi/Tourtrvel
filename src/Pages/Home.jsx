import React from "react";
import Navbar from "../Components/Navbar";
import Card from "../Components/Card";
import ServiceCard from"../Components/ServiceCard"
import MyButton from "../Components/MyButton";
import { CiHeart } from "react-icons/ci";
import { FaArrowRight } from "react-icons/fa";

const Home = () => {
  return (
    <>
      <Navbar />

      <div className="hero-section bg-[url('Images/carousel-1.jpg')]  pb-5">
        <h1 className="text-7xl font-bold text-gray-100 px-10 py-10">Explore</h1>
        <h4 className="text-6xl text-gray-100 px-10 tracking-wider -mt-5">
          Your amazing city
        </h4>
        <h3 className="text-3xl text-gray-100 px-9 py-5">
          Find great places to stay, eat, shop, or visit from local experts
        </h3>
        <div className="flex">
          <input
            type="text"
            className="h-15 border-r max-h-20 bg-white ml-10 px-20 py-8"
            placeholder="Ex:food,service,hotel"
          />
          <select
            name=""
            className="h-15 border-l max-h-20 bg-white px-20  py-8 ">
            <option value="">Where</option>
            <option value="">San francisco USA</option>
            <option value=""> Berlin Germany</option>
            <option value="">Lodon United Kingdom</option>
            <option value="">Paris Italy</option>
          </select>
          <button className="bg-red-500 px-12 max-h-20 text-white text-2xl ">
            Search
          </button>
        </div>
        <h2 className="text-2xl px-9 py-5 text-gray-100">
          Or browse the highlights
        </h2>

        //button
        
        <div className="button-section flex ml-10 gap-5">
          <button className="px-10 hover:bg-red-500 hover:text-white rounded h-14 bg-amber-50">
            Restaurant
          </button>
          <button className="px-10 hover:bg-red-500 hover:text-white rounded h-14 bg-amber-50">
            Hotel
          </button>
          <button className="px-10 hover:bg-red-500 hover:text-white rounded h-14 bg-amber-50">
            Places
          </button>
          <button className="px-10  hover:bg-red-500 hover:text-white rounded h-14 bg-amber-50">
            Shopping
          </button>
        </div>
      </div>

      <div className="flex gap-5 w-[95%] ml-8">
        <Card
          icon={<CiHeart size={90} />}
          heading="Fast Booking"
          para="Book your favorite hotels and restaurants instantly."
        />
        <Card
          icon={<CiHeart size={90} />}
          heading="Travellers Love Us"
          para="A small river named Duden flows by their place and supplies."
        /> 
        <Card
          icon={<CiHeart size={90} />}
          heading="Best Travel Agent"
          para="A small river named Duden flows by their place and supplies."
        />
        <Card
          icon={<CiHeart size={90} />}
          heading="Our Dedicated Support"
          para="A small river named Duden flows by their place and supplies."
        />
      </div>

      <div className=" flex gap-10">
        <div className="w-1/3 ">
          <img
            src="Images/about-img.jpg"
            alt=""
            className="h-100 m-20 rounded-lg hover: shadow-blue-500"
          />
        </div>
        <div className="w-full md:w-2/3 py-18">
          <h2 className="text-2xl font-bold px-10 text-blue-950">About Us</h2>
          <h3 className="text-4xl px-10">
            Welcome to <span className="text-4xl text-blue-950">Travela</span>
          </h3>
          <p className="px-10 py-5 font-semibold text-gray-500">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestias,
            dolorum, doloribus sunt dicta, officia voluptatibus libero
            necessitatibus natus impedit quam ullam assumenda? Id atque iste
            consectetur. Commodi odit ab saepe!
          </p>
          <p className="px-10 font-semibold text-gray-500">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium
            quos voluptatem suscipit neque enim, doloribus ipsum rem eos
            distinctio, dignissimos nisi saepe nulla? Libero numquam perferendis
            provident placeat molestiae quia?
          </p>

         <div className="flex">
          <div className="w-1/2 px-10 py-5 flex ">
           <ul>
            <li className="flex items-center gap-2"> <FaArrowRight className="text-blue-950"/> First Class Flights </li>
            <li className="flex items-center gap-2"><FaArrowRight className="text-blue-950"  /> 5 Star Accommodations</li>
            <li className="flex items-center gap-2"><FaArrowRight className="text-blue-950" /> 150 Premium City Tours</li>
          </ul>
         </div>
         <div className=" w-1/2 px-10 py-5 flex">
           <ul>
            <li className="flex items-center gap-2"><FaArrowRight className="text-blue-950" /> First Class Flights</li>
            <li className="flex items-center gap-2"><FaArrowRight  className="text-blue-950"/> 5 Star Accommodations</li>
            <li className="flex items-center gap-2"><FaArrowRight className="text-blue-950" /> 150 Premium City Tours</li>
          </ul>
         </div>
         </div>
         <button className="ml-10 mt-5 bg-blue-950 text-white h-15 px-13 rounded-4xl cursor-pointer text-md  font-bold
          hover:bg-gray-100 hover:text-blue-950 transition-all hover:font-bold border ">Read More</button>
        </div>
      </div>


{/* Card section */}


<div className=" bg-blue-50 -mt-10">
  <h2 className="text-4xl ml-110 px-20">Our Services</h2>
 <div className=" grid grid-cols-2 px-5 gap-5 py-10">

    <ServiceCard
      icon={<CiHeart size={60} />}
      heading="WorldWide Tours"
      para="WorldWide ToursDolor sit amet consectetur adipisicing elit. Non alias eum, suscipit 
      expedita corrupti officiis debitis possimus nam laudantium beatae quidem dolore consequuntur 
      voluptate rem reiciendis, omnis sequi harum earum."

    />

     <ServiceCard
      icon={<CiHeart size={60} />}
      heading="WorldWide Tours"
      para="WorldWide ToursDolor sit amet consectetur adipisicing elit. Non alias eum, suscipit 
      expedita corrupti officiis debitis possimus nam laudantium beatae quidem dolore consequuntur 
      voluptate rem reiciendis, omnis sequi harum earum."

    />


    <ServiceCard
      icon={<CiHeart size={60} />}
      heading="WorldWide Tours"
      para="WorldWide ToursDolor sit amet consectetur adipisicing elit. Non alias eum, suscipit 
      expedita corrupti officiis debitis possimus nam laudantium beatae quidem dolore consequuntur 
      voluptate rem reiciendis, omnis sequi harum earum."

    />


    <ServiceCard
      icon={<CiHeart size={60} />}
      heading="WorldWide Tours"
      para="WorldWide ToursDolor sit amet consectetur adipisicing elit. Non alias eum, suscipit 
      expedita corrupti officiis debitis possimus nam laudantium beatae quidem dolore consequuntur 
      voluptate rem reiciendis, omnis sequi harum earum."

    />


    <ServiceCard
      icon={<CiHeart size={60} />}
      heading="WorldWide Tours"
      para="WorldWide ToursDolor sit amet consectetur adipisicing elit. Non alias eum, suscipit 
      expedita corrupti officiis debitis possimus nam laudantium beatae quidem dolore consequuntur 
      voluptate rem reiciendis, omnis sequi harum earum."

    />


    <ServiceCard
      icon={<CiHeart size={60} />}
      heading="WorldWide Tours"
      para="WorldWide ToursDolor sit amet consectetur adipisicing elit. Non alias eum, suscipit 
      expedita corrupti officiis debitis possimus nam laudantium beatae quidem dolore consequuntur 
      voluptate rem reiciendis, omnis sequi harum earum."

    />

    <ServiceCard
      icon={<CiHeart size={60} />}
      heading="WorldWide Tours"
      para="WorldWide ToursDolor sit amet consectetur adipisicing elit. Non alias eum, suscipit 
      expedita corrupti officiis debitis possimus nam laudantium beatae quidem dolore consequuntur 
      voluptate rem reiciendis, omnis sequi harum earum."

    />
 

 <ServiceCard
      icon={<CiHeart size={60} />}
      heading="WorldWide Tours"
      para="WorldWide ToursDolor sit amet consectetur adipisicing elit. Non alias eum, suscipit 
      expedita corrupti officiis debitis possimus nam laudantium beatae quidem dolore consequuntur 
      voluptate rem reiciendis, omnis sequi harum earum."

    />


   
</div>
  <button className="ml-130  bg-blue-950 text-white h-15 px-13 rounded-4xl cursor-pointer text-md  font-bold
       hover:bg-gray-100 hover:text-blue-950 transition-all hover:font-bold border duration-500 ">Read More</button>
</div>



   <div className=" py-5">
    <h1 className="text-3xl text-blue-950 px-10 ml-118">-----Destination-----</h1>
    <h2 className="text-4xl font-bold ml-115 py-3">Popular Destination</h2>
     
   <div className="flex gap-5 justify-center">
     <MyButton
    text="All"
    />

    <MyButton
    text="USA"
    />

    <MyButton
    text="Canada"
    />

    <MyButton
    text="Europe"
    />

    <MyButton
    text="China"
    />

    <MyButton
    text="Singapur"
    />
   </div>
   </div>

  

   <div className="flex img-container ">

        <div className="grid grid-cols-3 gap-4 auto-rows-[200px] w-full">

  {/* Column 1 */}
  <img
    src="Images/destination-1.jpg"
    alt=""
    className="w-full h-full object-cover rounded-lg"
  />

  {/* Column 2 */}
  <img
    src="Images/destination-2.jpg"
    alt=""
    className="w-full h-full object-cover rounded-lg"
  />

  {/* Column 3 */}
  <img
    src="Images/destination-4.jpg"
    alt=""
    className="w-full h-full object-cover rounded-lg"
  />

  {/* Column 1 Row 2 */}
  <img
    src="Images/destination-5.jpg"
    alt=""
    className="w-full h-full object-cover rounded-lg"
  />

  {/* Column 2 Row 2 */}
  <img
    src="Images/destination-6.jpg"
    alt=""
    className="w-full h-full object-cover rounded-lg"
  />

  {/* Column 3 Row 2 */}
  <img
    src="Images/destination-7.jpg"
    alt=""
    className="w-full h-full object-cover rounded-lg"
  />

  {/* Bada image - 2 rows lega */}
  <img
    src="Images/destination-9.jpg"
    alt=""
    className="w-full h-full object-cover rounded-lg row-span-2"
  />

  <img
    src="Images/destination-8.jpg"
    alt=""
    className="w-full h-full object-cover rounded-lg"
  />

</div>

       
         

        
  
   </div>


    </>
  );
};

export default Home;
