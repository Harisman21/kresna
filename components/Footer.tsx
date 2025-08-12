export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-6">
      <div className="container mx-auto px-4 text-center">
        <p className="text-sm">&copy; {new Date().getFullYear()} PT Kresna Teknologi. All rights reserved.</p>
        <p className="text-xs mt-2">Designed with ❤️ using Next.js & Tailwind CSS</p>
      </div>
    </footer>
  );
}
