import { useState } from "react";
import "./App.css";

function Header() {
  return (
    <div className="title">
      <h1>Matcha Luxury Gallery</h1>
      <p>Premium Japanese Matcha Collection</p>
    </div>
  );
}

function MatchaCard({ nama, deskripsi, harga, foto, kategori, index }) {
  return (
    <div
      className="matcha-card stagger"
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      <span className="category-badge">{kategori}</span>

      <div className="image-wrapper">
        <img src={foto} alt={nama} />
      </div>
      <div className="matcha-content">
        <h2>{nama}</h2>
        <p>{deskripsi}</p>
        <span className="price">{harga}</span>
      </div>
    </div>
  );
}

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const [filter, setFilter] = useState("All");
  const [preview, setPreview] = useState(null);

  const [menuMatcha, setMenuMatcha] = useState([
  {
    nama: "Matcha Latte Gold",
    deskripsi: "Creamy premium matcha with gold dust touch",
    harga: "Rp 28.000",
    kategori: "Hot",
    foto: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?q=80&w=871&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    nama: "Iced Matcha Emerald",
    deskripsi: "Refreshing iced matcha with vibrant green",
    harga: "Rp 30.000",
    kategori: "Iced",
    foto: "https://plus.unsplash.com/premium_photo-1663853489900-3f24ea776dea?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"

  },
  {
    nama: "Ceremonial Matcha",
    deskripsi: "Authentic Japanese ceremonial grade matcha",
    harga: "Rp 45.000",
    kategori: "Iced",
    foto: "https://images.unsplash.com/photo-1631308491952-040f80133535?q=80&w=385&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    nama: "Matcha Cream Latte",
    deskripsi: "Smooth matcha with fresh cream foam",
    harga: "Rp 32.000",
    kategori: "Hot",
    foto: "https://plus.unsplash.com/premium_photo-1694434865473-7a032b213b5e?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    nama: "Iced Matcha Milk",
    deskripsi: "Cold creamy matcha milk",
    harga: "Rp 29.000",
    kategori: "Iced",
    foto: "https://images.unsplash.com/photo-1631679263367-9095fca628de?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    nama: "Matcha Cheesecake",
    deskripsi: "Luxury matcha cheesecake dessert",
    harga: "Rp 40.000",
    kategori: "Dessert",
    foto: "https://images.unsplash.com/photo-1592234299315-68a475421413?q=80&w=386&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    nama: "Matcha Tiramisu",
    deskripsi: "Japanese-style matcha tiramisu",
    harga: "Rp 42.000",
    kategori: "Dessert",
    foto: "https://images.unsplash.com/photo-1759324351433-c5a1063f8ac6?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    nama: "Luxury Matcha Parfait",
    deskripsi: "Layered matcha dessert with cream & red bean",
    harga: "Rp 45.000",
    kategori: "Dessert",
    foto: "https://images.unsplash.com/photo-1627308592778-290a1ec030da?q=80&w=435&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
]);


  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;

    const newItem = {
      nama: form.nama.value,
      deskripsi: form.deskripsi.value,
      harga: form.harga.value,
      kategori: form.kategori.value,
      foto: preview,
    };

    setMenuMatcha([...menuMatcha, newItem]);
    setShowModal(false);
    setPreview(null);
    form.reset();
  };

  const filteredMenu =
    filter === "All"
      ? menuMatcha
      : menuMatcha.filter((item) => item.kategori === filter);

  return (
    <>
      <Header />

      {/* FILTER BAR */}
      <div className="filter-bar">
        {["All", "Hot", "Iced", "Dessert"].map((cat) => (
          <button
            key={cat}
            className={`filter-btn ${filter === cat ? "active" : ""}`}
            onClick={() => setFilter(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ADD MATCHA */}
      <div className="add-bar">
        <button className="btn-add-matcha" onClick={() => setShowModal(true)}>
          + Add Matcha
        </button>
      </div>

      {/* GALLERY */}
      <div className="gallery-container">
        {filteredMenu.map((item, idx) => (
          <MatchaCard key={idx} index={idx} {...item} />
        ))}
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal luxury">
            <h3>Add Matcha Menu</h3>
            <form onSubmit={handleSubmit}>
              <input name="nama" placeholder="Matcha Name" required />
              <input name="deskripsi" placeholder="Description" required />
              <input name="harga" placeholder="Price (Rp)" required />

              <select name="kategori" required>
                <option value="">-- Category --</option>
                <option value="Hot">Hot</option>
                <option value="Iced">Iced</option>
                <option value="Dessert">Dessert</option>
              </select>

              <input type="file" accept="image/*" onChange={handleImageChange} />

              {preview && (
                <img src={preview} alt="Preview" className="preview-img" />
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn-cancel"
                  onClick={() => setShowModal(false)}
                >
                  Cancel
                </button>
                <button type="submit" className="btn-save-lux">
                  Save Matcha
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
