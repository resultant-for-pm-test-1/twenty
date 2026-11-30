import { type createStore } from 'jotai';
import { isDefined } from 'twenty-shared/utils';

import { inboxRecordRouteObjectNamesSelector } from '@/ai-chat/states/selectors/inboxRecordRouteObjectNamesSelector';
import { aiChatThreadObjectMetadataItemSelector } from '@/ai-chat/threads/states/selectors/aiChatThreadObjectMetadataItemSelector';
import { MAIN_CONTEXT_STORE_INSTANCE_ID } from '@/context-store/constants/MainContextStoreInstanceId';
import { contextStoreCurrentViewIdComponentState } from '@/context-store/states/contextStoreCurrentViewIdComponentState';
import { inboxSelectedChannelViewSelector } from '@/inbox/states/selectors/inboxSelectedChannelViewSelector';
import { getInboxViewChannelId } from '@/inbox/utils/getInboxViewChannelId';
import { viewFromViewIdFamilySelector } from '@/views/states/selectors/viewFromViewIdFamilySelector';

export const getInboxChannelIdOnScreen = (
  store: ReturnType<typeof createStore>,
) => {
  if (!isDefined(store.get(inboxRecordRouteObjectNamesSelector.atom))) {
    return store.get(inboxSelectedChannelViewSelector.atom)?.channelId ?? null;
  }

  const contextStoreCurrentViewId = store.get(
    contextStoreCurrentViewIdComponentState.atomFamily({
      instanceId: MAIN_CONTEXT_STORE_INSTANCE_ID,
    }),
  );

  return getInboxViewChannelId({
    view: store.get(
      viewFromViewIdFamilySelector.selectorFamily({
        viewId: contextStoreCurrentViewId ?? '',
      }),
    ),
    inboxThreadFields:
      store.get(aiChatThreadObjectMetadataItemSelector.atom)?.fields ?? [],
  });
};
