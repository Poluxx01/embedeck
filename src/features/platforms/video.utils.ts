import { MetaKey, TwitterCard } from '$features/metadata/metadata.constants';
import type { PageMetadataType } from '$features/metadata/metadata.types';
import { readTag } from '$features/metadata/metadata.utils';
import { getDisplayHost } from '$utils/url.utils';

const VIDEO_FILE = /\.(?:mp4|webm|mov)(?:[?#]|$)/i;
const VIDEO_KEYS = [
  MetaKey.OG_VIDEO,
  MetaKey.OG_VIDEO_URL,
  MetaKey.OG_VIDEO_SECURE_URL,
  MetaKey.TWITTER_PLAYER_STREAM,
];

const DISCORD_PLAYER_COLORS: Record<string, string> = {
  'youtube.com': '#ff0000',
};

const WHATSAPP_PLAYERS: Record<string, true> = {
  'facebook.com': true,
  'instagram.com': true,
  'youtube.com': true,
};

export const hasPlayerCard = (metadata: PageMetadataType) =>
  readTag(metadata, MetaKey.TWITTER_CARD) === TwitterCard.PLAYER;

export const isVideoPage = (metadata: PageMetadataType) =>
  hasPlayerCard(metadata) ||
  /^video(?:\.|$)/.test(readTag(metadata, MetaKey.OG_TYPE) ?? '');

export const readDiscordPlayerColor = (metadata: PageMetadataType) =>
  isVideoPage(metadata) ? (DISCORD_PLAYER_COLORS[getDisplayHost(metadata.url)] ?? null) : null;

export const isPlayedByWhatsapp = (metadata: PageMetadataType) =>
  isVideoPage(metadata) && Object.hasOwn(WHATSAPP_PLAYERS, getDisplayHost(metadata.url));

export const isPlayedByDiscord = (metadata: PageMetadataType) =>
  isVideoPage(metadata) &&
  (readDiscordPlayerColor(metadata) !== null || VIDEO_FILE.test(readTag(metadata, ...VIDEO_KEYS) ?? ''));
