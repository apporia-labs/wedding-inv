import Image from "next/image";
import { SectionScene } from "@/components/invitation/SectionScene";
import type { InvitationConfig } from "@/types/invitation";
import type { ThemeConfig } from "@/themes/types";

const PROGRAM_TITLE = "Düğün Akışı";

const PROGRAM_ICON_MAP = {
  welcome: "welcome",
  ceremony: "ceremony",
  photos: "photos",
  dinner: "dinner",
  cake: "cake",
  dance: "dance",
} as const;

type ProgramIconName = keyof typeof PROGRAM_ICON_MAP;

export function ProgramSection({
  invitation,
  theme,
}: {
  invitation: InvitationConfig;
  theme: ThemeConfig;
}) {
  if (!invitation.program || invitation.program.length === 0) return null;

  const variant = theme.sectionVariants?.program ?? "stacked";

  const programItems = invitation.program.map((item) => {
    const iconName: ProgramIconName = item.icon ?? "ceremony";

    return {
      ...item,
      iconName,
      iconSrc: `${theme.assets.iconSet}${PROGRAM_ICON_MAP[iconName]}.svg`,
    };
  });

  return (
    <section className="inv-section" data-section="program">
      <div className="inv-section-heading">
        <span>Akış</span>
        <h2>{PROGRAM_TITLE}</h2>
      </div>

      {variant === "constellation" ? (
        <div className="inv-program-constellation">
          {programItems.map((item, index) => {
            const isLeft = index % 2 === 0;
            const isLast = index === programItems.length - 1;
            
            return (
              <article
                className={`inv-program-constellation__entry inv-program-constellation__entry--${
                  isLeft ? "left" : "right"
                }`}
                key={`${item.time}-${item.title}`}
              >
                <div className="inv-program-constellation__content">
                  <time>{item.time}</time>
                  <h3>{item.title}</h3>
                  {item.description && <p>{item.description}</p>}
                </div>
                
                <div className="inv-program-constellation__node">
                  <div className="inv-program-constellation__icon" data-icon={item.iconName}>
                    <Image alt="" height={64} src={item.iconSrc} unoptimized width={64} />
                  </div>
                  
                  {!isLast && (
                    <div className="inv-program-constellation__connector">
                      <svg preserveAspectRatio="none" viewBox="0 0 100 100" width="100%" height="100%">
                        <path 
                          d={isLeft ? "M100,0 L0,100" : "M0,0 L100,100"} 
                          stroke="var(--inv-accent)" 
                          strokeWidth="2" 
                          strokeDasharray="4 6"
                          fill="none"
                          vectorEffect="non-scaling-stroke"
                          opacity="0.5"
                        />
                        <circle cx={isLeft ? 0 : 100} cy="100" r="2.5" fill="var(--inv-accent)">
                           <animate attributeName="opacity" values="0.2;1;0.2" dur="2s" repeatCount="indefinite" />
                        </circle>
                        <circle cx="50" cy="50" r="1.5" fill="var(--inv-accent)">
                           <animate attributeName="opacity" values="0.1;0.8;0.1" dur="3s" repeatCount="indefinite" />
                        </circle>
                      </svg>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      ) : variant === "vine" ? (
        <div className="inv-program-vine">
          {programItems.map((item, index) => {
            const isLeft = index % 2 === 0;

            return (
              <article
                className={`inv-program-vine__entry inv-program-vine__entry--${
                  isLeft ? "left" : "right"
                }`}
                key={`${item.time}-${item.title}`}
              >
                <div className="inv-program-vine__copy">
                  <h3>{item.title}</h3>
                  <time>{item.time}</time>
                  {item.description && <p>{item.description}</p>}
                </div>
                <div className="inv-program-vine__icon" data-icon={item.iconName}>
                  <Image alt="" height={96} src={item.iconSrc} unoptimized width={96} />
                </div>
              </article>
            );
          })}
        </div>
      ) : variant === "horizontal" ? (
        <div className="inv-program-rail">
          {programItems.map((item) => (
            <article className="inv-program-node" key={`${item.time}-${item.title}`}>
              <time>{item.time}</time>
              <div className="inv-program-node__icon" data-icon={item.iconName}>
                <Image alt="" height={40} src={item.iconSrc} unoptimized width={40} />
              </div>
              <div className="inv-program-node__body">
                <h3>{item.title}</h3>
                {item.description && <p>{item.description}</p>}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="inv-program-list">
          {programItems.map((item) => (
            <article className="inv-program-item" key={`${item.time}-${item.title}`}>
              <time>{item.time}</time>
              <div className="inv-program-item__icon" data-icon={item.iconName}>
                <Image alt="" height={36} src={item.iconSrc} unoptimized width={36} />
              </div>
              <div>
                <h3>{item.title}</h3>
                {item.description && <p>{item.description}</p>}
              </div>
            </article>
          ))}
        </div>
      )}

      <SectionScene sectionId="program" theme={theme} />
    </section>
  );
}
