import React, { useMemo, useState } from 'react'
import './App.css'

const Explore = () => {
  const [modalImg, setModalImg] = useState(null)
  
  const fallbackSvg = "<svg xmlns='http://www.w3.org/2000/svg' width='900' height='900'><rect width='100%' height='100%' fill='#eeeeee'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='#aaaaaa' font-family='-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif' font-size='36'>Image</text></svg>"
  const fallbackImg = `data:image/svg+xml;utf8,${encodeURIComponent(fallbackSvg)}`

  const randomInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min
  const formatCount = (n) => {
    if (n >= 1000000) return `${(n / 1000000).toFixed(n % 1000000 === 0 ? 0 : 1)}m`
    if (n >= 1000) return `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}k`
    return `${n}`
  }

  const items = useMemo(() => [
    { type: 'image', url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'video', url: 'https://media.w3.org/2010/05/sintel/trailer_hd.mp4', poster: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'video', url: 'https://media.w3.org/2010/05/bunny/trailer.mp4', poster: 'https://images.unsplash.com/photo-1517816743773-6e0fd518b4a6?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1610088441520-4352457e7095?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'video', url: 'https://interactive-examples.mdn.mozilla.org/media/cc0-videos/flower.mp4', poster: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1520975922284-9e0ce8273f2b?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1540202404-c2f9a3c4a27f?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1500048993953-d23a436266cf?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1499084732479-de2c02d45fc4?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1543269865-cbf427effbad?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1496307042754-b4aa456c4a2d?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1470770903676-69b98201ea1c?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1481277542470-605612bd2d61?w=900&h=900&auto=format&fit=crop&q=80' },
    { type: 'image', url: 'https://images.unsplash.com/photo-1481833761820-0509d3217039?w=900&h=900&auto=format&fit=crop&q=80' },
  ].map((it, i) => ({
    ...it,
    id: i,
    likes: randomInt(120, 8200),
    comments: randomInt(5, 680),
  })), [])

  return (
    <div className="explore-page">
      <div className="explore-grid">
        {items.map((item, index) => {
          const isLarge = index % 8 === 0
          const key = `${item.type}-${item.url}-${index}`
          return (
            <div
              key={key}
              className={`explore-item ${isLarge ? 'large' : ''}`}
              onClick={() => item.type === 'image' ? setModalImg(item.url) : null}
              title={item.type === 'video' ? 'Autoplay video' : 'Open'}
            >
              {item.type === 'video' ? (
                <video
                  src={item.url}
                  poster={item.poster || fallbackImg}
                  muted
                  loop
                  autoPlay
                  playsInline
                  preload="metadata"
                />
              ) : (
                <img
                  src={item.url}
                  alt="explore"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  decoding="async"
                  crossOrigin="anonymous"
                  onError={(e) => {
                    const img = e.currentTarget
                    const retry = Number(img.dataset.retry || 0)
                    if (retry === 0) {
                      img.dataset.retry = '1'
                      img.src = `https://picsum.photos/seed/explore-${index}/900`
                    } else if (retry === 1) {
                      img.dataset.retry = '2'
                      img.src = fallbackImg
                    }
                  }}
                />
              )}
              <div className="explore-overlay">
                <span className="explore-meta">
                  <svg width="22" height="22" fill="#fff" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                  {formatCount(item.likes)}
                </span>
                <span className="explore-meta">
                  <svg width="22" height="22" fill="#fff" viewBox="0 0 24 24"><path d="M21 6.5a2.5 2.5 0 0 0-2.5-2.5h-13A2.5 2.5 0 0 0 3 6.5v11A2.5 2.5 0 0 0 5.5 20H19l2 2V6.5z"/></svg>
                  {formatCount(item.comments)}
                </span>
              </div>
            </div>
          )
        })}
      </div>

      {modalImg && (
        <div className="profile-modal" onClick={() => setModalImg(null)}>
          <div className="profile-modal-content" onClick={e => e.stopPropagation()}>
            <img src={modalImg} alt="modal" style={{ maxWidth: '90vw', maxHeight: '80vh', borderRadius: 12 }} />
            <button className="profile-modal-close" onClick={() => setModalImg(null)}>&times;</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default Explore


