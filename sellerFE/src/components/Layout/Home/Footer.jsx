const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 mt-20">
      <div className="max-w-7xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        
        <div>
          <h3 className="text-white font-semibold mb-3">Small Store</h3>
          <p className="text-sm">
            Hệ thống quản lý sản phẩm cho cửa hàng nhỏ.
          </p>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Liên kết</h3>
          <ul className="space-y-2 text-sm">
            <li>Trang chủ</li>
            <li>Sản phẩm</li>
            <li>Danh mục</li>
            <li>Liên hệ</li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-3">Liên hệ</h3>
          <p className="text-sm">Email: support@store.com</p>
          <p className="text-sm">Hotline: 0909 000 000</p>
        </div>

      </div>

      <div className="text-center text-xs text-gray-500 py-4 border-t border-gray-700">
        © 2026 Small Store. All rights reserved.
      </div>
    </footer>
  )
}

export default Footer
