import { ArrowRightIcon, Undo2Icon } from 'lucide-react';
import {
  type SubmitEvent,
  useId,
  useState,
} from 'react';

import { i18n } from '$i18n/i18n';
import IconButton from '$components/IconButton';
import { logError } from '$utils/error.utils';
import { parseAddress } from '$utils/url.utils';

import { getSiteOrigins, requestAccess } from '../site-access.utils';

type AddressBarPropsType = {
  onLeave: (() => void) | null;
  onSubmit: (url: string) => void;
  url: string;
};

const AddressBar = ({
  onLeave,
  onSubmit,
  url,
}: AddressBarPropsType) => {
  const [
    typedAddress,
    setTypedAddress,
  ] = useState<string | null>(null);
  const [
    isInvalid,
    setIsInvalid,
  ] = useState(false);
  const errorId = useId();
  const address = typedAddress ?? url;
  const isTyping = address !== url;

  const type = (value: string | null) => {
    setTypedAddress(value);
    setIsInvalid(false);
  };

  const handleSubmit = async (event: SubmitEvent) => {
    event.preventDefault();

    const parsed = parseAddress(address);

    setIsInvalid(!parsed);

    if (!parsed) {
      return;
    }

    try {
      await requestAccess(getSiteOrigins(parsed.href));
    } catch (e: unknown) {
      logError('Site access could not be requested', e);
    }

    onSubmit(parsed.href);
    setTypedAddress(null);
  };

  return (
    <form className="relative min-w-0 flex-1" onSubmit={(event) => void handleSubmit(event)}>
      <div className="flex h-9 items-center rounded-control border border-input bg-background focus-within:border-ring focus-within:ring-1 focus-within:ring-ring">
        <input
          aria-describedby={isInvalid ? errorId : undefined}
          aria-invalid={isInvalid}
          aria-label={i18n.t('address.label')}
          autoComplete="off"
          className="h-full min-w-0 flex-1 bg-transparent px-3 text-[13px] outline-none placeholder:text-muted-foreground"
          dir="ltr"
          inputMode="url"
          onChange={(event) => {
            type(event.target.value);
          }}
          onFocus={(event) => {
            event.target.select();
          }}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              type(null);
            }
          }}
          placeholder="https://"
          spellCheck={false}
          value={address}
        />
        {isTyping && (
          <IconButton
            className="size-8 text-primary rtl:rotate-180"
            Icon={ArrowRightIcon}
            isPending={false}
            label={i18n.t('address.submit')}
            type="submit"
          />
        )}
        {onLeave && !isTyping && (
          <IconButton
            className="size-8"
            Icon={Undo2Icon}
            isPending={false}
            label={i18n.t('address.leave')}
            onClick={onLeave}
          />
        )}
      </div>
      {isInvalid && (
        <p
          className="absolute inset-x-0 top-full z-20 mt-1 rounded-inset bg-popover px-3 py-2 text-xs text-destructive shadow-md"
          id={errorId}
          role="alert"
        >
          {i18n.t('address.invalid')}
        </p>
      )}
    </form>
  );
};

export default AddressBar;
