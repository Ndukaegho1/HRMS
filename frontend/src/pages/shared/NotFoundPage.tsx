import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center">
      <h1 className="text-2xl font-semibold text-slate-900">Page Not Found</h1>
      <p className="mt-2 text-slate-600">The page you requested does not exist.</p>
      <Link to="/login" className="mt-6 inline-block rounded-md bg-brand px-4 py-2 text-white">
        Go to Login
      </Link>
    </div>
  );
}
