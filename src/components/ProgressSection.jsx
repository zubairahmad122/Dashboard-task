import { memo, useState, useEffect } from 'react';
import useStore from '../store/useStore';
import { IMAGES, XP_CONFIG } from '../constants';

const ProgressSection = () => {
  const user = useStore((s) => s.user);
  const userLoading = useStore((s) => s.userLoading);
  const [animatedWidth, setAnimatedWidth] = useState(0);

  useEffect(() => {
    if (user) {
      const timer = setTimeout(() => setAnimatedWidth(XP_CONFIG.animatedWidth), XP_CONFIG.animationDelay);
      return () => clearTimeout(timer);
    }
  }, [user]);

  if (userLoading || !user) {
    return (
      <div className="w-full h-24 md:h-32 bg-linear-to-r from-[#D1E9FF] via-[#8BBDF9] to-[#0E69D0] rounded-[10px] animate-pulse" />
    );
  }

  return (
    <div className="w-full h-24 md:h-32 bg-linear-to-r from-[#D1E9FF] via-[#8BBDF9] to-[#0E69D0] rounded-[10px] flex items-center justify-between px-3 md:px-6 shrink-0">
      <img
        src={IMAGES.doc}
        className="w-16 md:w-35 h-auto object-contain"
        alt="Doctor"
      />

      <div className="flex-1 mx-2 md:mx-4 h-7 bg-white/40 rounded-full relative flex items-center px-1">
        <div
          className="h-5 bg-[#FCC063]/90 progress-striped rounded-full flex items-center pl-2 relative transition-all duration-1000 ease-out"
          style={{ width: `${animatedWidth}%` }}
        >
          <span className="text-[#0056D2] px-2 md:px-4 py-0.5 rounded-full bg-white text-[8px] md:text-[10px] font-bold shadow-sm whitespace-nowrap">
            {XP_CONFIG.milestones[0]}
          </span>

          <div className="absolute -top-10 -right-6 hidden sm:flex flex-col items-center">
            <div className="bg-white text-[#0056D2] px-3 py-1 rounded-lg text-[10px] font-black shadow-lg">
              {XP_CONFIG.milestones[1]}
            </div>
            <div className="bg-[#0056D2] w-5 h-5 rounded-full border-2 border-white flex items-center justify-center -mt-1 shadow-md">
              <i className="fas fa-chevron-down text-[8px] text-white" />
            </div>
          </div>
        </div>

        <span className="absolute right-4 md:right-6 text-gray-600 font-black text-xs md:text-sm opacity-60">
          {XP_CONFIG.milestones[2]}
        </span>
      </div>

      <img
        src={IMAGES.doctorLock}
        className="w-16 md:w-35 h-auto object-contain opacity-90"
        alt="Doctor Lock"
      />
    </div>
  );
};

export default memo(ProgressSection);
