interface Props {
  search: string;
  setSearch: (value: string) => void;
}

export function SearchBar({
  search,
  setSearch,
}: Props) {
  return (
    <input
      type="text"
      placeholder="Buscar produto..."
      value={search}
      onChange={(e) =>
        setSearch(e.target.value)
      }
    />
  );
}