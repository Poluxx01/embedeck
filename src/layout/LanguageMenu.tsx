import { Menu } from '@base-ui/react/menu';
import { CheckIcon, LanguagesIcon } from 'lucide-react';

import IconButton from '$components/IconButton';
import { useStorageItem } from '$hooks/useStorageItem';
import { i18n } from '$i18n/i18n';
import {
  Language,
  languageItem,
  TRANSLATIONS,
} from '$i18n/language.constants';

const getOwnName = (language: Language) => {
  const tag = language.replace('_', '-');
  const name = new Intl.DisplayNames([
    tag,
  ], {
    languageDisplay: 'standard',
    type: 'language',
  }).of(tag) ?? tag;

  return name.charAt(0).toLocaleUpperCase(tag) + name.slice(1);
};

const OPTIONS = TRANSLATIONS
  .map((language) => ({
    label: getOwnName(language),
    language,
  }))
  .toSorted((first, second) => first.label.localeCompare(second.label));

type LanguageOptionPropsType = {
  label: string;
  language: Language;
};

const LanguageOption = ({
  label,
  language,
}: LanguageOptionPropsType) => (
  <Menu.RadioItem
    className="flex h-8 cursor-pointer items-center gap-2 rounded-inset ps-2 pe-3 text-[13px] outline-none select-none data-highlighted:bg-secondary"
    closeOnClick={true}
    value={language}
  >
    <span className="flex size-4 shrink-0 items-center">
      <Menu.RadioItemIndicator><CheckIcon aria-hidden={true} className="size-4" /></Menu.RadioItemIndicator>
    </span>
    {label}
  </Menu.RadioItem>
);

const LanguageMenu = () => {
  const [
    language,
    setLanguage,
  ] = useStorageItem(languageItem);

  return (
    <Menu.Root>
      <Menu.Trigger render={<IconButton Icon={LanguagesIcon} isPending={false} label={i18n.t('language.label')} />} />
      <Menu.Portal>
        <Menu.Positioner align="end" className="z-50" sideOffset={6}>
          <Menu.Popup className="max-h-(--available-height) overflow-y-auto rounded-control border border-border bg-popover p-1 text-popover-foreground shadow-lg transition-opacity duration-100 outline-none data-ending-style:opacity-0 data-starting-style:opacity-0">
            <Menu.RadioGroup
              onValueChange={(next: Language) => void setLanguage(next)}
              value={language ?? languageItem.fallback}
            >
              <LanguageOption label={i18n.t('language.automatic')} language={Language.AUTOMATIC} />
              <Menu.Separator className="mx-1 my-1 h-px bg-border" />
              {OPTIONS.map((option) => <LanguageOption key={option.language} {...option} />)}
            </Menu.RadioGroup>
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
};

export default LanguageMenu;
