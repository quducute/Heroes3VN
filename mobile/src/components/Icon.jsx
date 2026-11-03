import {
  Check,
  CheckCheck,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Copy,
  Download,
  ExternalLink,
  Heart,
  House,
  Info,
  Layers,
  LayoutGrid,
  Lightbulb,
  Link2,
  ListChecks,
  Menu,
  MessageSquareWarning,
  PartyPopper,
  Pin,
  PinOff,
  RefreshCw,
  RotateCcw,
  ScreenShare,
  ScrollText,
  Search,
  Settings,
  Share2,
  SlidersHorizontal,
  Trash2,
  TvMinimalPlay,
  Type,
  Users,
  X,
} from "lucide-react-native";

const ICONS = {
  "account-group": Users,
  check: Check,
  "check-all": CheckCheck,
  "check-bold": Check,
  "chevron-down": ChevronDown,
  "chevron-right": ChevronRight,
  "chevron-up": ChevronUp,
  close: X,
  "cog-outline": Settings,
  "content-copy": Copy,
  download: Download,
  "format-list-checks": ListChecks,
  "format-size": Type,
  "heart-outline": Heart,
  "home-outline": House,
  "information-outline": Info,
  "layers-outline": Layers,
  "lightbulb-outline": Lightbulb,
  "link-variant": Link2,
  magnify: Search,
  menu: Menu,
  "message-alert-outline": MessageSquareWarning,
  "monitor-share": ScreenShare,
  "open-in-new": ExternalLink,
  "party-popper": PartyPopper,
  pin: Pin,
  "pin-off-outline": PinOff,
  "pin-outline": Pin,
  restore: RotateCcw,
  "share-variant-outline": Share2,
  "text-box-outline": ScrollText,
  "trash-can-outline": Trash2,
  tune: SlidersHorizontal,
  update: RefreshCw,
  "view-grid-outline": LayoutGrid,
  youtube: TvMinimalPlay,
};

const BOLD = new Set(["check-bold", "pin"]);

export function Icon({ name, size = 20, color, style }) {
  const Glyph = ICONS[name] ?? Info;
  return (
    <Glyph
      size={size}
      color={color}
      strokeWidth={BOLD.has(name) ? 2.75 : 2}
      fill={name === "pin" ? color : "none"}
      style={style}
    />
  );
}
