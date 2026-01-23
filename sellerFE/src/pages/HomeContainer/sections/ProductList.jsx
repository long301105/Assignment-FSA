const ProductList = () => {
  return (
    <section>
      <h2 className="text-2xl font-bold mb-6">Sản phẩm nổi bật</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="border rounded-xl p-4 hover:shadow-lg transition"
          >
            <div className="h-40 bg-gray-100 rounded mb-4"></div>
            <h3 className="font-medium mb-1">Product Name</h3>
            <p className="text-orange-500 font-bold">$99</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default ProductList
