export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">Christiano Property Management</h1>
        <p className="text-xl text-muted-foreground mb-8">
          AI-powered luxury property management platform
        </p>
        <a
          href="/admin"
          className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90"
        >
          Enter Admin
        </a>
      </div>
    </main>
  );
}
