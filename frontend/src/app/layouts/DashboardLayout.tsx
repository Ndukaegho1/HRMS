import { Outlet } from "react-router-dom";
import Header from "../../components/layout/Header";
import PageContainer from "../../components/layout/PageContainer";
import Sidebar from "../../components/layout/Sidebar";

export function DashboardLayout() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <div className="flex min-h-screen">
        <Sidebar />

        <div className="flex min-w-0 flex-1 flex-col">
          <Header />
          <main className="flex-1">
            <PageContainer>
              <Outlet />
            </PageContainer>
          </main>
        </div>
      </div>
    </div>
  );
}

export default DashboardLayout;
