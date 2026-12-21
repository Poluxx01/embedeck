import { PlayIcon } from 'lucide-react';

const PlayMark = () => (
  <span aria-hidden={true} className="absolute inset-0 m-auto flex size-12 items-center justify-center rounded-full bg-black/60 text-white">
    <PlayIcon className="size-5 fill-current" />
  </span>
);

export default PlayMark;
