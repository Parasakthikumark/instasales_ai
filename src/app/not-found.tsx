import Link from "next/link";
import { GradientButton } from "@/components/shared/GradientButton";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-dark-bg px-4">
      <div className="text-center">
        <h1 className="text-8xl font-bold gradient-text mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-white mb-2">Page not found</h2>
        <p className="text-dark-muted mb-8 max-w-md">The page you&apos;re looking for doesn&apos;t exist or has been moved.</p>
        <Link href="/"><GradientButton>Back to Home</GradientButton></Link>
      </div>
    </div>
  );
}
