import { useParams, Link } from "react-router-dom";
import { useNews } from "../Context/NewsContext";

const Details = () => {
  const { id } = useParams();
  const { news } = useNews();

  const article = news.find((item) => item.id === Number(id));

  if (!article) {
    return (
      <div className="max-w-2xl mx-auto p-4">
        <p className="text-center text-gray-500">Article not found.</p>
        <Link to="/" className="text-blue-600 hover:underline">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4 bg-white rounded-lg shadow-md">
      <Link to="/" className="text-blue-600 hover:underline mb-4 inline-block">
        ← Back to Home
      </Link>
      <img
        src={article.image}
        alt={article.title}
        className="w-full h-64 object-cover rounded-md mb-4"
      />
      <h1 className="text-3xl font-bold mb-4">{article.title}</h1>
      <div className="flex flex-wrap gap-4 text-gray-600 mb-4">
        <span>
          <strong>Author:</strong> {article.author}
        </span>
        <span>
          <strong>Category:</strong> {article.category}
        </span>
        <span>
          <strong>Date:</strong> {article.date}
        </span>
      </div>
      <p className="text-lg leading-relaxed">{article.description}</p>
    </div>
  );
};

export default Details;
