import { useState } from "react";
import { useNews } from "../Context/NewsContext";
import { Link } from "react-router-dom";

const Home = () => {
  const { news, deleteNews } = useNews();
  const [search, setSearch] = useState("");

  const filteredNews = news.filter((item) => {
    return (
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase())
    );
  });

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this article?")) {
      deleteNews(id);
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">News App</h1>
        <Link
          to="/create"
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition"
        >
          Create New Article
        </Link>
      </div>

      <input
        className="w-full p-3 border rounded-md mb-6 focus:ring-2 focus:ring-blue-500"
        type="text"
        placeholder="Search by title or category..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredNews.length === 0 ? (
        <p className="text-center text-gray-500">No articles found.</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredNews.map((item) => (
            <div
              className="bg-white p-4 rounded-lg shadow-md hover:shadow-lg transition"
              key={item.id}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-48 object-cover rounded-md mb-3"
              />
              <h2 className="text-xl font-semibold mb-2">{item.title}</h2>
              <p className="text-gray-600 mb-2">
                {item.category} {item.author}
              </p>
              <p className="text-sm text-gray-500 mb-4">{item.date}</p>
              <div className="flex gap-2">
                <Link
                  to={`/news/${item.id}`}
                  className="text-blue-600 hover:underline"
                >
                  View
                </Link>
                <Link
                  to={`/news/${item.id}/edit`}
                  className="text-green-600 hover:underline"
                >
                  Edit
                </Link>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="text-red-600 hover:underline"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Home;
