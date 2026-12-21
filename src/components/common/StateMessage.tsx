import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

type StateMessagePropsType = {
  children?: ReactNode;
  description: string;
  Icon: LucideIcon;
  title: string;
};

const StateMessage = ({
  children,
  description,
  Icon,
  title,
}: StateMessagePropsType) => (
  <section className="mx-auto flex max-w-md flex-col items-center gap-3 px-6 py-14 text-center">
    <span className="flex size-12 items-center justify-center rounded-surface bg-accent text-accent-foreground">
      <Icon aria-hidden={true} className="size-6" />
    </span>
    <h2 className="text-base font-semibold text-balance">{title}</h2>
    <p className="text-sm/5.5 text-pretty text-muted-foreground">{description}</p>
    <div className="mt-2 flex flex-wrap justify-center gap-2 empty:hidden">{children}</div>
  </section>
);

export default StateMessage;
