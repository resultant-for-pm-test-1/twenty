import { isNonEmptyString } from '@sniptt/guards';

import { normalizeSearchText } from 'twenty-ui/utilities';

type FilterBySearchQueryParams<T> = {
  items: T[];
  searchQuery: string;
  getSearchableValues: (item: T) => string[];
};

export const filterBySearchQuery = <T>({
  items,
  searchQuery,
  getSearchableValues,
}: FilterBySearchQueryParams<T>): T[] => {
  const trimmedQuery = searchQuery.trim();

  if (!isNonEmptyString(trimmedQuery)) {
    return items;
  }

  const normalizedQuery = normalizeSearchText(trimmedQuery);

  return items.filter((item) => {
    const searchableValues = getSearchableValues(item);
    return searchableValues.some((value) =>
      normalizeSearchText(value).includes(normalizedQuery),
    );
  });
};
