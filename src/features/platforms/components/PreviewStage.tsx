import { CopyIcon, DownloadIcon } from 'lucide-react';
import { useRef, useState } from 'react';
import { toast } from 'sonner';

import { i18n } from '$i18n/i18n';
import IconButton from '$components/IconButton';
import {
  copyImage,
  downloadBlob,
  ImageAccessDeniedError,
  renderPreview,
} from '$features/export/export-preview.utils';
import { logError } from '$utils/error.utils';

import { DEVICE_WIDTHS } from '../platforms.constants';
import {
  type ColorScheme,
  type Device,
  type LinkPreviewType,
  type PlatformType,
  PreviewLayout,
} from '../platforms.types';
import { DEVICE_ICONS, SCHEME_ICONS } from './display-options.constants';

enum ExportAction {
  COPY = 'copy',
  DOWNLOAD = 'download',
}

type PreviewStagePropsType = {
  availableWidth: number;
  device: Device;
  platform: PlatformType;
  preview: LinkPreviewType;
  scheme: ColorScheme;
};

const PreviewStage = ({
  availableWidth,
  device,
  platform,
  preview,
  scheme,
}: PreviewStagePropsType) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [
    pendingAction,
    setPendingAction,
  ] = useState<ExportAction | null>(null);
  const DeviceIcon = DEVICE_ICONS[device];
  const SchemeIcon = SCHEME_ICONS[scheme];
  const width = DEVICE_WIDTHS[device];

  const runExport = async (action: ExportAction) => {
    if (!stageRef.current) {
      return;
    }

    setPendingAction(action);

    try {
      const image = renderPreview(stageRef.current);

      if (action === ExportAction.COPY) {
        await copyImage(image);
        toast.success(i18n.t('export.copied'));
      } else {
        downloadBlob(await image, `${preview.host}-${platform.id}-${device}-${scheme}.png`);
        toast.success(i18n.t('export.downloaded'));
      }
    } catch (e: unknown) {
      logError('The preview could not be exported', e);
      toast.error(i18n.t('export.failed'), {
        description: i18n.t(e instanceof ImageAccessDeniedError ? 'export.accessDenied' : 'export.failedHelp'),
      });
    } finally {
      setPendingAction(null);
    }
  };

  return (
    <figure className="max-w-full">
      <figcaption className="mb-1 flex items-center gap-1.5 text-xs text-muted-foreground">
        <DeviceIcon aria-hidden={true} className="size-3.5" />
        {i18n.t(`device.${device}`)}
        <SchemeIcon aria-hidden={true} className="ms-1.5 size-3.5" />
        {i18n.t(`scheme.${scheme}`)}
        <span className="ms-auto flex">
          <IconButton
            className="size-8 cursor-copy"
            disabled={pendingAction === ExportAction.DOWNLOAD}
            Icon={CopyIcon}
            isPending={pendingAction === ExportAction.COPY}
            label={i18n.t('export.copy')}
            onClick={() => void runExport(ExportAction.COPY)}
          />
          <IconButton
            className="size-8"
            disabled={pendingAction === ExportAction.COPY}
            Icon={DownloadIcon}
            isPending={pendingAction === ExportAction.DOWNLOAD}
            label={i18n.t('export.download')}
            onClick={() => void runExport(ExportAction.DOWNLOAD)}
          />
        </span>
      </figcaption>
      <div style={{
        zoom: Math.min(1, availableWidth / width),
      }}
      >
        <div
          className="overflow-hidden rounded-2xl bg-app p-4 font-app text-app-text outline -outline-offset-1 outline-foreground/10"
          data-platform={platform.id}
          ref={stageRef}
          style={{
            colorScheme: scheme,
            width,
          }}
        >
          <platform.Card device={device} preview={preview} />
        </div>
      </div>
      {preview.layout === PreviewLayout.NONE && (
        <p className="mt-2 text-xs text-muted-foreground">{i18n.t('preview.noCard')}</p>
      )}
    </figure>
  );
};

export default PreviewStage;
