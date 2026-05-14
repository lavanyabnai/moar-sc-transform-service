import { Projects } from "./projects";
import { Navigation } from "./navigation";
import { Navigation2 } from "./navigation2";

export const Sidebar = () => {
  return (
    <aside className="px-3 py-4 h-full bg-neutral-100 w-full flex flex-col gap-5">
      <div>
        <p className="text-[11px] uppercase tracking-widest text-neutral-400 font-semibold px-2 mb-1">
          Workspace
        </p>
        <Projects />
      </div>
      <div>
        <p className="text-[11px] uppercase tracking-widest text-neutral-400 font-semibold px-2 mb-1">
          RunwayOS
        </p>
        <Navigation />
      </div>
      <div>
        <p className="text-[11px] uppercase tracking-widest text-neutral-400 font-semibold px-2 mb-1">
          More
        </p>
        <Navigation2 />
      </div>
    </aside>
  );
};
