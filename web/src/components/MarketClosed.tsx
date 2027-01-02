import { StateMessage } from './StateMessage';

export const MarketClosed = () => {
  return (
    <StateMessage
      title="Market zamknięty"
      text="Wróć później"
      className="h-full flex flex-col"
    />
  );
};
