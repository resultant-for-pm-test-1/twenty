import { useLocation } from 'react-router-dom';
import { STANDARD_OBJECTS } from 'twenty-shared/metadata';
import { isDefined } from 'twenty-shared/utils';

import { inboxRecordRouteObjectNamesSelector } from '@/ai-chat/states/selectors/inboxRecordRouteObjectNamesSelector';
import { aiChatThreadObjectMetadataItemSelector } from '@/ai-chat/threads/states/selectors/aiChatThreadObjectMetadataItemSelector';
import { MAIN_CONTEXT_STORE_INSTANCE_ID } from '@/context-store/constants/MainContextStoreInstanceId';
import { contextStoreCurrentViewIdComponentState } from '@/context-store/states/contextStoreCurrentViewIdComponentState';
import { inboxSelectedChannelViewSelector } from '@/inbox/states/selectors/inboxSelectedChannelViewSelector';
import { getInboxViewChannelId } from '@/inbox/utils/getInboxViewChannelId';
import { useAtomComponentStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomComponentStateValue';
import { useAtomFamilySelectorValue } from '@/ui/utilities/state/jotai/hooks/useAtomFamilySelectorValue';
import { useAtomStateValue } from '@/ui/utilities/state/jotai/hooks/useAtomStateValue';
import { viewFromViewIdFamilySelector } from '@/views/states/selectors/viewFromViewIdFamilySelector';
import { isInboxPath } from '~/utils/isInboxPath';

export const useInboxChannelIdOnScreen = () => {
  const { pathname } = useLocation();
  const inboxRecordRouteObjectNames = useAtomStateValue(
    inboxRecordRouteObjectNamesSelector,
  );
  const inboxSelectedChannelView = useAtomStateValue(
    inboxSelectedChannelViewSelector,
  );
  const aiChatThreadObjectMetadataItem = useAtomStateValue(
    aiChatThreadObjectMetadataItemSelector,
  );
  const contextStoreCurrentViewId = useAtomComponentStateValue(
    contextStoreCurrentViewIdComponentState,
    MAIN_CONTEXT_STORE_INSTANCE_ID,
  );
  const view = useAtomFamilySelectorValue(viewFromViewIdFamilySelector, {
    viewId: contextStoreCurrentViewId ?? '',
  });

  const isInboxOnScreen = isInboxPath({
    pathname,
    inboxRecordRouteObjectNames,
  });

  if (!isDefined(inboxRecordRouteObjectNames)) {
    return {
      isInboxOnScreen,
      channelIdOnScreen: inboxSelectedChannelView?.channelId ?? null,
    };
  }

  return {
    isInboxOnScreen,
    channelIdOnScreen: getInboxViewChannelId({
      view,
      channelIdFieldMetadataId: aiChatThreadObjectMetadataItem?.fields.find(
        (field) =>
          field.universalIdentifier ===
          STANDARD_OBJECTS.agentChatThread.fields.channelId.universalIdentifier,
      )?.id,
    }),
  };
};
