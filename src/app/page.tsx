export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white dark:bg-gray-950">
      <div className="text-center space-y-4 px-4">
        <h1 className="text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
          Videotest
        </h1>
        <p className="text-lg text-gray-500 dark:text-gray-400">
          A clean Next.js starter — ready to build on.
        </p>
        <p className="text-sm text-gray-400 dark:text-gray-600">
          Deployed with{" "}
          <span className="font-medium text-gray-600 dark:text-gray-400">
            Vercel
          </span>
        </p>
      </div>
    </main>
  );
}
