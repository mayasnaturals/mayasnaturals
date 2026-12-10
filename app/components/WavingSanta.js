import styles from "./WavingSanta.module.css";

// # Rendered only by the homepage, outside its clipped section container.
// # The entire decoration ignores pointer events so underlying links still work.
export default function WavingSanta() {
  return (
    <div className={styles.santa} aria-hidden="true">
      <span className={styles.greeting}>Merry Christmas!</span>
      <svg viewBox="0 0 220 265" fill="none" focusable="false">
        <ellipse
          cx="111"
          cy="253"
          rx="74"
          ry="9"
          fill="#123e31"
          opacity=".15"
        />

        {/* # The arm is a separate group, pivoting at the shoulder. Drawing it
            first lets the coat and beard hide its joint for a natural wave. */}
        <g className={styles.wavingArm}>
          <path
            d="M139 128c16-10 25-24 31-41l23 9c-5 26-19 44-39 54l-15-22Z"
            fill="#bd263b"
          />
          <path d="m168 88 6-13 25 10-5 15-26-12Z" fill="#fff7e8" />
          <path
            d="M177 78c-4-8-7-13-4-17 3-4 7-1 10 3l1-19c0-5 7-5 8 0l1 8c4-5 10-2 9 3 6-2 10 3 7 8 7 3 3 10-1 15l-10 9-21-10Z"
            fill="#fff7e8"
            stroke="#eddfce"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>

        {/* # Rounded boots, fur cuffs and a gold buckle keep the small drawing
            readable at phone sizes without depending on an external image. */}
        <path
          d="m77 204-5 31h31l5-31H77Zm39 0 5 31h30l-6-31h-29Z"
          fill="#a91f34"
        />
        <path
          d="M71 229h32v12c0 7-3 11-11 11H57c-9 0-10-9-3-13l17-10Zm50 0h30l16 10c7 4 6 13-3 13h-32c-8 0-11-4-11-11v-12Z"
          fill="#263c37"
        />
        <path
          d="M73 218h32v13H71l2-13Zm46 0h30l3 13h-31l-2-13Z"
          fill="#fff7e8"
        />
        <path d="M66 125c-11 15-17 35-20 57l21 6 17-46-18-17Z" fill="#d53849" />
        <path d="m44 176 24 7-3 15-25-7 4-15Z" fill="#fff7e8" />
        <path
          d="M42 190c-8 5-10 17-4 24 4 5 11 2 13-3 6 3 11-2 9-8l-2-9-16-4Z"
          fill="#fff7e8"
          stroke="#eddfce"
          strokeWidth="2"
        />
        <path
          d="M82 119c-20 8-24 40-24 77 0 18 15 25 51 25s54-6 54-25c0-35-6-68-27-77H82Z"
          fill="#d53849"
        />
        <path
          d="M123 125c13 23 15 63 10 90 20-2 30-8 30-19 0-35-6-68-27-77l-13 6Z"
          fill="#bd263b"
        />
        <path d="M103 132h15v77h-15z" fill="#fff7e8" />
        <path
          d="M59 181c34 7 68 7 103 0l1 16c-35 7-70 7-105 0l1-16Z"
          fill="#263c37"
        />
        <rect x="99" y="181" width="25" height="22" rx="4" fill="#efc768" />
        <rect x="105" y="187" width="13" height="10" rx="1" fill="#263c37" />
        <path
          d="M59 205c29 8 73 8 103 0v12c-31 10-75 10-103 0v-12Z"
          fill="#fff7e8"
        />

        {/* # Face details and a scalloped beard give Santa a friendly expression. */}
        <ellipse cx="109" cy="83" rx="45" ry="47" fill="#fff7e8" />
        <ellipse cx="109" cy="76" rx="33" ry="31" fill="#f2bd9c" />
        <circle cx="78" cy="82" r="9" fill="#ed9a8a" />
        <circle cx="140" cy="82" r="9" fill="#ed9a8a" />
        <path
          d="M91 72q5-6 10 0m17 0q5-6 10 0"
          stroke="#4c4036"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M89 62q5-3 11-1m18 0q5-2 10 1"
          stroke="#fff7e8"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M71 91c-4 20 5 30 16 29 3 17 17 22 23 13 10 10 25 2 25-12 16 1 23-17 14-31-10 11-24 12-39 9-16 4-29 3-39-8Z"
          fill="#fff7e8"
        />
        <path d="M101 96q9 12 18 0" fill="#a74a48" />
        <path
          d="M109 85c-13-8-25-2-29 8 12 6 23 2 29-4 6 6 17 10 29 4-4-10-16-16-29-8Z"
          fill="#ffffff"
        />
        <ellipse cx="109" cy="82" rx="9" ry="7" fill="#e7a087" />

        {/* # Curved hat, snowy brim and pom-pom finish the silhouette. */}
        <path
          d="M69 48C77 14 112 4 138 17c17 8 24 23 24 39l-17 3c-3-14-8-21-16-21l13 14-73-4Z"
          fill="#d53849"
        />
        <path
          d="M130 18c15 8 22 23 22 39l10-1c0-16-7-31-24-39l-8 1Z"
          fill="#bd263b"
        />
        <path
          d="M72 44c22-6 50-5 71 2 9 3 7 18-2 17-22-6-46-7-68-2-10 2-11-14-1-17Z"
          fill="#fff7e8"
        />
        <circle cx="160" cy="60" r="13" fill="#fff7e8" />
        <circle cx="155" cy="56" r="4" fill="#ffffff" />
      </svg>
    </div>
  );
}
