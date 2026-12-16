// Not on the home page for the first launch. To bring it back, import it in src/app/page.tsx and add <Compare /> after <BrandPromise />.
import { compare } from "@/content/home";
import Button from "@/components/ui/Button";
import Eyebrow from "@/components/ui/Eyebrow";
import Heading from "@/components/ui/Heading";
import Icon from "@/components/ui/Icon";

// "Know what you're paying for": Infuse against the other ways to buy, in one table.
// The Infuse column is a maroon panel with a sticker on its corner. Rows come from content.
function Mark({ value, on }: { value: boolean | string; on: boolean }) {
  if (typeof value === "string") {
    return <span className="text-[13px] leading-snug sm:text-base">{value}</span>;
  }
  if (value) {
    return (
      <span
        className={`grid size-8 place-items-center rounded-full sm:size-11 ${on ? "bg-secondary text-primary" : "bg-black text-secondary"}`}
        aria-label="Yes"
      >
        <Icon name="check" size={18} />
      </span>
    );
  }
  return (
    <span className="grid size-8 place-items-center rounded-full border border-primary/50 text-primary sm:size-11" aria-label="No">
      <Icon name="close" size={16} />
    </span>
  );
}

export default function Compare() {
  const last = compare.rows.length - 1;
  const cell = "flex min-h-[76px] items-center justify-center px-1.5 py-4 text-center sm:min-h-[104px] sm:px-4";
  const grid = "grid grid-cols-[minmax(0,1.15fr)_repeat(3,minmax(0,1fr))] lg:grid-cols-[minmax(0,1.4fr)_repeat(3,minmax(0,1fr))]";

  return (
    <section className="px-4 pb-16 lg:px-8 lg:pb-28">
      <div className="mx-auto max-w-[1100px]">
        <div className="text-center">
          <Eyebrow className="justify-center">{compare.eyebrow}</Eyebrow>
          <Heading text={compare.title} className="mx-auto mt-3 max-w-[16ch] text-balance text-[2rem] sm:max-w-none sm:text-[40px] lg:text-[44px]" />
        </div>

        <div className="mt-14 lg:mt-20" role="table" aria-label="Infuse compared with other ways to buy perfume">
          {/* Column names */}
          <div className={grid} role="row">
            <div role="columnheader" />
            {compare.columns.map((c, n) => (
              <div
                key={c}
                role="columnheader"
                className={`relative flex items-end justify-center px-1.5 pb-5 pt-8 text-center sm:px-4 sm:pt-12 ${
                  n === 0 ? "rounded-t-xl bg-primary text-secondary sm:rounded-t-2xl" : ""
                }`}
              >
                {n === 0 && (
                  <span className="display absolute -top-5 left-1/2 -translate-x-1/2 -rotate-6 whitespace-nowrap rounded-full bg-black px-3 py-1.5 text-[11px] text-secondary sm:-left-6 sm:top-[-18px] sm:translate-x-0 sm:px-5 sm:py-2.5 sm:text-base">
                    {compare.sticker}
                  </span>
                )}
                <span className="display text-[15px] leading-tight sm:text-[26px] lg:text-[34px]">{c}</span>
              </div>
            ))}
          </div>

          {compare.rows.map((row, r) => (
            <div key={row.label} className={grid} role="row">
              <div role="rowheader" className="flex items-center border-t border-black/20 py-4 pr-2">
                <span className="display text-[15px] leading-tight sm:text-[22px] lg:text-[28px]">{row.label}</span>
              </div>
              {row.values.map((v, n) => (
                <div
                  key={n}
                  role="cell"
                  className={`${cell} border-t ${
                    n === 0
                      ? `border-secondary/20 bg-primary text-secondary ${r === last ? "rounded-b-xl sm:rounded-b-2xl" : ""}`
                      : "border-black/20"
                  }`}
                >
                  <Mark value={v} on={n === 0} />
                </div>
              ))}
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button href={compare.cta.href}>{compare.cta.label}</Button>
        </div>
      </div>
    </section>
  );
}
