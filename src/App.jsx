import { useEffect, lazy, Suspense } from 'react';
import useStore from './store/useStore';
import Sidebar from './components/Sidebar';
import ProgressSection from './components/ProgressSection';
import { IMAGES, TEXT, SCORE_BADGE } from './constants';

const ProjectList = lazy(() => import('./components/ProjectList'));
const Leaderboard = lazy(() => import('./components/Leaderboard'));

const PanelSkeleton = () => (
  <div className="animate-pulse rounded-2xl bg-white/50 p-6 h-full" />
);

function App() {
  const fetchUser = useStore((s) => s.fetchUser);
  const fetchProjects = useStore((s) => s.fetchProjects);
  const fetchLeaderboard = useStore((s) => s.fetchLeaderboard);
  const user = useStore((s) => s.user);
  const userLoading = useStore((s) => s.userLoading);
  const setMobileSidebarOpen = useStore((s) => s.setMobileSidebarOpen);

  useEffect(() => {
    fetchUser();
    fetchProjects();
    fetchLeaderboard();
  }, [fetchUser, fetchProjects, fetchLeaderboard]);

  return (
    <section className="flex flex-col h-screen max-h-screen w-full overflow-hidden bg-white">

      

      {/* top bar  */}
      <div className="flex w-full px-4 lg:px-6 py-4 lg:py-7 bg-white items-center shrink-0 gap-3">
        <button
          onClick={() => setMobileSidebarOpen(true)}
          className="lg:hidden w-10 h-10 bg-[#0056D2] rounded-full flex items-center justify-center shadow-md shrink-0 active:scale-90 transition-transform"
        >
          <i className="fas fa-bars text-white text-sm" />
        </button>

        <img
          src={IMAGES.logo}
          className="h-10 lg:h-17.5 w-auto max-w-32 lg:max-w-52 object-contain lg:block hidden"
          alt="Logo"
        />

        <header className="flex flex-1 gap-4 lg:gap-10 lg:pl-22.5 px-2 lg:px-4 items-center">
          <div className="min-w-0">
            {userLoading || !user ? (
              <>
                <div className="h-6 w-36 lg:w-48 animate-pulse rounded bg-gray-200" />
                <div className="mt-1 h-4 w-44 lg:w-56 animate-pulse rounded bg-gray-100 hidden sm:block" />
              </>
            ) : (
              <>
                <h1 className="text-lg lg:text-[26px] font-bold text-[#2D3154] leading-tight truncate">
                  {TEXT.greeting(user.name)}
                </h1>
                <p className="text-[#A0AEC0] font-normal text-[13px] lg:text-[15px] hidden sm:block">
                  {TEXT.subtitle}
                </p>
              </>
            )}
          </div>

          <div className="relative hidden md:flex items-center justify-end h-14 w-60 shrink-0">
            <div className="absolute right-0 shadow-xl w-45 h-12 bg-[#1C58F2] rounded-full" />
            <div className="absolute left-10 w-45 h-10 bg-[#FBBF24] rounded-full gold-glow flex items-center justify-center z-10">
              <span className="text-[28px] pl-16 font-black text-[#1A202C]">{SCORE_BADGE}</span>
              <img src={IMAGES.headlogo} className="pl-5 w-16" alt="" />
            </div>
          </div>
        </header>

        <img
          src={IMAGES.avatar}
          className="w-10 h-10 lg:w-20 lg:h-20 rounded-full object-cover shrink-0"
          alt="Profile"
        />
      </div>


{/* main dashboard layout */}
      <main className="flex-1 flex flex-row overflow-hidden min-w-0">
        <Sidebar />

        <div className="flex-1 flex flex-col px-4 lg:px-10 z-10 overflow-y-auto lg:overflow-y-hidden">
          <div className="mb-4 shrink-0 animate-fade-in">
            <ProgressSection />
          </div>

          <div className="flex flex-col mt-1 lg:flex-row gap-4 lg:gap-10 lg:flex-1 lg:overflow-y-hidden pb-6 lg:pb-0 animate-slide-up">
            <div className="min-h-70 lg:min-h-0 lg:flex-[1.5] flex flex-col overflow-y-hidden">
              <Suspense fallback={<PanelSkeleton />}>
                <ProjectList /> 
              </Suspense>
            </div>

            <div className="min-h-100 lg:min-h-0 lg:flex-1 flex flex-col">
              <Suspense fallback={<PanelSkeleton />}>
                <Leaderboard />
              </Suspense>
            </div>
          </div>
        </div>
      </main>


    </section>
  );
}

export default App;
