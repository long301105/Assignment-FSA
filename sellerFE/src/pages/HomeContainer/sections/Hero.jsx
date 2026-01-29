// import { useEffect, useRef } from "react"
// import { gsap } from "gsap"

// const Hero = () => {
//   const textRef = useRef(null)
//   const imgRef = useRef(null)

//   useEffect(() => {
//     gsap.from(textRef.current, {
//       y: 30,
//       opacity: 0,
//       duration: 0.8
//     })
//     gsap.from(imgRef.current, {
//       y: 30,
//       opacity: 0,
//       duration: 0.8,
//       delay: 0.2
//     })
//   }, [])

//   return (
//     <section className="bg-orange-50">
//       <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        
//         {/* TEXT */}
//         <div ref={textRef}>
//           <h1 className="text-4xl font-bold mb-4">
//             Quản lý & bán hàng <br />
//             <span className="text-orange-500">dễ dàng hơn</span>
//           </h1>

//           <p className="text-gray-600 mb-6">
//             Giải pháp quản lý danh mục và sản phẩm cho cửa hàng nhỏ.
//           </p>

//           <button className="bg-orange-500 text-white px-6 py-3 rounded hover:bg-orange-600 transition">
//             Xem sản phẩm
//           </button>
//         </div>

//         {/* IMAGE */}
//         <div ref={imgRef} className="h-64 bg-orange-200 rounded-xl flex items-center justify-center">
//           Hero Image
//         </div>
//       </div>
//     </section>
//   )
// }

// export default Hero
