import { createFileRoute } from '@tanstack/react-router';
import { MessageScreen } from '../../../screens/MessagesScreen';

export const Route = createFileRoute('/_player/_tabs/messages')({
  component: MessageScreen,
});
