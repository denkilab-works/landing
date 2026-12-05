import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { HiArrowRight } from "react-icons/hi2";
import { PlasmaArc } from "@/components/plasma-arc";
import { TECH_ICONS } from "@/core/tech-stack";

/** Arco fermo, generato una volta per spostamento del punto medio: un
 *  filamento principale e cinque rami. Lo spostamento si smorza verso le
 *  estremita', che cadono esattamente sui centri dei due terminali. */
const STILL_MAIN =
  "M0 120 L14 119 L29 117 L45 115 L61 113 L75 109 L92 108 L106 102 L122 99 L138 96 L154 96 L170 92 L185 86 L201 86 L217 87 L233 87 L249 88 L264 88 L280 87 L296 87 L312 88 L327 90 L342 95 L358 95 L374 91 L390 87 L405 81 L422 81 L438 82 L453 88 L468 93 L484 95 L500 95 L516 95 L531 89 L547 91 L563 89 L579 89 L595 92 L609 100 L625 103 L641 99 L657 101 L672 105 L688 110 L703 113 L719 113 L735 114 L749 119 L765 121 L781 122 L797 118 L813 119 L829 115 L843 110 L859 111 L875 109 L891 111 L907 111 L923 114 L939 113 L954 116 L969 118 L984 120 L1000 120";

const STILL_BRANCHES = [
  "M154 96 L153 100 L157 105 L158 108 L163 112 L170 112 L176 114 L181 117 L185 121 L190 124 L196 126 L202 126 L208 129 L213 131 L219 134 L225 135 L231 138",
  "M342 95 L348 92 L354 93 L355 86 L360 83 L363 78 L366 75 L369 70 L372 65 L376 62 L379 57 L385 58 L390 53 L395 52 L400 49 L405 47 L410 46",
  "M547 91 L550 86 L554 83 L558 79 L560 74 L566 74 L569 68 L575 68 L580 66 L584 63 L589 59 L594 62 L600 63 L605 62 L610 60 L615 58 L620 60",
  "M688 110 L693 113 L696 119 L702 119 L709 119 L713 123 L718 125 L721 130 L727 131 L734 132 L740 131 L747 132 L750 137 L755 140 L758 145 L763 147 L766 151",
  "M797 118 L800 123 L806 126 L812 128 L820 128 L823 132 L826 136 L828 141 L832 145 L836 147 L842 149 L846 152 L848 156 L852 160 L860 160 L863 163 L865 166",
];

/** Elettrodo disegnato come parte di schema: isolatore a dischi, asta,
 *  terminale. Filetti piatti, nessun finto metallo. Il cerchio porta
 *  `data-tip`: lo shader ci aggancia le estremita' dell'arco. */
function Electrode({ side }: { readonly side: "l" | "r" }) {
  return (
    <svg
      className={`hv-electrode hv-electrode--${side}`}
      viewBox="0 0 200 64"
      aria-hidden="true"
    >
      <g className="hv-electrode__insulator">
        {[4, 18, 32, 46, 60].map((x) => (
          <rect key={x} x={x} y="10" width="9" height="44" rx="1" />
        ))}
      </g>
      <rect className="hv-electrode__rod" x="72" y="28" width="96" height="8" />
      <circle className="hv-electrode__tip" cx="182" cy="32" r="14" data-tip={side} />
      <circle className="hv-electrode__core" cx="182" cy="32" r="5" />
    </svg>
  );
}

/**
 * Interface Adapters — sezione di apertura: un arco al plasma teso fra due
 * elettrodi, dietro il titolo.
 *
 * Il testo e' HTML statico renderizzato dal server, visibile dal primo
 * paint. Elettrodi e arco SVG sono lo stato di partenza e la versione per
 * telefono; su desktop PlasmaArc li sostituisce con la scena 3D.
 */
export default async function Hero() {
  const [t, locale] = await Promise.all([getTranslations(), getLocale()]);

  return (
    <section className="hv-hero w-full" data-enter>
      <div className="hv-hero__cage hv-cage" aria-hidden="true" />
      <PlasmaArc />

      <div className="hv-hero__body container">
        <div className="hv-stage">
          <div className="hv-arc-band" aria-hidden="true">
            <svg
              className="hv-arc-still"
              viewBox="0 0 1000 240"
              preserveAspectRatio="none"
            >
              {/* Alone a gradini: tre tratti sempre piu' larghi e tenui. */}
              <path className="hv-arc-still__glow hv-arc-still__glow--3" d={STILL_MAIN} />
              <path className="hv-arc-still__glow hv-arc-still__glow--2" d={STILL_MAIN} />
              <path className="hv-arc-still__glow hv-arc-still__glow--1" d={STILL_MAIN} />
              <g className="hv-arc-still__branches">
                {STILL_BRANCHES.map((d) => (
                  <path key={d} d={d} />
                ))}
              </g>
              <path className="hv-arc-still__body" d={STILL_MAIN} />
              <path className="hv-arc-still__core" d={STILL_MAIN} />
            </svg>
          </div>

          <Electrode side="l" />
          <Electrode side="r" />

          <h1 className="display hv-hero__title">
            <span>{t("hero.title")}</span>{" "}
            <span className="hv-hero__live">{t("hero.digitalProducts")}</span>{" "}
            <span>{t("hero.lightningSpeed")}</span>
          </h1>
        </div>

        <p className="hv-hero__sub">{t("hero.description")}</p>

        <div className="hv-hero__actions">
          <Link href={`/${locale}#contact`} className="hv-button" data-surge>
            {t("hero.cta")}
            <HiArrowRight aria-hidden="true" />
          </Link>
          <Link href={`/${locale}#portfolio`} className="hv-link">
            {t("hero.viewOurWork")}
          </Link>
        </div>
      </div>

      <div className="hv-readout">
        <dl className="hv-readout__row container">
          <div className="hv-readout__cell">
            <dt className="hv-label">{t("hero.teamLabel")}</dt>
            <dd className="hv-readout__value">{t("hero.fact")}</dd>
          </div>
          <div className="hv-readout__cell">
            <dt className="hv-label">{t("contact.information.office")}</dt>
            <dd className="hv-readout__value">{t("hero.offices")}</dd>
          </div>
          <div className="hv-readout__cell">
            <dt className="hv-label">{t("hero.deliveryLabel")}</dt>
            <dd className="hv-readout__value">{t("hero.weeks")}</dd>
          </div>
          <div className="hv-readout__cell hv-readout__cell--stack">
            <dt className="hv-label">{t("services.techTitle")}</dt>
            <dd>
              <ul className="hv-stack">
                {TECH_ICONS.map(({ Icon, label }) => (
                  <li key={label} title={label}>
                    <Icon aria-hidden="true" />
                    <span className="sr-only">{label}</span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
