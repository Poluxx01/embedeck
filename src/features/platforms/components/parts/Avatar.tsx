import { cn } from '$utils/css.utils';

type AvatarPropsType = {
  className?: string;
};

const Avatar = ({
  className,
}: AvatarPropsType) => (
  <span
    aria-hidden={true}
    className={cn('flex size-10 shrink-0 items-center justify-center rounded-full bg-linear-to-br from-[#777a81] to-[#26282c] text-base font-semibold text-white', className)}
  >
    A
  </span>
);

export default Avatar;
