export function ErrorMessage({ message }: { message: string }) {
    return <p role="alert" className="py-12 text-center text-white/80">{message}</p>
}