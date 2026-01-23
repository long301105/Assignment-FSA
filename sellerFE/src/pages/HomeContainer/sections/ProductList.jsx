const ProductList = () => {
  return (
    <section className="bg-[#f5f5f5] py-5">
      <div className="max-w-[1200px] mx-auto px-2">
        {/* Header Tiêu đề chuẩn Shopee */}
        <div className="bg-white sticky top-0 z-10 shadow-sm border-b-2 border-orange-500 mb-3">
          <div className="text-orange-500 font-medium py-4 px-10 uppercase text-base text-center bg-white w-fit mx-auto relative">
            Gợi Ý Hôm Nay
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-orange-500"></div>
          </div>
        </div>

        {/* Grid: Ép đúng 6 item trên 1 hàng cho màn hình Desktop */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-2">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="bg-white shadow-sm hover:shadow-md hover:-translate-y-[1px] transition-all duration-100 cursor-pointer flex flex-col h-full border border-transparent hover:border-orange-500 relative group"
            >
              {/* 1. Ảnh sản phẩm - Ép tỉ lệ vuông 1:1 */}
              <div className="relative pt-[100%] overflow-hidden">
                <img
                  src={`https://picsum.photos/400/400?random=${i}`}
                  alt="Product"
                  className="absolute inset-0 w-full h-full object-cover"
                />
                
                {/* Overlay Nhãn (Yêu thích/Mall) */}
                <div className="absolute top-1 -left-1 bg-orange-600 text-white text-[10px] px-1 py-0.5 rounded-sm shadow-sm">
                  Yêu thích+
                </div>

                {/* Nhãn giảm giá góc phải */}
                <div className="absolute top-0 right-0 bg-[#ffe91f]/90 text-orange-600 text-[11px] font-bold p-1 flex flex-col items-center leading-none">
                  <span>20%</span>
                  <span className="text-white text-[9px] font-normal uppercase">Giảm</span>
                </div>
              </div>

              {/* 2. Nội dung thông tin - Ép theo Shopee */}
              <div className="p-2 flex flex-col flex-grow">
                {/* Tên sản phẩm - Giới hạn đúng 2 dòng */}
                <h3 className="text-xs text-gray-800 leading-relaxed h-8 overflow-hidden line-clamp-2 mb-1">
                  [Mã giảm giá 50k] Tên sản phẩm Shopee mẫu số {i + 1} cực chất lượng
                </h3>

                {/* Badge khuyến mãi */}
                <div className="flex gap-1 mb-2 h-4">
                  <span className="text-[9px] border border-orange-500 text-orange-500 px-1 rounded-sm">
                    Rẻ vô địch
                  </span>
                </div>

                {/* Giá và Đã bán - Căn đáy */}
                <div className="mt-auto">
                  <div className="flex justify-between items-center">
                    <div className="text-orange-600 truncate">
                      <span className="text-xs">₫</span>
                      <span className="text-lg">99.000</span>
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between mt-1">
                    {/* Thanh tiến trình hoặc Đã bán */}
                    <div className="text-[10px] text-gray-500">
                      Đã bán 1.5k
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Nút ẩn khi Hover (Tìm sản phẩm tương tự) */}
              <div className="absolute -bottom-9 left-0 right-0 bg-orange-500 text-white text-center py-2 text-sm z-20 opacity-0 group-hover:opacity-100 transition-opacity hidden lg:block border border-orange-500">
                 Tìm sản phẩm tương tự
              </div>
            </div>
          ))}
        </div>

        {/* Nút Xem thêm */}
        <div className="text-center mt-10">
          <button className="bg-white px-36 py-2.5 border border-gray-200 text-gray-600 hover:bg-gray-50 transition shadow-sm text-sm">
            Xem thêm
          </button>
        </div>
      </div>
    </section>
  );
};

export default ProductList;