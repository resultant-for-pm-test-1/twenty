import { useStore } from 'jotai';
import { useCallback, useContext } from 'react';
import { assertIsDefinedOrThrow, isDefined } from 'twenty-shared/utils';

import { AI_CHAT_NEW_THREAD_PATH_SEGMENT } from '@/ai-chat/constants/AiChatNewThreadPathSegment';
import { getAiChatPageRoute } from '@/ai-chat/utils/getAiChatPageRoute';
import { newAiChatThreadIdState } from '@/ai-chat/states/newAiChatThreadIdState';
import { inboxRecordRouteObjectNamesSelector } from '@/ai-chat/states/selectors/inboxRecordRouteObjectNamesSelector';
import { getInboxPath } from '@/ai-chat/utils/getInboxPath';
import { matchInboxPath } from '@/ai-chat/utils/matchInboxPath';
import { AppNavigatorContext } from '@/app/contexts/AppNavigatorContext';
import { useNavigateApp } from '~/hooks/useNavigateApp';
import { getCurrentHistoryEntryState } from '~/utils/getCurrentHistoryEntryState';
import { isAiChatPath } from '~/utils/isAiChatPath';

export const useProjectAiChatThreadToUrl = () => {
  const navigateApp = useNavigateApp();
  const appNavigator = useContext(AppNavigatorContext);
  const store = useStore();

  const projectAiChatThreadToUrl = useCallback(
    (threadId: string) => {
      const pathname = window.location.pathname;
      const inboxRecordRouteObjectNames = store.get(
        inboxRecordRouteObjectNamesSelector.atom,
      );
      const inboxPathMatch = matchInboxPath({
        pathname,
        inboxRecordRouteObjectNames,
      });
      const isNewChat = threadId === store.get(newAiChatThreadIdState.atom);

      if (isDefined(inboxPathMatch)) {
        assertIsDefinedOrThrow(appNavigator);

        const inboxThreadPath = getInboxPath({
          threadId: isNewChat ? AI_CHAT_NEW_THREAD_PATH_SEGMENT : threadId,
          inboxRecordRouteObjectNames: inboxPathMatch.isRecordRoute
            ? inboxRecordRouteObjectNames
            : null,
          viewId: new URLSearchParams(window.location.search).get('viewId'),
        });
        const state = getCurrentHistoryEntryState();

        if (isDefined(inboxPathMatch.threadId)) {
          appNavigator.replace(inboxThreadPath, state);

          return;
        }

        appNavigator.push(inboxThreadPath, state);

        return;
      }

      if (!isAiChatPath(pathname)) {
        return;
      }

      const aiChatPageRoute = getAiChatPageRoute({
        isInbox: false,
        threadId: isNewChat ? null : threadId,
      });

      navigateApp(
        aiChatPageRoute.appPath,
        { threadId: aiChatPageRoute.threadId },
        undefined,
        { replace: true, state: getCurrentHistoryEntryState() },
      );
    },
    [appNavigator, navigateApp, store],
  );

  return { projectAiChatThreadToUrl };
};
