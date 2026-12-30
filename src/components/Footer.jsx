export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white">
      <div className="wrap flex flex-col gap-6 py-12 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-3xl font-extrabold">
            Fekra <span lang="ar" className="ml-2 font-arabic font-bold text-sun">فكرة</span>
          </p>
          <p className="mt-2 font-serif text-lg">Learn • Grow • Belong</p>
        </div>
        <p className="text-sm">© {new Date().getFullYear()} Fekra, Lebanon</p>
      </div>
    </footer>
  )
}
