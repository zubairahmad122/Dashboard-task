import { memo } from 'react';
import useStore from '../store/useStore';
import { TEXT, SKELETON_COUNT, LEADERBOARD_STARS } from '../constants';

const rankStyles = {
  1: { borderColor: 'border-yellow-500', textColor: 'text-yellow-600' },
  2: { borderColor: 'border-gray-400', textColor: 'text-gray-500' },
  3: { borderColor: 'border-orange-400', textColor: 'text-orange-500' },
  4: { borderColor: 'border-orange-400', textColor: 'text-orange-500' },
};

const StarRating = ({ count }) => (
  <div className="flex text-[7px] text-yellow-500 mt-0.5 gap-0.5">
    {Array.from({ length: count }).map((_, i) => (
      <i key={i} className="fas fa-star" />
    ))}
  </div>
);




// card for leader board 
const LeaderboardCard = memo(({ user }) => {
  const isWinner = user.rank === 1;
  const style = rankStyles[user.rank] || rankStyles[4];
  const stars = LEADERBOARD_STARS[user.rank] ?? LEADERBOARD_STARS.default;

  return (
    <div className="bg-white rounded-[18px] py-3 px-4 md:px-6 flex items-center justify-between shadow-md shrink-0 transition-transform duration-200 hover:scale-98">
      <div className="flex items-center gap-2">
        <div
          className={`w-5 h-5 mr-1 md:mr-2 flex items-center justify-center rounded-full border ${style.borderColor} text-[10px] font-bold ${style.textColor}`}
        >
          {user.rank}
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          {isWinner ? (
            <div className="relative w-8 h-8 shrink-0">
              <div className="w-full h-full bg-[#3B82F6]/20 rounded-full border-2 border-white flex items-center justify-center overflow-hidden">
                <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center">
                  <i className="fas fa-crown text-white text-[8px]" />
                </div>
              </div>
              <div className="absolute -bottom-1 -left-1 -right-1 bg-red-500 text-white text-[5px] font-black py-0.5 rounded text-center uppercase">
                {TEXT.winner}
              </div>
            </div>
          ) : (
            <div
              className={`w-8 h-8 rounded-full border-[3px] ${
                user.rank === 2 ? 'border-slate-600' : 'border-[#F19C69]'
              } flex items-center justify-center shrink-0 bg-[#96A7FF]`}
            />
          )}

          <div>
            <p className="text-[12px] md:text-[14px] font-black text-gray-800">{user.name}</p>
            <StarRating count={stars} /> 
          </div>
        </div>
      </div>

      <span className="text-[11px] md:text-[12px] font-medium text-[#D0BD46]">
        {user.score}
      </span>
    </div>
  );
});

LeaderboardCard.displayName = 'LeaderboardCard';


// wrapper of the leaderboard card component
const Leaderboard = () => {
  const leaderboardUsers = useStore((s) => s.leaderboardUsers);
  const leaderboardLoading = useStore((s) => s.leaderboardLoading);
  const leaderboardError = useStore((s) => s.leaderboardError);
  const fetchLeaderboard = useStore((s) => s.fetchLeaderboard);

  if (leaderboardError) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-red-200 bg-red-50 p-6">
        <i className="fas fa-exclamation-circle text-3xl mb-2 text-red-400" />
        <p className="mb-3 text-sm text-red-600">{leaderboardError}</p>
        <button
          onClick={fetchLeaderboard}
          className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700"
        >
          <i className="fas fa-redo text-xs" />
          {TEXT.retry}
        </button>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col leaderboard-bg rounded-[30px] md:rounded-t-[40px] md:rounded-b-none p-5 md:p-7 items-center shrink-0 overflow-hidden">
      <div className="border border-[#F3A222] rounded-xl px-8 md:px-20 xl:px-28 py-2 mb-6 text-center shrink-0">
        <h2 className="text-lg md:text-3xl font-bold text-white tracking-widest uppercase">
          {TEXT.leaderboard}
        </h2>
      </div>

      <div className="w-full flex-1 space-y-3 overflow-y-auto pr-1 pb-4">
        {leaderboardLoading
          ? Array.from({ length: SKELETON_COUNT }).map((_, i) => (
              <div
                key={i}
                className="bg-white/80 rounded-[18px] py-3 px-6 animate-pulse h-14"
              />
            ))
          : leaderboardUsers.map((user) => (
              <LeaderboardCard key={user.id} user={user} />
            ))}
      </div>
    </div>
  );
};

export default memo(Leaderboard);
