"use client";

// The map's one search field. The map follows every keystroke; the list under
// the field is a shortcut to a single place, by name.
import { useId, useState, type KeyboardEvent } from "react";
import { useTranslations } from "next-intl";
import { MagnifyingGlassIcon, XIcon } from "@phosphor-icons/react/dist/ssr";
import { placeAccents, fallbackAccent } from "@/components/shared/place-accents";
import { cn } from "@/lib/utils";
import type { Place } from "@/types";

const MAX_SUGGESTIONS = 6;

export function PlaceSearch({
  query,
  matches,
  categoryLabels,
  onQuery,
  onPick,
  openUpwardOnMobile = false,
}: {
  query: string;
  matches: Place[];
  categoryLabels: Record<string, string>;
  onQuery: (query: string) => void;
  onPick: (place: Place) => void;
  openUpwardOnMobile?: boolean;
}) {
  const t = useTranslations("places");
  const listId = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);

  const suggestions = matches.slice(0, MAX_SUGGESTIONS);
  const expanded = open && suggestions.length > 0;

  const close = () => {
    setOpen(false);
    setActive(-1);
  };

  const pick = (place: Place) => {
    onPick(place);
    close();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.nativeEvent.isComposing) return;
    if ((event.key === "ArrowDown" || event.key === "ArrowUp") && suggestions.length > 0) {
      event.preventDefault();
      setOpen(true);
      const step = event.key === "ArrowDown" ? 1 : -1;
      setActive((current) => {
        const next = current + step;
        if (next < 0) return suggestions.length - 1;
        return next >= suggestions.length ? 0 : next;
      });
    } else if (event.key === "Enter") {
      event.preventDefault();
      if (expanded && suggestions[active]) pick(suggestions[active]);
      else {
        // The map already shows the matches: put the keyboard away.
        close();
        event.currentTarget.blur();
      }
    } else if (event.key === "Escape") {
      event.preventDefault();
      if (expanded) close();
      else onQuery("");
    }
  };

  return (
    <div className="relative min-w-0 flex-1 sm:w-80 sm:flex-none lg:w-96" onBlur={close}>
      <MagnifyingGlassIcon
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-1/2 size-[18px] -translate-y-1/2 text-zinc-500"
      />
      <input
        type="search"
        role="combobox"
        aria-label={t("searchPlaceholder")}
        aria-expanded={expanded}
        aria-controls={listId}
        aria-autocomplete="list"
        aria-activedescendant={expanded && active >= 0 ? `${listId}-${active}` : undefined}
        autoComplete="off"
        enterKeyHint="search"
        placeholder={t("searchPlaceholder")}
        value={query}
        onChange={(event) => {
          onQuery(event.target.value);
          setOpen(true);
          setActive(-1);
        }}
        onKeyDown={onKeyDown}
        className="atlas-search truncate pl-11 pr-12"
      />
      {query && (
        <button
          type="button"
          onClick={() => {
            onQuery("");
            close();
          }}
          aria-label={t("clearSearch")}
          className="absolute right-1 top-1/2 grid size-10 -translate-y-1/2 place-items-center rounded-lg text-zinc-600 transition-colors hover:bg-muted"
        >
          <XIcon size={16} aria-hidden="true" />
        </button>
      )}
      <ul
        id={listId}
        role="listbox"
        aria-label={t("searchPlaceholder")}
        hidden={!expanded}
        // Keep the field focused, so choosing with a mouse does not close the list first.
        onMouseDown={(event) => event.preventDefault()}
        className={cn(
          "absolute inset-x-0 top-full z-30 mt-2 rounded-xl border border-border bg-card p-1 shadow-[0_8px_24px_-8px_rgb(17_36_69/18%)]",
          openUpwardOnMobile &&
            "max-sm:bottom-full max-sm:top-auto max-sm:mb-2 max-sm:mt-0 max-sm:max-h-56 max-sm:overflow-y-auto"
        )}
      >
        {suggestions.map((place, index) => (
          <li
            key={place.slug}
            id={`${listId}-${index}`}
            role="option"
            aria-selected={index === active}
            onClick={() => pick(place)}
            className={cn(
              "flex min-h-12 cursor-pointer items-center gap-3 rounded-lg px-3 py-2",
              index === active ? "bg-muted" : "hover:bg-muted"
            )}
          >
            <span
              aria-hidden="true"
              className={cn(
                "size-2 shrink-0 rounded-full",
                (placeAccents[place.category] ?? fallbackAccent).dot
              )}
            />
            <span className="min-w-0 flex-1">
              <span className="block truncate font-semibold leading-snug">{place.name}</span>
              <span className="block truncate text-sm text-zinc-600">
                {categoryLabels[place.category]}, {place.address.split(",")[0]}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
