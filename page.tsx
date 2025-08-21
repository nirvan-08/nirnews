import { Header } from "@/components/layout/header"
import NewsFeed from "@/components/microfrontends/news-feed"
import { ErrorBoundary } from "@/components/error-boundary"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 container mx-auto px-3 sm:px-4 py-4 sm:py-6 md:py-8 w-full max-w-7xl">
        <ErrorBoundary>
          <div className="w-full">
            <NewsFeed />
          </div>
        </ErrorBoundary>
      </main>
      {/* Footer can be added here in the future */}
    </div>
  )
}
