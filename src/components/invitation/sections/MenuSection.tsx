import { SectionScene } from "@/components/invitation/SectionScene";
import type { ThemeConfig } from "@/themes/types";
import type { InvitationConfig } from "@/types/invitation";

export function MenuSection({
  invitation,
  theme,
}: {
  invitation: InvitationConfig;
  theme: ThemeConfig;
}) {
  if (!invitation.menu || invitation.menu.length === 0) return null;

  const variant = theme.sectionVariants?.menu ?? "grid";

  const renderMenuItem = (item: string) => {
    const parts = item.split(" - ");
    if (parts.length > 1) {
      return (
        <li key={item} className="inv-menu-item-container">
          <strong className="inv-menu-item-title">{parts[0]}</strong>
          <span className="inv-menu-item-description">{parts[1]}</span>
        </li>
      );
    }
    return <li key={item} className="inv-menu-item-single">{item}</li>;
  };

  return (
    <section className="inv-section" data-section="menu">
      <div className="inv-section-heading">
        <span>Düğün Menüsü</span>
        <h2>Menü</h2>
      </div>

      {variant === "showcase" ? (
        <div className="inv-menu-showcase">
          {invitation.menu.map((category, index) => (
            <article className="inv-menu-showcase__card" key={category.category}>
              <span className="inv-menu-showcase__index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3>{category.category}</h3>
              <span className="inv-menu-showcase__divider" aria-hidden="true" />
              <ul>
                {category.items.map(renderMenuItem)}
              </ul>
            </article>
          ))}
        </div>
      ) : variant === "editorial" ? (
        <div className="inv-menu-editorial">
          {invitation.menu.map((category, index) => (
            <article className="inv-menu-editorial__entry" key={category.category}>
              <span className="inv-menu-editorial__index">
                {String(index + 1).padStart(2, "0")}
              </span>
              <div className="inv-menu-editorial__body">
                <h3>{category.category}</h3>
                <ul>
                  {category.items.map(renderMenuItem)}
                </ul>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="inv-menu-grid">
          {invitation.menu.map((category) => (
            <article className="inv-menu-card" key={category.category}>
              <h3>{category.category}</h3>
              <ul>
                {category.items.map(renderMenuItem)}
              </ul>
            </article>
          ))}
        </div>
      )}

      <SectionScene sectionId="menu" theme={theme} />
    </section>
  );
}
