import type { ChangeEvent, FormEvent } from "react";

import { TextInput } from "@mantine/core";
import { useDebouncedCallback } from "@mantine/hooks";
import { useCallback, useState } from "react";
import { TbSearch } from "react-icons/tb";

import type { SearchInputInput } from "./types";

import { constants } from "./constants";

export function SearchInput({ label, onSearch, query }: SearchInputInput) {
  const [search, setSearch] = useState(query ?? "");
  const [searched, setSearched] = useState(query);
  const [typed, setTyped] = useState(query);

  if (query !== searched) {
    setSearched(query);
    if (query !== typed) setSearch(query ?? "");
  }

  const applySearch = useDebouncedCallback((value: string) => {
    const query = value.trim() || undefined;

    setTyped(query);
    onSearch(query);
  }, constants.delay);

  const handleChange = useCallback(
    (event: ChangeEvent<HTMLInputElement>) => {
      setSearch(event.currentTarget.value);
      applySearch(event.currentTarget.value);
    },
    [applySearch],
  );

  const handleSubmit = useCallback(
    (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      applySearch.flush();
    },
    [applySearch],
  );

  return (
    <form onSubmit={handleSubmit} role="search">
      <TextInput
        aria-label={label}
        leftSection={<TbSearch />}
        onChange={handleChange}
        placeholder={label}
        value={search}
      />
    </form>
  );
}
