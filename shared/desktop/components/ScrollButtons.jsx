import { useState, useEffect } from "react";
import { ChevronUp, ChevronDown } from "lucide-react";
import { cx } from "../lib/cls.js";
import { SecretModal } from "./SecretModal.jsx";
import pandora from "@shared/assets/icons/pandora.webp";

const HALF =
  "flex flex-1 w-full flex-col items-center border-0 bg-transparent text-gold-bright cursor-pointer motion-safe:transition-[opacity,background] motion-safe:duration-150 hover:enabled:bg-panel disabled:opacity-35 disabled:cursor-default";

const BTN =
  "flex w-10.5 h-10.5 items-center justify-center rounded-full border border-line bg-transparent bg-linear-180/srgb from-panel2 to-panel text-gold-bright cursor-pointer shadow-[0_4px_14px_color-mix(in_srgb,black_45%,transparent)] motion-safe:transition-[opacity,translate,border-color] motion-safe:duration-150 hover:enabled:border-gold hover:enabled:-translate-y-0.5 disabled:opacity-40 disabled:cursor-default";

function SecretButton() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        type="button"
        className={BTN}
        title="Hộp Pandora"
        aria-label="Hộp Pandora"
        onClick={() => setOpen(true)}
      >
        <img className="h-7 w-auto" src={pandora} alt="" />
      </button>
      {open && <SecretModal onClose={() => setOpen(false)} />}
    </>
  );
}

export function ScrollButtons({ scrollRef, page }) {
  const [canUp, setCanUp] = useState(false);
  const [canDown, setCanDown] = useState(false);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const update = () => {
      const { scrollTop, scrollHeight, clientHeight } = el;
      setCanUp(scrollTop > 20);
      setCanDown(scrollTop + clientHeight < scrollHeight - 20);
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    const resize = new ResizeObserver(update);
    resize.observe(el);
    for (const child of el.children) resize.observe(child);
    return () => {
      el.removeEventListener("scroll", update);
      resize.disconnect();
    };
  }, [scrollRef, page]);

  const scrollTo = (top) =>
    scrollRef.current?.scrollTo({ top, behavior: "smooth" });
  const show = canUp || canDown;

  return (
    <div className="fixed right-5.5 bottom-5.5 z-40 flex flex-col items-center gap-2.5 tablet:right-3.5 tablet:bottom-3.5">
      <div
        className={cx(
          "flex w-10.5 h-10.5 flex-col overflow-hidden rounded-full border border-line bg-linear-180/srgb from-panel2 to-panel shadow-[0_4px_14px_color-mix(in_srgb,black_45%,transparent)] motion-safe:transition-[opacity,translate,border-color] motion-safe:duration-200 hover:border-gold",
          show
            ? "opacity-100"
            : "opacity-0 pointer-events-none translate-y-3.5",
        )}
      >
        <button
          type="button"
          className={cx(HALF, "justify-end pb-px")}
          title="Lên đầu trang"
          aria-label="Lên đầu trang"
          disabled={!canUp}
          onClick={() => scrollTo(0)}
        >
          <ChevronUp size={18} />
        </button>
        <button
          type="button"
          className={cx(HALF, "justify-start pt-px")}
          title="Xuống cuối trang"
          aria-label="Xuống cuối trang"
          disabled={!canDown}
          onClick={() => scrollTo(scrollRef.current?.scrollHeight ?? 0)}
        >
          <ChevronDown size={18} />
        </button>
      </div>
      <SecretButton />
    </div>
  );
}
