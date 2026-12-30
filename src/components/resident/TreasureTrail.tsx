import {
  AnchorIcon,
  CompassRoseIcon,
  FlagPennantIcon,
  XIcon,
} from "@phosphor-icons/react/dist/ssr";
import styles from "./treasure-trail.module.css";

type TrailStop = {
  place: string;
  cue: string;
  title: string;
  text: string;
  href: string;
  optional?: boolean;
};

const routeLines = {
  2: "M142 158 C230 239 274 183 337 158 S441 91 518 111",
  3: "M105 162 C168 202 220 204 253 160 S289 38 339 77 S436 185 545 156",
};

export function TreasureTrail({ id, stops }: { id: string; stops: readonly TrailStop[] }) {
  const waypoints =
    stops.length === 2
      ? [
          [142, 158],
          [518, 111],
        ]
      : [
          [105, 162],
          [339, 77],
          [545, 156],
        ];

  return (
    <section id={id + "-trail"} className={styles.trail} aria-labelledby={id + "-trail-heading"}>
      <figure className={styles.chart}>
        <div className={styles.chartHeading}>
          <div>
            <span className={styles.kicker}>Your route</span>
            <h3 id={id + "-trail-heading"}>Follow the trail</h3>
          </div>
          <CompassRoseIcon weight="thin" className={styles.compass} aria-hidden="true" />
        </div>
        <div className={styles.plot}>
          <svg
            viewBox="0 0 640 225"
            preserveAspectRatio="none"
            className={styles.map}
            aria-hidden="true"
          >
            <path
              d="M-25 128C111 67 103 20 229 31S375 132 504 48 659 22 693-21M-28 151C104 93 131 45 226 53S379 146 507 76 648 40 698 2M-22 174C90 126 145 65 220 73S371 169 516 102 652 69 699 41"
              className={styles.contour}
            />
            <path
              d="M-21 245C116 194 147 208 220 227M425 218C495 182 576 193 671 164M445 226C520 199 581 209 664 185"
              className={styles.contour}
            />
            <path
              d="m31 66 8-7 8 7m-8-7v18m529-46 6-7 6 7m-6-7v18M181 99q7-7 14 0t14 0m-24 10q7-7 14 0t14 0m204 52q7-7 14 0t14 0m-24 10q7-7 14 0t14 0"
              className={styles.engraving}
            />
            <path d={routeLines[stops.length === 2 ? 2 : 3]} className={styles.route} />
          </svg>
          {stops.map((stop, index) => {
            const [x, y] = waypoints[index];
            const finish = index === stops.length - 1;
            return (
              <a
                key={stop.place}
                href={"#" + id + "-stop-" + index}
                aria-label={"Read stop " + (index + 1) + ", " + stop.place}
                className={styles.waypoint}
                style={{ left: (x / 640) * 100 + "%", top: (y / 225) * 100 + "%" }}
              >
                <span className={finish ? styles.finishMark : styles.mark}>
                  {finish ? <XIcon weight="bold" size={23} aria-hidden="true" /> : index + 1}
                </span>
                <span className={styles.waypointLabel}>{stop.place}</span>
              </a>
            );
          })}
        </div>
        <figcaption className={styles.legend}>
          <FlagPennantIcon size={17} aria-hidden="true" /> A sketch of the stops, with directions
          below.
        </figcaption>
      </figure>
      <ol className={styles.log}>
        {stops.map((stop, index) => {
          const finish = index === stops.length - 1;
          return (
            <li className={styles.entry} key={stop.place} id={id + "-stop-" + index}>
              <span className={finish ? styles.logFinish : styles.logMarker} aria-hidden="true">
                {finish ? <XIcon weight="bold" size={19} /> : index + 1}
              </span>
              <p className={styles.kicker}>
                {stop.cue}
                {stop.optional ? " · Optional" : ""}
              </p>
              <h4>{stop.title}</h4>
              <p className={styles.storyText}>{stop.text}</p>
              <a className={styles.source} href={stop.href}>
                <AnchorIcon size={16} aria-hidden="true" /> {stop.place} visitor information
              </a>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
