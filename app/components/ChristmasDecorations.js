import Image from "next/image";
import Link from "next/link";
import styles from "./ChristmasDecorations.module.css";
import { AUTO_APPLY_COUPON } from "@/config/coupons";

// # Decorative assets are local SVGs with no external requests or animation
// # libraries. Empty alt text keeps repeated illustrations out of screen readers.
export function ChristmasHeroDecorations() {
  return (
    <div className={styles.heroDecorations} aria-hidden="true">
      <Image
        className={styles.sprigLeft}
        src="/christmas-sprig.svg"
        alt=""
        width={380}
        height={160}
      />
      <Image
        className={styles.sprigRight}
        src="/christmas-sprig.svg"
        alt=""
        width={380}
        height={160}
      />
      <div className={`${styles.ornament} ${styles.ornamentGold}`} />
      <div className={`${styles.ornament} ${styles.ornamentRed}`} />
      <Image
        className={styles.heroTree}
        src="/christmas-tree.svg"
        alt=""
        width={240}
        height={340}
      />
    </div>
  );
}

// # This section is composed only in the homepage. Other routes receive snow
// # from the root layout without inheriting trees, ornaments or seasonal copy.
export default function ChristmasMoment() {
  return (
    <section className={styles.moment} aria-labelledby="christmas-title">
      <div className={styles.forestLeft} aria-hidden="true">
        <Image src="/christmas-tree.svg" alt="" width={240} height={340} />
        <Image src="/christmas-tree.svg" alt="" width={240} height={340} />
      </div>
      <div className={styles.message}>
        <span className={styles.eyebrow}>A very merry Maya’s Christmas</span>
        <h2 id="christmas-title">
          A little crunch.
          <br />
          <em>A lot of Christmas.</em>
        </h2>
        <p>
          Cozy mornings, full bowls, and the joy of sharing your favourites.
        </p>
        {/* # Reuse the configured campaign code so this homepage notice stays
            aligned with checkout. The 5% offer is confirmed by the store owner. */}
        <div className={styles.couponOffer}>
          <span>
            Christmas treat: <strong>5% off</strong>
          </span>
          <span className={styles.couponCode}>
            Use code <code>{AUTO_APPLY_COUPON}</code> at checkout
          </span>
        </div>
        <Link href="/products" className={styles.shopLink}>
          Find your festive favourites <span aria-hidden="true">↗</span>
        </Link>
      </div>
      <div className={styles.forestRight} aria-hidden="true">
        <Image src="/christmas-tree.svg" alt="" width={240} height={340} />
        <Image src="/christmas-tree.svg" alt="" width={240} height={340} />
      </div>
      <span className={styles.starOne} aria-hidden="true">
        ✧
      </span>
      <span className={styles.starTwo} aria-hidden="true">
        ✦
      </span>
    </section>
  );
}
