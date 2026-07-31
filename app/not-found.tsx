export default function NotFound() {
  return (
    <div className="my-auto text-center">
      <div className="max-w-md space-y-4 mx-auto">
        <h1 className="text-xl font-semibold tracking-wider text-[#223ebb] uppercase">
          Error 404
        </h1>
        <h1 className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
          Page Not Found
        </h1>
        <p className="text-base leading-7 text-slate-600">
          The page you are looking for does not exist or has been moved.
        </p>
      </div>
    </div>
  );
}