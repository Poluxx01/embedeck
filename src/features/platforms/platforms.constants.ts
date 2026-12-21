import BlueskyIcon from '~icons/logos/bluesky';
import DiscordIcon from '~icons/logos/discord-icon';
import FacebookIcon from '~icons/logos/facebook';
import GoogleIcon from '~icons/logos/google-icon';
import LinkedinIcon from '~icons/logos/linkedin-icon';
import TeamsIcon from '~icons/logos/microsoft-teams';
import RedditIcon from '~icons/logos/reddit-icon';
import SignalIcon from '~icons/logos/signal';
import SlackIcon from '~icons/logos/slack-icon';
import TelegramIcon from '~icons/logos/telegram';
import WhatsappIcon from '~icons/logos/whatsapp-icon';
import ImessageIcon from '~icons/simple-icons/imessage';
import MastodonIcon from '~icons/simple-icons/mastodon';
import ThreadsIcon from '~icons/simple-icons/threads';
import XIcon from '~icons/simple-icons/x';
import { KILOBYTE, MEGABYTE } from '$constants/size.constants';
import {
  IMAGE_KEYS,
  MetaKey,
  OG_IMAGE_KEYS,
  TWITTER_IMAGE_KEYS,
  TwitterCard,
} from '$features/metadata/metadata.constants';
import type { PageMetadataType } from '$features/metadata/metadata.types';
import { readTag } from '$features/metadata/metadata.utils';

import BlueskyCard from './components/cards/BlueskyCard';
import DiscordCard from './components/cards/DiscordCard';
import FacebookCard from './components/cards/FacebookCard';
import GoogleCard from './components/cards/GoogleCard';
import ImessageCard from './components/cards/ImessageCard';
import LinkedinCard from './components/cards/LinkedinCard';
import MastodonCard from './components/cards/MastodonCard';
import RedditCard from './components/cards/RedditCard';
import SignalCard from './components/cards/SignalCard';
import SlackCard from './components/cards/SlackCard';
import TeamsCard from './components/cards/TeamsCard';
import TelegramCard from './components/cards/TelegramCard';
import ThreadsCard from './components/cards/ThreadsCard';
import WhatsappCard from './components/cards/WhatsappCard';
import XCard from './components/cards/XCard';
import {
  ColorScheme,
  Device,
  type LayoutContextType,
  PlatformId,
  type PlatformType,
  type PreviewImageType,
  PreviewLayout,
} from './platforms.types';
import {
  hasPlayerCard,
  isPlayedByDiscord,
  isPlayedByWhatsapp,
  isVideoPage,
} from './video.utils';

const WHATSAPP_MAX_BYTES = 600 * KILOBYTE;
const WHATSAPP_MAX_RATIO = 4;
const SIGNAL_SQUARE_TOLERANCE = 0.05;

export const LARGE_CARD_IMAGE = {
  height: 315,
  width: 600,
};

export const DEVICES = [
  Device.PHONE,
  Device.TABLET,
  Device.DESKTOP,
];

export const COLOR_SCHEMES = [
  ColorScheme.LIGHT,
  ColorScheme.DARK,
];

export const DEVICE_WIDTHS: Record<Device, number> = {
  [Device.DESKTOP]: 600,
  [Device.PHONE]: 375,
  [Device.TABLET]: 480,
};

const OG_FIRST_TITLE = [
  MetaKey.OG_TITLE,
  MetaKey.TWITTER_TITLE,
  MetaKey.HTML_TITLE,
];
const OG_FIRST_DESCRIPTION = [
  MetaKey.OG_DESCRIPTION,
  MetaKey.TWITTER_DESCRIPTION,
  MetaKey.DESCRIPTION,
];
const OG_ONLY_TITLE = [
  MetaKey.OG_TITLE,
  MetaKey.HTML_TITLE,
];
const OG_ONLY_DESCRIPTION = [
  MetaKey.OG_DESCRIPTION,
  MetaKey.DESCRIPTION,
];

const isAtLeast = (image: PreviewImageType, width: number, height: number) =>
  (image.width ?? width) >= width && (image.height ?? height) >= height;

const getRatio = ({
  height,
  width,
}: PreviewImageType) => width && height ? width / height : null;

const asksForLargeImage = (metadata: PageMetadataType) =>
  readTag(metadata, MetaKey.TWITTER_CARD) === TwitterCard.SUMMARY_LARGE_IMAGE;

const largeFrom = (width: number, height: number, otherwise: PreviewLayout) => ({
  image,
}: LayoutContextType) => {
  if (!image) {
    return PreviewLayout.TEXT;
  }

  return isAtLeast(image, width, height) ? PreviewLayout.LARGE : otherwise;
};

const largeWhen = (isLarge: (metadata: PageMetadataType) => boolean) => ({
  image,
  metadata,
}: LayoutContextType) => {
  if (!image) {
    return PreviewLayout.TEXT;
  }

  return isLarge(metadata) ? PreviewLayout.LARGE : PreviewLayout.THUMBNAIL;
};

const thumbnailOnly = ({
  image,
}: LayoutContextType) => image ? PreviewLayout.THUMBNAIL : PreviewLayout.TEXT;

export const PLATFORMS: PlatformType[] = [
  {
    Card: FacebookCard,
    cropsImage: true,
    descriptionKeys: OG_ONLY_DESCRIPTION,
    Icon: FacebookIcon,
    id: PlatformId.FACEBOOK,
    imageKeys: OG_IMAGE_KEYS,
    isShownWithoutTitle: true,
    isVideo: () => false,
    maxImageBytes: 8 * MEGABYTE,
    maxTextBytes: null,
    name: 'Facebook',
    resolveLayout: ({
      image,
      metadata,
    }) =>
      image && !isAtLeast(image, 200, 200)
        ? PreviewLayout.TEXT
        : largeFrom(LARGE_CARD_IMAGE.width, LARGE_CARD_IMAGE.height, PreviewLayout.THUMBNAIL)({
            image,
            metadata,
          }),
    titleKeys: OG_ONLY_TITLE,
  },
  {
    Card: XCard,
    cropsImage: true,
    descriptionKeys: [
      MetaKey.TWITTER_DESCRIPTION,
      MetaKey.OG_DESCRIPTION,
    ],
    Icon: XIcon,
    id: PlatformId.X,
    imageKeys: [
      ...TWITTER_IMAGE_KEYS,
      ...OG_IMAGE_KEYS,
    ],
    isShownWithoutTitle: false,
    isVideo: hasPlayerCard,
    maxImageBytes: 5 * MEGABYTE,
    maxTextBytes: null,
    name: 'X (Twitter)',
    resolveLayout: ({
      image,
      metadata,
    }) => {
      const isInferred = [
        MetaKey.OG_TYPE,
        MetaKey.OG_TITLE,
        MetaKey.OG_DESCRIPTION,
      ]
        .every((key) => readTag(metadata, key));

      if (!readTag(metadata, MetaKey.TWITTER_CARD) && !isInferred) {
        return PreviewLayout.NONE;
      }

      return image && isAtLeast(image, 300, 157) && asksForLargeImage(metadata)
        ? PreviewLayout.LARGE
        : PreviewLayout.THUMBNAIL;
    },
    titleKeys: [
      MetaKey.TWITTER_TITLE,
      MetaKey.OG_TITLE,
    ],
  },
  {
    Card: LinkedinCard,
    cropsImage: true,
    descriptionKeys: OG_ONLY_DESCRIPTION,
    Icon: LinkedinIcon,
    id: PlatformId.LINKEDIN,
    imageKeys: OG_IMAGE_KEYS,
    isShownWithoutTitle: true,
    isVideo: () => false,
    maxImageBytes: 5 * MEGABYTE,
    maxTextBytes: null,
    name: 'LinkedIn',
    resolveLayout: thumbnailOnly,
    titleKeys: OG_ONLY_TITLE,
  },
  {
    Card: DiscordCard,
    cropsImage: false,
    descriptionKeys: OG_FIRST_DESCRIPTION,
    Icon: DiscordIcon,
    id: PlatformId.DISCORD,
    imageKeys: IMAGE_KEYS,
    isShownWithoutTitle: false,
    isVideo: isPlayedByDiscord,
    maxImageBytes: null,
    maxTextBytes: {
      description: 350,
      title: 70,
    },
    name: 'Discord',
    resolveLayout: largeWhen((metadata) => asksForLargeImage(metadata) || isPlayedByDiscord(metadata)),
    titleKeys: OG_FIRST_TITLE,
  },
  {
    Card: SlackCard,
    cropsImage: false,
    descriptionKeys: OG_FIRST_DESCRIPTION,
    Icon: SlackIcon,
    id: PlatformId.SLACK,
    imageKeys: IMAGE_KEYS,
    isShownWithoutTitle: false,
    isVideo: isVideoPage,
    maxImageBytes: null,
    maxTextBytes: null,
    name: 'Slack',
    resolveLayout: largeWhen((metadata) => asksForLargeImage(metadata) || isVideoPage(metadata)),
    titleKeys: OG_FIRST_TITLE,
  },
  {
    Card: WhatsappCard,
    cropsImage: true,
    descriptionKeys: OG_ONLY_DESCRIPTION,
    Icon: WhatsappIcon,
    id: PlatformId.WHATSAPP,
    imageKeys: OG_IMAGE_KEYS,
    isShownWithoutTitle: false,
    isVideo: isPlayedByWhatsapp,
    maxImageBytes: WHATSAPP_MAX_BYTES,
    maxTextBytes: null,
    name: 'WhatsApp',
    resolveLayout: ({
      image,
    }) => {
      if (!image) {
        return PreviewLayout.TEXT;
      }

      const isWideEnough = isAtLeast(image, 300, 0) && (getRatio(image) ?? 0) <= WHATSAPP_MAX_RATIO;
      const isLightEnough = (image.bytes ?? 0) <= WHATSAPP_MAX_BYTES;

      return isWideEnough && isLightEnough ? PreviewLayout.LARGE : PreviewLayout.THUMBNAIL;
    },
    titleKeys: OG_ONLY_TITLE,
  },
  {
    Card: TelegramCard,
    cropsImage: false,
    descriptionKeys: OG_FIRST_DESCRIPTION,
    Icon: TelegramIcon,
    id: PlatformId.TELEGRAM,
    imageKeys: IMAGE_KEYS,
    isShownWithoutTitle: false,
    isVideo: isVideoPage,
    maxImageBytes: null,
    maxTextBytes: null,
    name: 'Telegram',
    resolveLayout: (context) => {
      if (!context.image) {
        return PreviewLayout.TEXT;
      }

      return getRatio(context.image) === 1 && !asksForLargeImage(context.metadata)
        ? PreviewLayout.THUMBNAIL
        : PreviewLayout.LARGE;
    },
    titleKeys: OG_FIRST_TITLE,
  },
  {
    Card: ImessageCard,
    cropsImage: true,
    descriptionKeys: OG_ONLY_DESCRIPTION,
    Icon: ImessageIcon,
    iconClassName: 'text-brand-imessage',
    id: PlatformId.IMESSAGE,
    imageKeys: OG_IMAGE_KEYS,
    isShownWithoutTitle: true,
    isVideo: () => false,
    maxImageBytes: 10 * MEGABYTE,
    maxTextBytes: null,
    name: 'iMessage',
    resolveLayout: largeFrom(150, 0, PreviewLayout.THUMBNAIL),
    titleKeys: OG_ONLY_TITLE,
  },
  {
    Card: SignalCard,
    cropsImage: false,
    descriptionKeys: OG_ONLY_DESCRIPTION,
    Icon: SignalIcon,
    id: PlatformId.SIGNAL,
    imageKeys: [
      MetaKey.OG_IMAGE,
      MetaKey.OG_IMAGE_URL,
    ],
    isShownWithoutTitle: false,
    isVideo: () => false,
    maxImageBytes: MEGABYTE,
    maxTextBytes: null,
    name: 'Signal',
    resolveLayout: ({
      image,
      metadata,
    }) => {
      const ratio = image && getRatio(image);
      const isSquare = ratio !== null && Math.abs(1 - ratio) < SIGNAL_SQUARE_TOLERANCE;

      return image && isSquare
        ? PreviewLayout.THUMBNAIL
        : largeFrom(200, 200, PreviewLayout.THUMBNAIL)({
            image,
            metadata,
          });
    },
    titleKeys: OG_ONLY_TITLE,
  },
  {
    Card: TeamsCard,
    cropsImage: true,
    descriptionKeys: [
      MetaKey.TWITTER_DESCRIPTION,
      MetaKey.OG_DESCRIPTION,
      MetaKey.DESCRIPTION,
    ],
    Icon: TeamsIcon,
    id: PlatformId.TEAMS,
    imageKeys: [
      ...TWITTER_IMAGE_KEYS,
      ...OG_IMAGE_KEYS,
    ],
    isShownWithoutTitle: false,
    isVideo: () => false,
    maxImageBytes: null,
    maxTextBytes: null,
    name: 'Microsoft Teams',
    resolveLayout: thumbnailOnly,
    titleKeys: [
      MetaKey.TWITTER_TITLE,
      MetaKey.OG_TITLE,
      MetaKey.HTML_TITLE,
    ],
  },
  {
    Card: BlueskyCard,
    cropsImage: true,
    descriptionKeys: OG_FIRST_DESCRIPTION,
    Icon: BlueskyIcon,
    id: PlatformId.BLUESKY,
    imageKeys: IMAGE_KEYS,
    isShownWithoutTitle: true,
    isVideo: () => false,
    maxImageBytes: null,
    maxTextBytes: null,
    name: 'Bluesky',
    resolveLayout: ({
      image,
    }) => image ? PreviewLayout.LARGE : PreviewLayout.TEXT,
    titleKeys: OG_FIRST_TITLE,
  },
  {
    Card: MastodonCard,
    cropsImage: true,
    descriptionKeys: OG_ONLY_DESCRIPTION,
    Icon: MastodonIcon,
    iconClassName: 'text-brand-mastodon',
    id: PlatformId.MASTODON,
    imageKeys: OG_IMAGE_KEYS,
    isShownWithoutTitle: false,
    isVideo: () => false,
    maxImageBytes: 8 * MEGABYTE,
    maxTextBytes: null,
    name: 'Mastodon',
    resolveLayout: ({
      image,
    }) => {
      if (!image) {
        return PreviewLayout.TEXT;
      }

      return (getRatio(image) ?? Infinity) > 1 ? PreviewLayout.LARGE : PreviewLayout.THUMBNAIL;
    },
    titleKeys: OG_ONLY_TITLE,
  },
  {
    Card: ThreadsCard,
    cropsImage: true,
    descriptionKeys: OG_ONLY_DESCRIPTION,
    Icon: ThreadsIcon,
    id: PlatformId.THREADS,
    imageKeys: OG_IMAGE_KEYS,
    isShownWithoutTitle: true,
    isVideo: () => false,
    maxImageBytes: 8 * MEGABYTE,
    maxTextBytes: null,
    name: 'Threads',
    resolveLayout: largeFrom(200, 200, PreviewLayout.TEXT),
    titleKeys: OG_ONLY_TITLE,
  },
  {
    Card: RedditCard,
    cropsImage: true,
    descriptionKeys: OG_FIRST_DESCRIPTION,
    Icon: RedditIcon,
    id: PlatformId.REDDIT,
    imageKeys: IMAGE_KEYS,
    isShownWithoutTitle: true,
    isVideo: () => false,
    maxImageBytes: 8 * MEGABYTE,
    maxTextBytes: null,
    name: 'Reddit',
    resolveLayout: largeFrom(200, 200, PreviewLayout.TEXT),
    titleKeys: OG_FIRST_TITLE,
  },
  {
    Card: GoogleCard,
    cropsImage: false,
    descriptionKeys: [
      MetaKey.DESCRIPTION,
      MetaKey.OG_DESCRIPTION,
    ],
    Icon: GoogleIcon,
    id: PlatformId.GOOGLE,
    imageKeys: [],
    isShownWithoutTitle: true,
    isVideo: () => false,
    maxImageBytes: null,
    maxTextBytes: null,
    name: 'Google',
    resolveLayout: () => PreviewLayout.TEXT,
    titleKeys: [
      MetaKey.HTML_TITLE,
      MetaKey.OG_TITLE,
    ],
  },
];
