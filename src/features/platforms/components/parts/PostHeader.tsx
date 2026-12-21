import { i18n } from '$i18n/i18n';

import Avatar from './Avatar';

type PostHeaderPropsType = {
  detail: string;
};

const PostHeader = ({
  detail,
}: PostHeaderPropsType) => (
  <div className="flex items-center gap-2.5">
    <Avatar />
    <div className="min-w-0 text-[15px]/5">
      <p className="truncate font-semibold text-app-text">{i18n.t('preview.author')}</p>
      <p className="truncate text-[13px]/4 text-app-muted"><bdi>{detail}</bdi></p>
    </div>
  </div>
);

export default PostHeader;
