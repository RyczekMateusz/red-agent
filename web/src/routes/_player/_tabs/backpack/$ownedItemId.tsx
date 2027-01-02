import { createFileRoute } from '@tanstack/react-router';
import { BackpackItemScreen } from '../../../../screens/BackpackItemScreen';

export const Route = createFileRoute('/_player/_tabs/backpack/$ownedItemId')({
  params: {
    parse: ({ ownedItemId }) => ({ ownedItemId: Number(ownedItemId) }),
    stringify: ({ ownedItemId }) => ({ ownedItemId: String(ownedItemId) }),
  },
  component: BackpackItemScreen,
});
