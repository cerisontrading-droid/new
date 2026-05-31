"use client";

export default function AdminPage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border px-6 py-4">
        <h1 className="text-2xl font-bold">Admin Dashboard</h1>
      </header>
      <main className="p-6">
        <div className="grid gap-6">
          <div className="rounded-lg border border-border bg-card p-6">
            <h2 className="text-lg font-semibold mb-4">Welcome to Christiano CMS</h2>
            <p className="text-muted-foreground mb-4">
              Manage your properties, pages, and content with AI-powered tools.
            </p>
            <ul className="space-y-2 text-sm">
              <li>✓ Page Builder</li>
              <li>✓ Property Management</li>
              <li>✓ Booking Integration</li>
              <li>✓ AI Content Generation</li>
            </ul>
          </div>
        </div>
      </main>
    </div>
  );
}
