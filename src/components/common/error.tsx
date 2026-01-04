import Link from "next/link";

interface ErrorPageProps {
  title?: string;
  message?: string;
  retry?: () => void;
}

export function ErrorPage({
  title = "Something went wrong",
  message = "An unexpected error occurred. Please try again.",
  retry,
}: ErrorPageProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-8">
      <div className="text-center space-y-4">
        <div className="text-6xl">😕</div>
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="text-gray-600 dark:text-gray-400 max-w-md">{message}</p>
        <div className="flex gap-4 justify-center">
          {retry && (
            <button
              onClick={retry}
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Try Again
            </button>
          )}
          <Link
            href="/"
            className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
