import { useEffect, useRef, useState } from "react"
import { gsap } from "gsap"
import "./Promo.css"

const images = [
  "https://images.unsplash.com/photo-1555041469-a586c61ea9bc",
  "https://images.unsplash.com/photo-1540574163026-643ea20ade25"
]

export default function Promo() {
  const imgRef = useRef(null)
  const timerRef = useRef(null)
  const [index, setIndex] = useState(0)

  // preload ảnh
  useEffect(() => {
    images.forEach(src => {
      const img = new Image()
      img.src = src
    })
  }, [])

  // animation khi đổi ảnh
  useEffect(() => {
    if (!imgRef.current) return

    gsap.killTweensOf(imgRef.current)

    gsap.fromTo(
      imgRef.current,
      { opacity: 0, scale: 1.05 },
      { opacity: 1, scale: 1, duration: 0.8, ease: "power2.out" }
    )
  }, [index])

  // autoplay
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setIndex(i => (i + 1) % images.length)
    }, 4000)

    return () => clearInterval(timerRef.current)
  }, [])

  const goTo = (i) => {
    clearInterval(timerRef.current)
    setIndex(i)

    // restart autoplay
    timerRef.current = setInterval(() => {
      setIndex(j => (j + 1) % images.length)
    }, 4000)
  }

  return (
    <div className="promo-container">
      <div className="promo-grid">
        {/* Khung trái lớn */}
        <div className="promo-left">
          <img ref={imgRef} src={images[index]} className="promo-img" />
          <div className="promo-overlay"></div>

          <div onClick={() => goTo((index + 1) % images.length)} className="promo-next">
                  →
                </div>
                <div className="promo-dots">
                  {images.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => goTo(i)}
                      className={`
                        w-3 aspect-square rounded-full
                        transition-all duration-300
                        ${i === index 
                          ? "bg-white scale-40" 
                          : "bg-white/40 scale-80 hover:bg-white/70"
                        }
                      `}
                    />
                  ))}
                </div>
        </div>

        {/* Khung phải chia 2 */}
        <div className="promo-right">
          <div className="promo-right-top">
            <img
              src="https://images.unsplash.com/photo-1540574163026-643ea20ade25"
              className="promo-img"
            />
            <div className="promo-overlay"></div>
          </div>
          <div className="promo-right-bottom">
            <img
              src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc"
              className="promo-img"
            />
            <div className="promo-overlay"></div>
          </div>
        </div>
      </div>
    </div>
  );
}