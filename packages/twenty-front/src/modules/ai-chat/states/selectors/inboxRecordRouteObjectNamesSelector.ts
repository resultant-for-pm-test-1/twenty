import { isDefined } from 'twenty-shared/utils';

import { currentWorkspaceState } from '@/auth/states/currentWorkspaceState';
import { inboxNamesByLegacyNameSelector } from '@/ai-chat/states/selectors/inboxNamesByLegacyNameSelector';
import { type InboxRecordRouteObjectNames } from '@/ai-chat/types/InboxRecordRouteObjectNames';
import { objectMetadataItemFamilySelector } from '@/object-metadata/states/objectMetadataItemFamilySelector';
import { createAtomSelector } from '@/ui/utilities/state/jotai/utils/createAtomSelector';
import { checkIfFeatureFlagIsEnabledOnWorkspace } from '@/workspace/utils/checkIfFeatureFlagIsEnabledOnWorkspace';
import { FeatureFlagKey } from '~/generated-metadata/graphql';

export const inboxRecordRouteObjectNamesSelector =
  createAtomSelector<InboxRecordRouteObjectNames | null>({
    key: 'inboxRecordRouteObjectNamesSelector',
    get: ({ get }) => {
      const currentWorkspace = get(currentWorkspaceState);
      const isInboxViewsEnabled =
        checkIfFeatureFlagIsEnabledOnWorkspace(
          FeatureFlagKey.IS_AI_CHAT_INBOX_ENABLED,
          currentWorkspace,
        ) &&
        checkIfFeatureFlagIsEnabledOnWorkspace(
          FeatureFlagKey.IS_INBOX_VIEWS_ENABLED,
          currentWorkspace,
        );
      const aiChatThreadObjectMetadataItem = get(
        objectMetadataItemFamilySelector,
        {
          objectName: get(inboxNamesByLegacyNameSelector).agentChatThread,
          objectNameType: 'singular',
        },
      );

      if (!isInboxViewsEnabled || !isDefined(aiChatThreadObjectMetadataItem)) {
        return null;
      }

      return {
        nameSingular: aiChatThreadObjectMetadataItem.nameSingular,
        namePlural: aiChatThreadObjectMetadataItem.namePlural,
      };
    },
  });
