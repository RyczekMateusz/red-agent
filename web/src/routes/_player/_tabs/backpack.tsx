import { createFileRoute } from '@tanstack/react-router';
import { BackpackScreen } from '../../../screens/BackpackScreen';

export const Route = createFileRoute('/_player/_tabs/backpack')({
  component: BackpackScreen,
});
