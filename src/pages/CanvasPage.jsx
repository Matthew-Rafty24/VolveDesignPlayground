export default function CanvasPage({ page }) {
  return (
    <div className="flex flex-col items-center justify-center min-h-full px-8 py-16 text-center">
      <div className="flex flex-col items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-gray-100 flex items-center justify-center mb-1">
          <svg
            className="w-5 h-5 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M12 4v16m8-8H4"
            />
          </svg>
        </div>
        <h2 className="text-base font-medium text-gray-700">{page.name}</h2>
        <p className="text-sm text-gray-400 max-w-xs">
          This is a blank canvas. Start adding components or paste your prototype code here.
        </p>
      </div>
    </div>
  )
}
