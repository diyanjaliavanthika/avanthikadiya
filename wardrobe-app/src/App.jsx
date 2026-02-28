import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [wardrobe, setWardrobe] = useState(
    JSON.parse(localStorage.getItem("wardrobe")) || []
  );
  const [form, setForm] = useState({
    name: "",
    color: "",
    category: "shirt",
    season: "all",
    occasion: "casual",
    image: null,
  });
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("");
  const [suggestion, setSuggestion] = useState([]);

  useEffect(() => {
    localStorage.setItem("wardrobe", JSON.stringify(wardrobe));
  }, [wardrobe]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const addClothes = () => {
    if (!form.name || !form.color || !form.image) {
      alert("Fill all fields and select an image");
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      const newItem = { ...form, image: e.target.result };
      setWardrobe((prev) => [...prev, newItem]);
      setForm({
        name: "",
        color: "",
        category: "shirt",
        season: "all",
        occasion: "casual",
        image: null,
      });
      document.getElementById("image").value = null;
    };
    reader.readAsDataURL(form.image);
  };

  // DELETE FUNCTION
  const deleteItem = (index) => {
    const updatedWardrobe = [...wardrobe];
    updatedWardrobe.splice(index, 1);
    setWardrobe(updatedWardrobe);
  };

  const filteredWardrobe = wardrobe.filter((item) => {
    return (
      (!filterCategory || item.category === filterCategory) &&
      (!search || item.name.toLowerCase().includes(search.toLowerCase()))
    );
  });

  const suggestOutfit = () => {
    if (!wardrobe.length) return alert("Add clothes first!");
    const categories = ["shirt", "pants", "shoes"];
    const outfit = categories
      .map((cat) => {
        const options = wardrobe.filter((i) => i.category === cat);
        return options.length ? options[Math.floor(Math.random() * options.length)] : null;
      })
      .filter(Boolean);
    setSuggestion(outfit);
  };

  return (
    <div className="app">
      <h1>Wardrobe Analyzer</h1>

      <div className="section">
        <h2>Add Clothes</h2>
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          type="text"
          name="color"
          placeholder="Color"
          value={form.color}
          onChange={handleChange}
        />
        <select name="category" value={form.category} onChange={handleChange}>
          <option value="shirt">Shirt</option>
          <option value="pants">Pants</option>
          <option value="shoes">Shoes</option>
        </select>
        <select name="season" value={form.season} onChange={handleChange}>
          <option value="summer">Summer</option>
          <option value="winter">Winter</option>
          <option value="all">All</option>
        </select>
        <select name="occasion" value={form.occasion} onChange={handleChange}>
          <option value="casual">Casual</option>
          <option value="work">Work</option>
          <option value="party">Party</option>
        </select>
        <input type="file" id="image" name="image" onChange={handleChange} />
        <button onClick={addClothes}>Add</button>
      </div>

      <div className="section">
        <h2>Filter & Search</h2>
        <input
          type="text"
          placeholder="Search by name"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
          <option value="">All Categories</option>
          <option value="shirt">Shirt</option>
          <option value="pants">Pants</option>
          <option value="shoes">Shoes</option>
        </select>
      </div>

      <div className="section">
        <h2>Suggested Outfit</h2>
        <button onClick={suggestOutfit}>Suggest Outfit</button>
        <div className="grid">
          {suggestion.map((item, idx) => (
            <div className="item" key={idx}>
              <img src={item.image} alt={item.name} />
              <p>{item.name}</p>
              <p>{item.color}</p>
              <p>{item.category}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="section">
        <h2>Your Wardrobe</h2>
        <div className="grid">
          {filteredWardrobe.map((item, idx) => (
            <div className="item" key={idx}>
              <img src={item.image} alt={item.name} />
              <p>{item.name}</p>
              <p>{item.color}</p>
              <p>{item.category}</p>
              <button className="delete-btn" onClick={() => deleteItem(idx)}>Delete</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;