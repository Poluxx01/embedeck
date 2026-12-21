import {
  CopyIcon,
  ImageIcon,
  PanelTopIcon,
  RotateCcwIcon,
} from 'lucide-react';
import { toast } from 'sonner';

import { i18n } from '$i18n/i18n';
import Button, { ButtonVariant } from '$components/Button';
import ToggleGroup from '$components/ToggleGroup';
import { MAX_DESCRIPTION_LENGTH, MAX_TITLE_LENGTH } from '$features/audit/audit.utils';
import {
  IMAGE_KEYS,
  MetaKey,
  TwitterCard,
} from '$features/metadata/metadata.constants';
import type { MetadataOverridesType, PageMetadataType } from '$features/metadata/metadata.types';
import { applyOverrides, readTag } from '$features/metadata/metadata.utils';
import { describeError, logError } from '$utils/error.utils';

import { buildTagsHtml } from '../tags-html.utils';
import EditorField from './EditorField';

type EditorPanelPropsType = {
  metadata: PageMetadataType;
  onChange: (overrides: MetadataOverridesType) => void;
  overrides: MetadataOverridesType;
};

const EditorPanel = ({
  metadata,
  onChange,
  overrides,
}: EditorPanelPropsType) => {
  const read = (override: string | undefined, ...keys: MetaKey[]) => override ?? readTag(metadata, ...keys) ?? '';
  const html = buildTagsHtml(applyOverrides(metadata, overrides));
  const card = overrides.card ?? readTag(metadata, MetaKey.TWITTER_CARD);

  const copyHtml = async () => {
    try {
      await navigator.clipboard.writeText(html);
      toast.success(i18n.t('editor.copied'));
    } catch (e: unknown) {
      logError('The tags could not be copied', e);
      toast.error(i18n.t('editor.copyFailed'), {
        description: describeError(e),
      });
    }
  };

  return (
    <div className="space-y-4">
      <EditorField
        isMultiline={false}
        label={i18n.t('editor.title')}
        maxLength={MAX_TITLE_LENGTH}
        onChange={(title) => {
          onChange({
            ...overrides,
            title,
          });
        }}
        value={read(overrides.title, MetaKey.OG_TITLE, MetaKey.TWITTER_TITLE, MetaKey.HTML_TITLE)}
      />
      <EditorField
        isMultiline={true}
        label={i18n.t('editor.description')}
        maxLength={MAX_DESCRIPTION_LENGTH}
        onChange={(description) => {
          onChange({
            ...overrides,
            description,
          });
        }}
        value={read(overrides.description, MetaKey.OG_DESCRIPTION, MetaKey.TWITTER_DESCRIPTION, MetaKey.DESCRIPTION)}
      />
      <EditorField
        dir="ltr"
        inputMode="url"
        isMultiline={false}
        label={i18n.t('editor.image')}
        maxLength={null}
        onChange={(image) => {
          onChange({
            ...overrides,
            image,
          });
        }}
        value={read(overrides.image, ...IMAGE_KEYS)}
      />
      <EditorField
        isMultiline={false}
        label={i18n.t('editor.siteName')}
        maxLength={null}
        onChange={(siteName) => {
          onChange({
            ...overrides,
            siteName,
          });
        }}
        value={read(overrides.siteName, MetaKey.OG_SITE_NAME)}
      />
      <EditorField
        dir="ltr"
        isMultiline={false}
        label={i18n.t('editor.themeColor')}
        maxLength={null}
        onChange={(themeColor) => {
          onChange({
            ...overrides,
            themeColor,
          });
        }}
        value={read(overrides.themeColor, MetaKey.THEME_COLOR)}
      />
      <div className="flex items-center justify-between gap-3">
        <span className="text-[13px] font-medium">{i18n.t('editor.card')}</span>
        <ToggleGroup
          hasVisibleLabels={true}
          label={i18n.t('editor.card')}
          onToggle={(value) => {
            onChange({
              ...overrides,
              card: value,
            });
          }}
          options={[
            {
              Icon: PanelTopIcon,
              label: i18n.t('editor.cardLarge'),
              value: TwitterCard.SUMMARY_LARGE_IMAGE,
            },
            {
              Icon: ImageIcon,
              label: i18n.t('editor.cardSmall'),
              value: TwitterCard.SUMMARY,
            },
          ]}
          selected={Object.values(TwitterCard).filter((value) => value === card)}
        />
      </div>
      <section aria-labelledby="editor-html">
        <h3 className="mb-1 text-[13px] font-medium" id="editor-html">{i18n.t('editor.html')}</h3>
        <pre
          className="max-h-64 overflow-auto rounded-control border border-border bg-background p-3 font-mono text-xs/5 break-all whitespace-pre-wrap"
          dir="ltr"
          tabIndex={0}
        >
          {html}
        </pre>
      </section>
      <div className="flex flex-wrap gap-2">
        <Button
          className="cursor-copy"
          Icon={CopyIcon}
          label={i18n.t('editor.copy')}
          onClick={() => void copyHtml()}
          variant={ButtonVariant.PRIMARY}
        />
        <Button
          disabled={Object.keys(overrides).length === 0}
          Icon={RotateCcwIcon}
          label={i18n.t('editor.reset')}
          onClick={() => {
            onChange({});
          }}
          variant={ButtonVariant.OUTLINE}
        />
      </div>
    </div>
  );
};

export default EditorPanel;
