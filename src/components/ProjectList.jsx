import { memo } from 'react';
import useStore from '../store/useStore';
import { IMAGES, TEXT, SKELETON_COUNT } from '../constants';

const ProjectCard = memo(({ project, isSelected, onSelect }) => (
  <button
    onClick={() => onSelect(project)}
    className={`w-full bg-[#99999926] p-5 rounded-[13px] border border-gray-100 shrink-0 text-left transition-all duration-200 hover:shadow-md active:scale-[0.98] ${
      isSelected ? 'ring-2 ring-[#0088CC]/40 scale-98 shadow-md' : ''
    }`}
  >
    <div className="flex items-center gap-3 mb-1">
      <img
        src={IMAGES.adminIcon}
        className="w-8 h-8 rounded-full object-cover border-2 border-[#0088CC]/20"
        alt="Admin Icon"
      />
      <h3 className="text-[16px] md:text-[18px] font-black text-[#0088CC]">
        {project.title}
      </h3>
    </div>
    <p className="text-[12px] text-gray-400 font-bold leading-tight">
      {project.description}
    </p>
  </button>
));

ProjectCard.displayName = 'ProjectCard';

const ProjectList = () => {
  const projects = useStore((s) => s.projects);
  const selectedProject = useStore((s) => s.selectedProject);
  const projectsLoading = useStore((s) => s.projectsLoading);
  const projectsError = useStore((s) => s.projectsError);
  const selectProject = useStore((s) => s.selectProject);
  const fetchProjects = useStore((s) => s.fetchProjects);

  if (projectsError) {
    return (
      <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-red-200 bg-red-50 p-6">
        <i className="fas fa-exclamation-circle text-3xl mb-2 text-red-400" />
        <p className="mb-3 text-sm text-red-600">{projectsError}</p>
        <button
          onClick={fetchProjects}
          className="flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-red-700"
        >
          <i className="fas fa-redo text-xs" />
          {TEXT.retry}
        </button>
      </div>
    );
  }

  return (
    <div className="flex h-full flex-col">
      <div className="flex-1 overflow-y-auto pr-4 md:pr-10 custom-scrollbar space-y-3">
        {projectsLoading
          ? Array.from({ length: SKELETON_COUNT }).map((_, i) => (
              <div
                key={i}
                className="bg-[#99999926] p-5 rounded-[13px] border border-gray-100 animate-pulse"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-gray-200" />
                  <div className="h-5 w-40 rounded bg-gray-200" />
                </div>
                <div className="h-3 w-full rounded bg-gray-200 mb-1" />
                <div className="h-3 w-2/3 rounded bg-gray-200" />
              </div>
            ))
          : projects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                isSelected={selectedProject?.id === project.id}
                onSelect={selectProject}
              />
            ))}
      </div>
    </div>
  );
};

export default memo(ProjectList);
