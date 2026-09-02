import { useTranslations } from "next-intl";
import { NodeNetwork } from "@/components/ui/NodeNetwork";
import styles from "./DesignSystem.module.css";

type ColorItem = { name: string; hex: string };
type TypeSample = { label: string; text: string };

export function DesignSystem() {
  const t = useTranslations("designSystem");
  const colors = t.raw("colors") as ColorItem[];
  const typographySamples = t.raw("typographySamples") as TypeSample[];

  return (
    <section id="design-system" className={styles.section}>
      <div className={styles.container}>
        <h2 className={styles.title}>{t("title")}</h2>
        <p className={styles.description}>{t("description")}</p>

        <div className={styles.demo}>
          <NodeNetwork density={110} interactive opacity={1} />
        </div>

        <div className={styles.panelGrid}>
          <div>
            <span className={styles.panelLabel}>{t("colorsLabel")}</span>
            <div className={styles.colorList}>
              {colors.map((color) => (
                <div key={color.hex} className={styles.colorRow}>
                  <span
                    className={styles.swatch}
                    style={{ background: color.hex }}
                  />
                  <div>
                    <div className={styles.colorName}>{color.name}</div>
                    <div className={styles.colorHex}>{color.hex}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className={styles.panelLabel}>{t("typographyLabel")}</span>
            <div className={styles.typeList}>
              {typographySamples.map((sample) => (
                <div key={sample.label}>
                  <div className={styles.typeLabel}>{sample.label}</div>
                  {sample.label === "Heading" ? (
                    <div className={styles.typeHeading}>{sample.text}</div>
                  ) : (
                    <div className={styles.typeBody}>{sample.text}</div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className={styles.panelLabel}>{t("componentsLabel")}</span>
            <div className={styles.componentList}>
              <button type="button" className={styles.demoButtonPrimary}>
                Button
              </button>
              <button type="button" className={styles.demoButtonSecondary}>
                Button
              </button>
              <span className={styles.demoBadge}>Badge</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}