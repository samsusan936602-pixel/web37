import Link from "next/link";

export default function NotFound() {
  return (
    <div className="bg-[#F4F1EC] min-h-[70vh] flex items-center justify-center">
      <div className="text-center px-4">
        <p className="font-display font-bold text-8xl text-[#0D3B3B]">404</p>
        <h1 className="font-display font-bold text-2xl text-[#1A1A1A] mt-4 mb-2">
          Page Not Found
        </h1>
        <p className="text-gray-500 mb-8">
          The page you're looking for doesn't exist or has been moved.</p>
        <Link href="/" className="btn-primary inline-block">Back to Home</Link>
      </div>
    </div>
  );
}
