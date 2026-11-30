import { isNonEmptyString } from '@sniptt/guards';
import { ViewFilterOperand } from 'twenty-shared/types';

import { type View } from '@/views/types/View';

export const getInboxViewChannelId = ({
  view,
  channelIdFieldMetadataId,
}: {
  view: Pick<View, 'viewFilters'> | undefined;
  channelIdFieldMetadataId: string | undefined;
}): string | null => {
  const channelViewFilter = view?.viewFilters.find(
    (viewFilter) =>
      viewFilter.fieldMetadataId === channelIdFieldMetadataId &&
      viewFilter.operand === ViewFilterOperand.IS,
  );

  if (!isNonEmptyString(channelViewFilter?.value)) {
    return null;
  }

  const channelIds: unknown = JSON.parse(channelViewFilter.value);

  return Array.isArray(channelIds) &&
    channelIds.length === 1 &&
    isNonEmptyString(channelIds[0])
    ? channelIds[0]
    : null;
};
