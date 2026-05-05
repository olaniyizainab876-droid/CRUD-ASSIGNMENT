import { useNews } from "../assets/Context/NewsContext";
import { Link } from "react-router-dom";

const NewsItem = ({ item }) => {
  const { deleteNews } = useNews();

  return (
    <div className="border p-6 shadow-lg rounded-lg">
      <img src={item.image} alt="" className="h-56 w-full object-cover rounded-md mb-4" />
      <h2 className="font-bold text-xl mb-2">{item.title}</h2>
      <p className="text-base mb-2">{item.description}</p>
      <p className="text-sm text-gray-600 mb-2">
        {item.category} | {item.author}
      </p>
      <p className="text-sm text-gray-500 mb-4">{item.date}</p>

      <div className="flex gap-4 mt-4">
        <Link to={`/news/${item.id}`} className="text-blue-500 hover:text-blue-700 font-medium">
          View
        </Link>
        <Link to={`/news/${item.id}/edit`} className="text-green-500 hover:text-green-700 font-medium">
          Edit
        </Link>
        <button onClick={() => deleteNews(item.id)} className="text-red-500 hover:text-red-700 font-medium">
          Delete
        </button>
      </div>
    </div>
  );
};

export default NewsItem;
