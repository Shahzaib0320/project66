export default function Footer() {
  return (
    <footer className="bg-white border-t mt-16 py-6 text-center text-sm text-gray-500">
      © {new Date().getFullYear()} TaskBoard. Built with Next.js & Tailwind CSS.
    </footer>
  )
}
