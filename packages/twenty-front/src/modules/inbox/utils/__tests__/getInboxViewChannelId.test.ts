import { STANDARD_OBJECTS } from 'twenty-shared/metadata';
import { ViewFilterOperand } from 'twenty-shared/types';

import { getInboxViewChannelId } from '@/inbox/utils/getInboxViewChannelId';

const CHANNEL_ID_FIELD_METADATA_ID = 'channel-id-field';
const CHANNEL_ID = '6f0ea0a8-0d6f-4b0f-9c54-0d2b8a1f4c11';
const INBOX_THREAD_FIELDS = [
  {
    id: CHANNEL_ID_FIELD_METADATA_ID,
    universalIdentifier:
      STANDARD_OBJECTS.agentChatThread.fields.channelId.universalIdentifier,
  },
];

const buildView = ({
  channelIds,
  operand = ViewFilterOperand.IS,
}: {
  channelIds: string[];
  operand?: ViewFilterOperand;
}) => ({
  viewFilters: [
    {
      id: 'view-filter',
      fieldMetadataId: CHANNEL_ID_FIELD_METADATA_ID,
      operand,
      value: JSON.stringify(channelIds),
    },
  ],
});

describe('getInboxViewChannelId', () => {
  it('reads the channel of a channel view', () => {
    expect(
      getInboxViewChannelId({
        view: buildView({ channelIds: [CHANNEL_ID] }),
        inboxThreadFields: INBOX_THREAD_FIELDS,
      }),
    ).toBe(CHANNEL_ID);
  });

  it.each([
    ['a personal view', { viewFilters: [] }],
    [
      'a view filtering on several channels',
      buildView({ channelIds: [CHANNEL_ID, 'other'] }),
    ],
    [
      'a view excluding a channel',
      buildView({
        channelIds: [CHANNEL_ID],
        operand: ViewFilterOperand.IS_NOT,
      }),
    ],
  ])('has no channel for %s', (_, view) => {
    expect(
      getInboxViewChannelId({ view, inboxThreadFields: INBOX_THREAD_FIELDS }),
    ).toBeNull();
  });
});
