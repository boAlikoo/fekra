import { useState } from 'react'

// Shows a tidy "Photo coming soon" panel when the image file is missing.
export default function SmartImage({ src, alt, className = '', ...rest }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-[#e3e9f5] text-brand ${className}`}
      >
        <span lang="ar" dir="rtl" className="font-arabic text-4xl font-bold">
          فكرة
        </span>
        <span className="text-sm font-medium">Photo coming soon</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      className={`object-cover ${className}`}
      onError={() => setFailed(true)}
      {...rest}
    />
  )
}
