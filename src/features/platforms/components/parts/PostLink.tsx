import { cn } from '$utils/css.utils';

type PostLinkPropsType = {
  className?: string;
  url: string;
};

const PostLink = ({
  className,
  url,
}: PostLinkPropsType) => (
  <p className={cn('line-clamp-2 text-[15px]/5 break-all text-app-accent', className)} dir="ltr">{url}</p>
);

export default PostLink;
