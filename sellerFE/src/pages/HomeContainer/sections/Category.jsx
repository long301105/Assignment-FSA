const Category = () => {
  const categories = ["Electronics", "Books", "Clothing", "Accessories"]

  return (
    <section className="mb-16">
      <h2 className="text-2xl font-bold mb-6">Có thể Bạn Quan Tâm</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {categories.map((c) => (
          <div
            key={c}
            className="border rounded-xl p-6 text-center hover:shadow-lg hover:border-orange-500 transition cursor-pointer"
          >
            <div className="h-16 mb-4 bg-orange-100 rounded"></div>
            <p className="font-medium">{c}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Category
