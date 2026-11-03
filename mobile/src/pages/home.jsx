import { useState } from "react";
import {
  Pressable,
  View,
  Image,
  Text,
  useWindowDimensions,
} from "react-native";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import { colors, mix } from "../theme";
import { P, openUrl, Note, Section, CopyButton } from "../components/ui";
import { versions } from "@shared/data/versions.js";
import { CHOOSE_GUIDE } from "@shared/data/choose.jsx";
import {
  HOME,
  HOME_BANNERS,
  HOME_STORY,
  homeNote,
} from "@shared/data/content/home.jsx";
import { UPCOMING_LATEST } from "@shared/data/content/upcoming.jsx";
import { INTRO_VIDEO } from "@shared/data/social.js";
import { UPCOMING_ITEM, versionOf } from "./index";
import { CardLatest } from "../components/ModLatest";
import { cls } from "../styles";

function VersionTile({ item, width, onPress }) {
  return (
    <Pressable
      className={cls.versionTile}
      style={{ borderTopColor: item.accent, width }}
      onPress={onPress}
    >
      <Image source={item.img} className={cls.tileIcon} resizeMode="contain" />
      <Text
        className={cls.tileName}
        style={{ color: item.accent }}
        numberOfLines={1}
      >
        {item.name}
      </Text>
      <Text className={cls.tileSub} numberOfLines={1}>
        {item.subtitle}
      </Text>
      {item.latest ?? <CardLatest id={item.id} accent={item.accent} />}
    </Pressable>
  );
}

const LINKS_OPEN = "bằng trình duyệt mặc định của máy";

function HomeBanner({ icon, banner, buttonIcon, compact }) {
  const { title, desc, url, buttonText } = banner;
  const button = (
    <Pressable
      className={compact ? cls.bannerBtnCompact : cls.supportBtn}
      onPress={() => openUrl(url)}
    >
      <MaterialCommunityIcons
        name={buttonIcon}
        size={15}
        color={mix("goldenrod", 0.15)}
      />
      <Text className={cls.supportBtnText}>{buttonText}</Text>
    </Pressable>
  );
  if (compact)
    return (
      <View className={cls.bannerCompact}>
        <MaterialCommunityIcons name={icon} size={20} color={colors.gold} />
        <Text className={cls.bannerCompactTitle}>{title}</Text>
        {button}
      </View>
    );
  return (
    <View className={cls.supportCard}>
      <View className={cls.supportHead}>
        <MaterialCommunityIcons name={icon} size={20} color={colors.gold} />
        <Text className={cls.supportTitle}>{title}</Text>
      </View>
      <P className={cls.supportDesc}>{desc}</P>
      <View className={cls.supportBtnRow}>
        <CopyButton text={url} />
        {button}
      </View>
    </View>
  );
}

function FitScreen({ height, children }) {
  const [width, setWidth] = useState(0);
  const [fit, setFit] = useState({ key: "", scale: 1, inner: 0 });
  const key = `${width}x${height}`;
  const scale = fit.key === key ? fit.scale : 1;
  const inner = fit.key === key ? fit.inner : 0;
  const onInner = (e) => {
    const h = e.nativeEvent.layout.height;
    if (!h || !height) return;
    const next = Math.min(scale, height / h);
    setFit({ key, scale: next, inner: h });
  };
  return (
    <View
      style={{ height, overflow: "hidden" }}
      onLayout={(e) => setWidth(e.nativeEvent.layout.width)}
    >
      {width > 0 && height > 0 ? (
        <View
          onLayout={onInner}
          style={{
            position: "absolute",
            left: 0,
            top: Math.max(0, (height - inner * scale) / 2),
            width: width / scale,
            transform: [{ scale }],
            transformOrigin: "top left",
            opacity: inner ? 1 : 0,
          }}
        >
          {children}
        </View>
      ) : null}
    </View>
  );
}

export function HomeScreen({ onNavigate, screenHeight = 0 }) {
  const tile = useWindowDimensions().width >= 600 ? "32.3%" : "48.5%";
  return (
    <View>
      <FitScreen height={screenHeight}>
        <View className={cls.hero}>
          <Text className={cls.heroTitle}>{HOME.title}</Text>
          <P className={cls.heroText}>{HOME.tagline}</P>
        </View>

        <Note>
          <P>{homeNote(LINKS_OPEN)}</P>
        </Note>

        <View className={cls.versionGrid}>
          {versions.map((v) => (
            <VersionTile
              key={v.id}
              item={{ ...v, img: v.icon }}
              width={tile}
              onPress={() => onNavigate(v.id)}
            />
          ))}
          <VersionTile
            width={tile}
            item={{
              ...UPCOMING_ITEM,
              latest: (
                <Text className={cls.versionLatest} numberOfLines={2}>
                  {UPCOMING_LATEST}
                </Text>
              ),
            }}
            onPress={() => onNavigate(UPCOMING_ITEM.id)}
          />
        </View>

        <HomeBanner
          icon="monitor-share"
          banner={HOME_BANNERS.support}
          buttonIcon="facebook"
        />
      </FitScreen>

      <FitScreen height={screenHeight}>
        <Section title={HOME.storyTitle}>
          <View className={cls.storyBox}>
            {HOME_STORY.map((p) => (
              <P key={p.key}>{p.text}</P>
            ))}
          </View>
        </Section>

        <Section title={HOME.chooseTitle}>
          {CHOOSE_GUIDE.map((g) => {
            const v = versionOf(g.id);
            return (
              <Pressable
                key={g.id}
                className={cls.chooseRow}
                style={{ borderLeftColor: v.accent }}
                onPress={() => onNavigate(g.id)}
              >
                <Image source={v.icon} className={cls.chooseIcon} />
                <Text className={cls.chooseName} style={{ color: v.accent }}>
                  {v.name}
                </Text>
                <MaterialCommunityIcons
                  name="chevron-right"
                  size={18}
                  color={colors.muted}
                />
              </Pressable>
            );
          })}
        </Section>

        <HomeBanner
          icon="youtube"
          banner={HOME_BANNERS.youtube}
          buttonIcon="youtube"
          compact
        />

        <HomeBanner
          icon="account-group"
          banner={HOME_BANNERS.discord}
          buttonIcon="forum"
          compact
        />
      </FitScreen>

      <FitScreen height={screenHeight}>
        <Section title={HOME.videoTitle}>
          <Pressable
            className={cls.videoBox}
            style={{ maxWidth: Math.max(screenHeight - 90, 120) * (16 / 9) }}
            onPress={() => openUrl(INTRO_VIDEO.url)}
            accessibilityRole="link"
            accessibilityLabel={HOME.videoTitle}
          >
            <Image
              source={{ uri: INTRO_VIDEO.thumb }}
              className={cls.videoThumb}
              resizeMode="cover"
            />
            <View className={cls.videoPlay}>
              <MaterialCommunityIcons name="youtube" size={64} color="red" />
            </View>
          </Pressable>
        </Section>
      </FitScreen>
    </View>
  );
}
