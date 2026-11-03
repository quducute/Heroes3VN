import { useState, useEffect, useContext } from "react";
import { Animated, View, Pressable, Platform, Image } from "react-native";
import { Icon } from "./Icon";
import { colors } from "../theme";
import { cls, shadow } from "../styles";
import { NavContext } from "./ui";
import pandora from "@shared/assets/icons/pandora.webp";

export function ScrollButtons({ scrollRef, canUp, canDown, bottom }) {
  const navigate = useContext(NavContext);
  const show = canUp || canDown;
  const [anim] = useState(() => new Animated.Value(0));

  useEffect(() => {
    Animated.timing(anim, {
      toValue: show ? 1 : 0,
      duration: 200,
      useNativeDriver: Platform.OS !== "web",
    }).start();
  }, [show, anim]);

  return (
    <View
      className={cls.scrollMenu}
      style={{ bottom: 14 + bottom }}
      pointerEvents="box-none"
    >
      <Animated.View
        className={cls.scrollCircle}
        style={[
          shadow,
          {
            opacity: anim,
            transform: [
              {
                translateY: anim.interpolate({
                  inputRange: [0, 1],
                  outputRange: [14, 0],
                }),
              },
            ],
          },
        ]}
        pointerEvents={show ? "auto" : "none"}
      >
        <Pressable
          className={canUp ? cls.scrollUp : cls.scrollUpOff}
          accessibilityLabel="Lên đầu trang"
          disabled={!canUp}
          onPress={() => scrollRef.current?.scrollTo({ y: 0, animated: true })}
        >
          <Icon name="chevron-up" size={18} color={colors.goldBright} />
        </Pressable>
        <Pressable
          className={canDown ? cls.scrollDown : cls.scrollDownOff}
          accessibilityLabel="Xuống cuối trang"
          disabled={!canDown}
          onPress={() => scrollRef.current?.scrollToEnd({ animated: true })}
        >
          <Icon name="chevron-down" size={18} color={colors.goldBright} />
        </Pressable>
      </Animated.View>
      <Pressable
        className={cls.scrollBtn}
        style={shadow}
        accessibilityLabel="Hộp Pandora"
        onPress={() => navigate("secret")}
      >
        <Image className="w-7 h-7" source={pandora} />
      </Pressable>
    </View>
  );
}
