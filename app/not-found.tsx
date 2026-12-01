import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <style>{`
        @keyframes b {
          100% {
            background-position: 50% 0, 60% 50%;
          }
        }
      `}</style>

      <main
        className="grid min-h-screen w-full place-items-center px-4 py-8"
        style={{
          background:
            "repeating-radial-gradient(#000 0 0.0001%, #fff 0 0.0002%) 50% 0 / 2500px 2500px, repeating-conic-gradient(#000 0 0.0001%, #fff 0 0.0002%) 60% 60% / 2500px 2500px",
          backgroundBlendMode: "difference",
          animation: "b 0.2s infinite alternate",
        }}
      >
        <div className="w-full max-w-3xl px-8 py-12 text-center">
          <p className="m-0 text-9xl font-extrabold leading-none tracking-[-0.08em] text-white/50">
            404
          </p>

          <h1 className="mt-4 mb-3 text-3xl font-bold leading-2 text-black/50">
            Page not found
          </h1>

          <p className="mb-6 text-[1.05rem] leading-7 text-black/50">
            The page you are looking for does not exist or may have been moved.
          </p>

          <Link
            href="/"
            className="inline-block rounded-full bg-black/50 px-6 py-3 font-bold text-white/50 no-underline transition-all duration-200 hover:bg-black/70"
          >
            Go back home
          </Link>
        </div>
      </main>
    </>
  );
}
