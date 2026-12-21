import type { ReactNode } from 'react';

import { i18n } from '$i18n/i18n';

import Avatar from './Avatar';

type ThreadPostPropsType = {
  children: ReactNode;
  handle: string;
};

const ThreadPost = ({
  children,
  handle,
}: ThreadPostPropsType) => (
  <article className="flex gap-3">
    <Avatar />
    <div className="min-w-0 flex-1">
      <p className="flex gap-1 text-[15px]/5 text-app-muted">
        <span className="truncate font-bold text-app-text">{i18n.t('preview.author')}</span>
        <bdi className="truncate">{handle}</bdi>
        <span aria-hidden={true}>·</span>
        <span className="shrink-0">{i18n.t('preview.postedAgo')}</span>
      </p>
      {children}
    </div>
  </article>
);

export default ThreadPost;
