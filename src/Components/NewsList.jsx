import { useNews } from "../assets/Context/NewsContext";
import NewsItem from "./NewsItem";

const NewsList = () => {
  const { news } = useNews();

  return (
    <div className="grid grid-cols-3 gap-4 p-4">
      {news.map((item) => (
        <NewsItem key={item.id} item={item} />
      ))}
    </div>
  );
};

export default NewsList;
