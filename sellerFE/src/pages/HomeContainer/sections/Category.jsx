import "./Category.css"

const Category = ({ onSelectCategory }) => {
  const categories = [
    {id: 4, name: "Mỹ Phẩm", img: "ef1f336ecc6f97b790d5aae9916dcb72@resize_w320_nl.webp" },
    {id: 2,name: "Quần ", img: "istockphoto-665067184-170667a.jpg" },
    {id: 3,name: "Sách", img: "36013311815c55d303b0e6c62d6a8139@resize_w320_nl.webp" },
    {id: 5, name: "Công Nghệ", img: "c3f3edfaa9f6dafc4825b77d8449999d@resize_w320_nl.webp" },
    {id: 1,name: "Áo ", img: "687f3967b7c2fe6a134a2c11894eea4b@resize_w320_nl.webp" },
    {id: 6,name: "Đồ Ăn ", img: "24b194a695ea59d384768b7b471d563f@resize_w320_nl.webp" },
    {id: 7,name: "Kính ", img: "sunglasses-glasses-icon-vector-illustration-260nw-1670285131.webp" },
    {id: 8,name: "Voucher", img: "b0f78c3136d2d78d49af71dd1c3f38c1@resize_w320_nl.webp" },
    {id: 9,name: "Đồ Gia Dùng ", img: "7abfbfee3c4844652b4a8245e473d857@resize_w320_nl (1).webp" },
    {id: 10,name: "Giày Da ", img: "74ca517e1fa74dc4d974e5d03c3139de@resize_w320_nl.webp" },
  ]

  return (
    <section className="category-section">
      <h2 className="category-title">Có thể Bạn Quan Tâm</h2>

      <div className="category-grid">
        {categories.map((c, index) => (
          <div
            key={index}
            className="category-item"
            onClick={() => {
              console.log("CLICK:", c)
              onSelectCategory(c)
            }}
          >
            <div className="category-image">
              <img src={c.img} alt={c.name} />
            </div>
            <p className="category-name">{c.name}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Category
