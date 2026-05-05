import { useState } from "react";
import { useNews } from "../assets/Context/NewsContext";

const NewsForm = () => {
  const { addNews } = useNews();

  const initialForm = {
    title: "",
    description: "",
    category: "",
    author: "",
    date: "",
    image: "",
  };

  const [form, setForm] = useState(initialForm);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addNews(form);
    setForm(initialForm);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="p-4 space-y-4 bg-white rounded shadow-sm text-black"
    >
      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="title">
          Title
        </label>
        <input
          id="title"
          name="title"
          value={form.title}
          onChange={handleChange}
          placeholder="Title"
          required
          className="input"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="category">
          Category
        </label>
        <input
          id="category"
          name="category"
          value={form.category}
          onChange={handleChange}
          placeholder="Category"
          required
          className="input"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="author">
          Author
        </label>
        <input
          id="author"
          name="author"
          value={form.author}
          onChange={handleChange}
          placeholder="Author"
          required
          className="input"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="date">
          Publication Date
        </label>
        <input
          id="date"
          name="date"
          type="date"
          value={form.date}
          onChange={handleChange}
          required
          className="input"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="image">
          Featured Image URL
        </label>
        <input
          id="image"
          name="image"
          value={form.image}
          onChange={handleChange}
          placeholder="Image URL"
          required
          className="input"
        />
      </div>

      <div>
        <label className="block text-sm font-medium mb-1" htmlFor="description">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          rows="4"
          required
          className="input"
        />
      </div>

      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Add News
      </button>
    </form>
  );
};

export default NewsForm;
