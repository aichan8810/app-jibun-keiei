import React from 'react'

export default function TextCard({ image, title, description, className = "" }) {
  return (
    <div className={`relative overflow-hidden rounded-lg shadow-md bg-white ${className}`}>
      {/* 画像部分 */}
      <div className="aspect-video w-full overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* テキスト部分 - 画像の左下に配置 */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
        <h3 className="text-white font-semibold text-lg mb-1">{title}</h3>
        {description && (
          <p className="text-white/90 text-sm line-clamp-2">{description}</p>
        )}
      </div>
    </div>
  )
}
