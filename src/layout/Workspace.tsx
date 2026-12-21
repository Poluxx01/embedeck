import { useMemo } from 'react';

import { i18n } from '$i18n/i18n';
import {
  auditCrawl,
  auditMetadata,
  sortIssues,
} from '$features/audit/audit.utils';
import AuditPanel from '$features/audit/components/AuditPanel';
import EditorPanel from '$features/editor/components/EditorPanel';
import { draftItem } from '$features/editor/draft.constants';
import CrawlProblem from '$features/inspection/components/CrawlProblem';
import OpenTabNotice from '$features/inspection/components/OpenTabNotice';
import {
  CrawlStatus,
  type InspectionStatus,
  type InspectionType,
} from '$features/inspection/inspection.types';
import { useImageProbes } from '$features/inspection/useImageProbes';
import { applyOverrides, listImageUrls } from '$features/metadata/metadata.utils';
import PreviewList from '$features/platforms/components/PreviewList';
import { useDebouncedValue } from '$hooks/useDebouncedValue';
import { useMediaQuery } from '$hooks/useMediaQuery';

import LoadingState from './LoadingState';
import PreviewToolbar from './PreviewToolbar';
import type { WorkspaceStateType } from './useWorkspaceState';
import ViewTabs from './ViewTabs';
import { WorkspaceView } from './workspace-view.constants';

const WIDE_LAYOUT_QUERY = '(min-width: 64rem)';
const IMAGE_TYPING_DELAY = 400;
const URL_SEPARATOR = '\n';

type WorkspacePropsType = {
  inspection: Extract<InspectionType, {
    status: InspectionStatus.READY;
  }>;
  revision: number;
  state: WorkspaceStateType;
};

const Workspace = ({
  inspection: {
    crawl,
    page,
    url,
  },
  revision,
  state,
}: WorkspacePropsType) => {
  const isWide = useMediaQuery(WIDE_LAYOUT_QUERY);
  const {
    draft,
    preferences,
    setDraft,
    setView,
    view,
  } = state;
  const settledDraft = useDebouncedValue(draft, IMAGE_TYPING_DELAY);

  const crawled = crawl?.status === CrawlStatus.OK ? crawl.metadata : null;
  const crawlProblem = crawl && crawl.status !== CrawlStatus.OK ? crawl : null;
  const original = crawlProblem ? page : crawled;
  const overrides = draft.url === url ? draft.overrides : draftItem.fallback.overrides;
  const isImageSettled = overrides.image !== undefined && settledDraft.url === url;
  const image = isImageSettled ? settledDraft.overrides.image : undefined;

  const metadata = useMemo(
    () => original && applyOverrides(original, {
      ...overrides,
      image,
    }),
    [
      image,
      original,
      overrides,
    ],
  );

  const imageUrlList = metadata ? listImageUrls(metadata).join(URL_SEPARATOR) : '';
  const imageUrls = useMemo(() => imageUrlList ? imageUrlList.split(URL_SEPARATOR) : [], [
    imageUrlList,
  ]);
  const probes = useImageProbes(imageUrls, revision);

  const issues = useMemo(() => sortIssues([
    ...(page ? auditCrawl(page, crawl) : []),
    ...(metadata
      ? auditMetadata({
          metadata,
          probes,
        })
      : []),
  ]), [
    crawl,
    metadata,
    page,
    probes,
  ]);

  const toolbar = <PreviewToolbar isWide={isWide} state={state} />;

  const previews = (
    <>
      {metadata && crawlProblem && <OpenTabNotice crawl={crawlProblem} isDetailed={!isWide} url={url} />}
      {metadata && <PreviewList metadata={metadata} preferences={preferences} probes={probes} />}
      {!metadata && crawlProblem && <CrawlProblem crawl={crawlProblem} url={url} />}
      {!metadata && !crawl && <LoadingState />}
    </>
  );

  const audit = {
    content: (
      <AuditPanel
        crawl={crawl}
        isComplete={metadata !== null && crawled !== null && imageUrls.every((imageUrl) => imageUrl in probes)}
        issues={issues}
        url={url}
      />
    ),
    count: issues.length,
    id: WorkspaceView.AUDIT,
    label: i18n.t('view.audit'),
  };

  const editor = {
    content: original && (
      <EditorPanel
        metadata={original}
        onChange={(next) => void setDraft({
          overrides: next,
          url,
        })}
        overrides={overrides}
      />
    ),
    count: null,
    id: WorkspaceView.EDITOR,
    label: i18n.t('view.editor'),
  };

  if (!isWide) {
    return (
      <ViewTabs
        className="flex-1"
        onChange={setView}
        selected={view}
        views={[
          {
            content: (
              <div className="space-y-5">
                {toolbar}
                {previews}
              </div>
            ),
            count: null,
            id: WorkspaceView.PREVIEWS,
            label: i18n.t('view.previews'),
          },
          audit,
          editor,
        ]}
      />
    );
  }

  return (
    <div className="grid min-h-0 flex-1 grid-cols-[24rem_minmax(0,1fr)]">
      <ViewTabs
        className="border-e border-border bg-card"
        onChange={setView}
        selected={view === WorkspaceView.PREVIEWS ? WorkspaceView.AUDIT : view}
        views={[
          audit,
          editor,
        ]}
      />
      <main className="flex min-h-0 flex-col">
        <div className="border-b border-border px-5 py-3">{toolbar}</div>
        <div className="min-h-0 flex-1 overflow-y-auto p-5">{previews}</div>
      </main>
    </div>
  );
};

export default Workspace;
