import { createFileRoute } from '@tanstack/react-router';
import { MarketScreen } from '../../../../screens/MarketScreen';

export const Route = createFileRoute('/_player/_tabs/market/')({
  component: MarketScreen,
});
