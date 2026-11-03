import { useLayoutEffect, useRef } from "react";
import {
  Info,
  ArrowRight,
  ScreenShare,
  ExternalLink,
  TvMinimalPlay,
  Users,
} from "lucide-react";
import { versions } from "../../data/versions.js";
import { CardLatest } from "../components/ModLatest.jsx";
import {
  HOME,
  HOME_BANNERS,
  HOME_STORY,
  homeNote,
} from "../../data/content/home.jsx";
import { UPCOMING_LATEST } from "../../data/content/upcoming.jsx";
import { INTRO_VIDEO } from "../../data/social.js";
import { upcomingPage } from "./upcoming.jsx";
import { LINKS_OPEN } from "@app/platform.js";
import { CHOOSE_GUIDE } from "../../data/choose.jsx";
import {
  btn,
  CARD_LATEST,
  CHOOSE_TITLE,
  cx,
  page,
  PANEL_GRADIENT,
} from "../lib/cls.js";

const CARD = cx(
  PANEL_GRADIENT,
  "flex flex-col items-start text-left no-underline bg-transparent border border-line border-t-3 border-t-(--accent) rounded-[10px] px-4.5 py-5 text-fg cursor-pointer motion-safe:transition-[translate,box-shadow,border-color] hover:-translate-y-0.75 hover:shadow-[0_8px_24px_color-mix(in_srgb,black_45%,transparent)] hover:border-(--accent) h800:px-3.75 h800:py-3 h700:py-2.5 compact:px-3 compact:py-2.5",
);
const CARD_ICON =
  "w-11 h-11 object-contain rounded-lg h800:w-8 h800:h-8 compact:w-7 compact:h-7";
const CARD_NAME =
  "font-bold text-[19px] leading-[1.2] text-(--accent) mt-2 h800:text-[16px] h800:mt-1 compact:text-[15px]";
const CARD_SUB =
  "text-[12.5px] leading-[1.3] text-muted mb-2 h800:text-[11.5px] h800:mb-1 compact:text-[11px]";
const CARD_SUMMARY =
  "text-[13.5px] leading-normal text-fg opacity-90 h800:text-[12.5px] compact:hidden";
const CARD_CTA =
  "mt-auto pt-3 text-[13px] text-(--accent) font-semibold flex items-center gap-1.5 h800:pt-1.5 h800:text-[12px] compact:hidden";
const BANNER =
  "mt-3.5 flex items-center gap-4.5 px-5.5 py-4.5 bg-linear-170/srgb from-gold/14 to-gold/4 border border-gold rounded-[10px] shadow-[0_0_18px_color-mix(in_srgb,goldenrod_12%,transparent)] compact:gap-3 compact:px-3.5 compact:py-2.5";
const BANNER_COMPACT =
  "h800:mt-2.5 h800:px-5 h800:py-2.75 compact:mt-2.5 compact:px-3.5 compact:py-2";
const BANNER_ICON = "flex shrink-0 text-gold-bright compact:hidden";
const BANNER_TITLE =
  "text-[16.5px] font-bold text-gold-bright compact:text-[14.5px]";
const BANNER_DESC = "mt-1 text-[13.5px] text-fg opacity-90 compact:text-[12px]";
const SCREEN = "h-[calc(100cqh/var(--zoom,1))] overflow-hidden";
const SCREEN_INNER =
  "min-h-[calc(100cqh/var(--zoom,1)/var(--fit,1))] flex flex-col";

function Screen({ className, children }) {
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  useLayoutEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    const apply = (z) => {
      inner.style.zoom = String(z);
      inner.style.setProperty("--fit", String(z));
    };
    const fit = () => {
      const room = outer.getBoundingClientRect().height;
      let z = 1;
      apply(z);
      for (let i = 0; i < 6; i++) {
        const need = inner.getBoundingClientRect().height;
        if (need <= room + 0.5) break;
        z *= (room / need) * (i < 2 ? 1 : 0.99);
        apply(z);
      }
    };
    fit();
    const observer = new ResizeObserver(fit);
    observer.observe(outer);
    for (const el of inner.children) observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div className={SCREEN} ref={outerRef}>
      <div className={cx(SCREEN_INNER, className)} ref={innerRef}>
        {children}
      </div>
    </div>
  );
}

function Card({ item, latest, cta, onClick }) {
  return (
    <button
      type="button"
      className={CARD}
      style={{ "--accent": item.accent }}
      onClick={onClick}
    >
      <div className="flex">
        <img className={CARD_ICON} src={item.icon} alt="" />
      </div>
      <div className={CARD_NAME}>{item.name}</div>
      <div className={CARD_SUB}>{item.subtitle}</div>
      {latest}
      <p className={CARD_SUMMARY}>{item.summary}</p>
      <div className={CARD_CTA}>
        {`${cta} `}
        <ArrowRight size={14} />
      </div>
    </button>
  );
}

function Banner({ banner, icon: Icon, compact }) {
  return (
    <section className={cx(BANNER, compact && BANNER_COMPACT)}>
      <div className={BANNER_ICON}>
        <Icon size={30} />
      </div>
      <div className="flex-1">
        <div className={BANNER_TITLE}>{banner.title}</div>
        <p className={cx(BANNER_DESC, compact && "compact:hidden")}>
          {banner.desc}
        </p>
      </div>
      <a
        className={btn(
          "min-w-41.25 px-4 py-2 compact:min-w-0 compact:px-3 compact:py-1.5 compact:text-[12.5px]",
        )}
        href={banner.url}
        target="_blank"
        rel="noreferrer"
      >
        {`${banner.buttonText} `}
        <ExternalLink size={14} />
      </a>
    </section>
  );
}

export function Home({ setPage }) {
  return (
    <div className={page(true)}>
      <Screen className="pt-8 pb-4 laptop:pt-6.5 h900:pt-5 h900:pb-2 h800:pt-2.5 h700:pt-1.5 h700:pb-1.5 tablet:pt-5.5 compact:pt-3 compact:pb-3">
        <header>
          <h1 className="font-roman font-normal tracking-[1.5px] uppercase text-[36px] text-gold-bright [text-shadow:0_2px_10px_color-mix(in_srgb,goldenrod_30%,transparent)] text-center h800:text-[24px] compact:text-[21px]">
            {HOME.title}
          </h1>
          <p className="mt-2.5 mx-auto mb-2 text-fg text-[17px] max-w-190 text-center [&_b]:text-gold-bright h800:text-[14px] h800:mt-1 h800:mb-2 compact:text-[13.5px] compact:mt-1.5">
            {HOME.tagline}
          </p>
          <div className="mb-3.5 px-4 py-2.75 bg-gold/10 border border-gold rounded-lg text-fg text-[13.5px] flex items-center gap-2.5 [&>svg]:shrink-0 [&>svg]:text-gold-bright h800:py-1.25 h800:px-3.5 h800:mb-3 h700:mb-2.5 h800:text-[12.5px] compact:items-start compact:text-[12px] compact:px-3 compact:py-2 compact:mb-2.5">
            <Info size={16} /> <span>{homeNote(LINKS_OPEN)}</span>
          </div>
        </header>
        <div className="flex-1 grid grid-cols-[repeat(auto-fill,minmax(280px,1fr))] gap-4.5 h900:gap-3 h700:gap-2.5 phone:grid-cols-2 phone:gap-2.5 compact:gap-2.5">
          {versions.map((v) => (
            <Card
              key={v.id}
              item={v}
              latest={<CardLatest id={v.id} />}
              cta={HOME.versionCta}
              onClick={() => setPage(v.id)}
            />
          ))}
          <Card
            item={upcomingPage}
            latest={<div className={CARD_LATEST}>{UPCOMING_LATEST}</div>}
            cta={HOME.upcomingCta}
            onClick={() => setPage(upcomingPage.id)}
          />
        </div>
        <Banner banner={HOME_BANNERS.support} icon={ScreenShare} />
      </Screen>
      <Screen className="pt-4 pb-7 h800:pb-4 h700:pt-2 h700:pb-2.5 tablet:pt-6 compact:pt-3 compact:pb-3">
        <section>
          <h2 className={CHOOSE_TITLE}>{HOME.storyTitle}</h2>
          <div
            className={cx(
              PANEL_GRADIENT,
              "border border-line border-l-3 border-l-gold rounded-lg px-5 py-4 flex flex-col gap-2.5 text-[13.5px] [&_p]:text-fg [&_p]:opacity-92 h800:px-4.5 h800:py-2.5 h800:gap-1.75 h700:py-2 compact:px-3.5 compact:py-2.5 compact:gap-1.5 compact:text-[12.5px]",
            )}
          >
            {HOME_STORY.map((p) => (
              <p key={p.key}>{p.text}</p>
            ))}
          </div>
        </section>
        <section className="mt-6 h800:mt-3 compact:mt-3 flex-1 flex flex-col">
          <h2 className={CHOOSE_TITLE}>{HOME.chooseTitle}</h2>
          <div className="flex-1 flex flex-col gap-2 h800:gap-1.5">
            {CHOOSE_GUIDE.map((g) => {
              const v = versions.find((x) => x.id === g.id);
              return (
                <button
                  key={g.id}
                  type="button"
                  className={cx(
                    PANEL_GRADIENT,
                    "flex-1 flex items-center gap-3 px-3.5 py-2.5 border border-line border-l-3 border-l-(--accent) rounded-lg bg-transparent text-fg cursor-pointer text-left transition-[border-color,background] hover:border-(--accent) hover:bg-none hover:bg-gold/6 h800:py-1.5 compact:px-3 compact:py-1.5",
                  )}
                  style={{ "--accent": v.accent }}
                  onClick={() => setPage(v.id)}
                >
                  <img
                    className="w-7 h-7 object-contain rounded-[5px] shrink-0 compact:w-6 compact:h-6"
                    src={v.icon}
                    alt=""
                  />
                  <span className="font-bold text-[14.5px] text-(--accent) min-w-35 shrink-0 compact:min-w-0 compact:flex-1">
                    {v.name}
                  </span>
                  <span className="flex-1 text-[13px] text-fg opacity-90 compact:hidden">
                    {g.desc}
                  </span>
                  <ArrowRight className="text-(--accent) shrink-0" size={15} />
                </button>
              );
            })}
          </div>
        </section>
        <Banner banner={HOME_BANNERS.youtube} icon={TvMinimalPlay} compact />
        <Banner banner={HOME_BANNERS.discord} icon={Users} compact />
      </Screen>
      <section
        className={cx(SCREEN, "flex flex-col justify-center py-6 h800:py-4")}
      >
        <h2 className={CHOOSE_TITLE}>{HOME.videoTitle}</h2>
        <div className="aspect-video w-full max-w-[calc((100cqh/var(--zoom,1)-8rem)*16/9)] mx-auto overflow-hidden bg-black border border-line rounded-[10px] shadow-[0_8px_24px_color-mix(in_srgb,black_45%,transparent)]">
          <iframe
            className="block w-full h-full border-none"
            src={INTRO_VIDEO.embed}
            title={HOME.videoTitle}
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </section>
    </div>
  );
}
