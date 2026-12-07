import { profile } from "@/content/profile";

export function Ticker() {
  const items = profile.tickerSkills;

  return (
    <div aria-label="Core capabilities" className="pb-6">
      <div className="wrap">
        <div className="pressed marquee-trough overflow-hidden rounded-full py-5">
          <div className="marquee-track">
            <div className="flex shrink-0 items-center">
              {items.map((skill) => (
                <span
                  key={`a-${skill}`}
                  className="font-display mx-7 text-[20px] font-bold whitespace-nowrap text-[var(--mu)] sm:text-[22px]"
                >
                  {skill}
                </span>
              ))}
            </div>
            <div className="flex shrink-0 items-center" aria-hidden="true">
              {items.map((skill) => (
                <span
                  key={`b-${skill}`}
                  className="font-display mx-7 text-[20px] font-bold whitespace-nowrap text-[var(--mu)] sm:text-[22px]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
