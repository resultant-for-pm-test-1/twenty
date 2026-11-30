import { isNonEmptyString } from '@sniptt/guards';
import { STANDARD_OBJECTS } from 'twenty-shared/metadata';
import { ViewFilterOperand } from 'twenty-shared/types';

import { type FieldMetadataItem } from '@/object-metadata/types/FieldMetadataItem';
import { type View } from '@/views/types/View';

export const getInboxViewChannelId = ({
  view,
  inboxThreadFields,
}: {
  view: Pick<View, 'viewFilters'> | undefined;
  inboxThreadFields: Pick<FieldMetadataItem, 'id' | 'universalIdentifier'>[];
}): string | null => {
  const channelIdField = inboxThreadFields.find(
    (field) =>
      field.universalIdentifier ===
      STANDARD_OBJECTS.agentChatThread.fields.channelId.universalIdentifier,
  );
  const channelViewFilter = view?.viewFilters.find(
    (viewFilter) =>
      viewFilter.fieldMetadataId === channelIdField?.id &&
      viewFilter.operand === ViewFilterOperand.IS,
  );

  if (!isNonEmptyString(channelViewFilter?.value)) {
    return null;
  }

  const channelIds: unknown = JSON.parse(channelViewFilter.value);

  if (!Array.isArray(channelIds) || channelIds.length !== 1) {
    return null;
  }

  const [channelId] = channelIds;

  return isNonEmptyString(channelId) ? channelId : null;
};
