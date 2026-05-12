import { Layout } from "@/components/Layout";
import { Skeleton } from "@/components/ui/skeleton";
import type { TabId } from "@/types";
import { useState } from "react";
import { Suspense, lazy } from "react";

const HomePage = lazy(() => import("@/pages/HomePage"));
const BrowsePage = lazy(() => import("@/pages/BrowsePage"));
const TrackerPage = lazy(() => import("@/pages/TrackerPage"));
const ProfilePage = lazy(() => import("@/pages/ProfilePage"));

function PageLoader() {
  return (
    <div className="p-4 space-y-3">
      <Skeleton className="h-48 w-full rounded-2xl" />
      <Skeleton className="h-24 w-full rounded-xl" />
      <Skeleton className="h-24 w-full rounded-xl" />
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("home");

  const renderPage = () => {
    switch (activeTab) {
      case "home":
        return <HomePage onNavigate={setActiveTab} />;
      case "browse":
        return <BrowsePage />;
      case "tracker":
        return <TrackerPage />;
      case "profile":
        return <ProfilePage onNavigate={setActiveTab} />;
      default:
        return <HomePage onNavigate={setActiveTab} />;
    }
  };

  return (
    <Layout activeTab={activeTab} onTabChange={setActiveTab}>
      <Suspense fallback={<PageLoader />}>{renderPage()}</Suspense>
    </Layout>
  );
}
