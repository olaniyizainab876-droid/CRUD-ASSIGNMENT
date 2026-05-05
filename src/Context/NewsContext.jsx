import { createContext, useContext, useState } from "react";
import { getNews, saveNews } from "../Utils/Localstorage";
//it store news data and function so any componets
export const NewsContext = createContext();

export const NewsProvider = ({ children }) => {
  const [news, setNews] = useState(getNews());

  const addNews = (item) => {
    const updated = [...news, { ...item, id: Date.now() }];
    setNews(updated);
    saveNews(updated);
  };

  const deleteNews = (id) => {
    const updated = news.filter((n) => n.id !== id);
    setNews(updated);
    saveNews(updated);
  };

  const updateNews = (id, updateItem) => {
    const updated = news.map((n) => (n.id === id ? { ...updateItem, id } : n));
    setNews(updated);
    saveNews(updated);
  };

  return (
    <NewsContext.Provider value={{ news, addNews, deleteNews, updateNews }}>
      {children}
    </NewsContext.Provider>
  );
};

export const useNews = () => useContext(NewsContext);
