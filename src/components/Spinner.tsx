export function Spinner() {
    return (
        <div role="status" className="flex justify-center py-12">
            <span className="sr-only">Loading weather</span>
            <span className="h-8 w-8 animate-spin rounded-full border-4 border-white/30 border-t-sky-400" aria-hidden="true" />
        </div>
    )
}