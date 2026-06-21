import { FaCalendarAlt, FaThumbsUp, FaComment } from "react-icons/fa";

const blogs = [
  {
    id: 1,
    image: "/Images/blog-1.jpg",
    span: "Posted by:-  Saumya",
    title: "Explore Ancient Wonders",
    per: "Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit diam amet diam eos",
    date: "28 Jan 2050",
    likes: "1.7K",
    comments: "1K",
  },
  {
    id: 2,
    image: "/Images/blog-2.jpg",
    span: "Posted by:-  Saumya",
    title: "Adventure Travel Guide",
    per: "Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit diam amet diam eos",
    date: "28 Jan 2050",
    likes: "1.7K",
    comments: "1K",
  },
  {
    id: 3,
    image: "/Images/blog-3.jpg",
    span: "Posted by:-  Saumya",
    title: "Mountain Journey",
    per: "Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit diam amet diam eos",
    date: "28 Jan 2050",
    likes: "1.7K",
    comments: "1K",
  },
];

export default function BlogSection() {
  return (
    <section className="py-10 bg-white">
      <div className="max-w-7xl px-4 ">
        {/* Heading */}
        <div className="text-center mb-8">
          <p className="uppercase text-gray-700 font-semibold tracking-widest">
            Our Blog
          </p>

          <h2 className="text-5xl font-bold mt-4">Popular Travel Blogs</h2>

          <p className="max-w-3xl mx-auto mt-5 text-gray-500">
            Discover inspiring travel stories, adventure guides, and destination
            tips from around the world.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="group rounded-xl overflow-hidden shadow-lg"
            >
              {/* Image */}
              <div className="relative overflow-hidden ">
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="w-full h-80 object-cover group-hover:scale-110 transition duration-500"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-blue-900/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                  <button className="bg-white text-blue-900 px-6 py-3 rounded-full font-semibold">
                    Read More
                  </button>
                </div>

                {/* Bottom Bar */}
                <div className="absolute bottom-0 left-0 w-full bg-black/40 text-white">
                  <div className="grid grid-cols-3 text-center py-3">
                    <div className="flex items-center justify-center gap-2">
                      <FaCalendarAlt />
                      <span>{blog.date}</span>
                    </div>

                    <div className="flex items-center justify-center gap-2">
                      <FaThumbsUp />
                      <span>{blog.likes}</span>
                    </div>

                    <div className="flex items-center justify-center gap-2">
                      <FaComment />
                      <span>{blog.comments}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Title */}
              <div className="p-5">
                <span className="text-sm text-gray-500">{blog.span}</span>

                <h3 className="text-xl font-bold hover:text-blue-700 cursor-pointer">
                  {blog.title}
                </h3>
                <p className="text-gray-500 mt-3">{blog.per}</p>
              </div>
              <button className=" bg-blue-950 mb-5 text-white px-6 ml-5 py-3 rounded-full hover:bg-white border hover:text-blue-950 transition">
                Read More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
