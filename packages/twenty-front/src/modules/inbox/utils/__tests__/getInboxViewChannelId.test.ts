import { ViewFilterOperand } from 'twenty-shared/types';

import { getInboxViewChannelId } from '@/inbox/utils/getInboxViewChannelId';

const CHANNEL_ID_FIELD_METADATA_ID = 'channel-id-field';
const CHANNEL_ID = '6f0ea0a8-0d6f-4b0f-9c54-0d2b8a1f4c11';

const buildView = (value: string, operand = ViewFilterOperand.IS) => ({
  viewFilters: [
    {
      id: 'view-filter',
      fieldMetadataId: CHANNEL_ID_FIELD_METADATA_ID,
      operand,
      value,
    },
  ],
});

describe('getInboxViewChannelId', () => {
  it('reads the channel of a channel view', () => {
    expect(
      getInboxViewChannelId({
        view: buildView(JSON.stringify([CHANNEL_ID])),
        channelIdFieldMetadataId: CHANNEL_ID_FIELD_METADATA_ID,
      }),
    ).toBe(CHANNEL_ID);
  });

  it.each([
    ['a personal view', { viewFilters: [] }],
    [
      'a view filtering on several channels',
      buildView(JSON.stringify([CHANNEL_ID, 'other'])),
    ],
    [
      'a view excluding a channel',
      buildView(JSON.stringify([CHANNEL_ID]), ViewFilterOperand.IS_NOT),
    ],
  ])('has no channel for %s', (_, view) => {
    expect(
      getInboxViewChannelId({
        view,
        channelIdFieldMetadataId: CHANNEL_ID_FIELD_METADATA_ID,
      }),
    ).toBeNull();
  });
});
