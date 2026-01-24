// Category.jsx
import "./Category.css";

const Category = () => {
  const categories = [
    {
      name: "Mỹ Phẩm",
      img: "ef1f336ecc6f97b790d5aae9916dcb72@resize_w320_nl.webp"
    },
    {
      name: "Quần Áo",
      img: "687f3967b7c2fe6a134a2c11894eea4b@resize_w320_nl.webp"
    },
    {
      name: "Đồ Gia Dụng",
      img: "7abfbfee3c4844652b4a8245e473d857@resize_w320_nl.webp"
    },
    {
      name: "Đồ Điện",
      img: "978b9e4cb61c611aaaf58664fae133c5@resize_w320_nl.webp"
    },
    {
      name: "Đồ Điện",
      img: "978b9e4cb61c611aaaf58664fae133c5@resize_w320_nl.webp"
    },
    {
      name: "Đồ Điện",
      img: "978b9e4cb61c611aaaf58664fae133c5@resize_w320_nl.webp"
    },
    {
      name: "Đồ Điện",
      img: "978b9e4cb61c611aaaf58664fae133c5@resize_w320_nl.webp"
    },
    {
      name: "Đồ Điện",
      img: "978b9e4cb61c611aaaf58664fae133c5@resize_w320_nl.webp"
    },
    {
      name: "Đồ Điện",
      img: "978b9e4cb61c611aaaf58664fae133c5@resize_w320_nl.webp"
    },
    {
      name: "Đồ Điện",
      img: "978b9e4cb61c611aaaf58664fae133c5@resize_w320_nl.webp"
    }
  ];

  return (
    <section className="category-section">
      <h2 className="category-title">Có thể Bạn Quan Tâm</h2>

      <div className="category-grid">
        {categories.map((c) => (
          <div key={c.name} className="category-item">
            <div className="category-image">
              <img src={c.img} alt={c.name} />
            </div>
            <p className="category-name">{c.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Category;
