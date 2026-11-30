import { useSwitchToNewAiChat } from '@/ai-chat/composer/hooks/useSwitchToNewAiChat';
import { useInboxChannelIdOnScreen } from '@/inbox/hooks/useInboxChannelIdOnScreen';
import { useIsFeatureEnabled } from '@/workspace/hooks/useIsFeatureEnabled';
import { FeatureFlagKey } from '~/generated-metadata/graphql';

export const useSwitchToNewAiChatInInboxChannel = (
  params: Parameters<typeof useSwitchToNewAiChat>[0] = {},
) => {
  const isAiChatInboxEnabled = useIsFeatureEnabled(
    FeatureFlagKey.IS_AI_CHAT_INBOX_ENABLED,
  );
  const { channelIdOnScreen } = useInboxChannelIdOnScreen();
  const { switchToNewAiChat } = useSwitchToNewAiChat(params);

  const switchToNewChatInInboxChannel = () =>
    switchToNewAiChat({
      inboxChannelId: isAiChatInboxEnabled ? channelIdOnScreen : null,
    });

  return { switchToNewAiChat: switchToNewChatInInboxChannel };
};
