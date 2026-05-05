const KEY = "news";

export const saveNews = (news) => {
  localStorage.setItem(KEY, JSON.stringify(news));
};

export const getNews = () => {
  const data = localStorage.getItem(KEY);
  return data ? JSON.parse(data) : [];
};

export const deleteNewsFromStorage = (id) => {
  const news = getNews();
  const updated = news.filter((item) => item.id !== id);
  saveNews(updated);
};

export const updateNewsInStorage = (updatedArticle) => {
  const news = getNews();

  const updated = news.map((item) =>
    item.id === updatedArticle.id ? updatedArticle : item,
  );

  saveNews(updated);
};
