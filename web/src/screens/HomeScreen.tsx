import { useQuery } from '@tanstack/react-query';
import { characterQuery } from '../queries/characters';
import { useSelectedCharacter } from '../hooks/useSelectedCharacter';
import { Tile } from '../components/Tile';
import {
  BagIcon,
  CharacterIcon,
  MarketIcon,
  MenuIcon,
  MessageIcon,
} from '../components/icons';
import { StateMessage } from '../components/StateMessage';
import { HpSummary } from '../components/HpSummary';
import { Button } from '../components/Button';
import { useState } from 'react';
import { MainMenu } from '../components/MainMenu';

export const HomeScreen = () => {
  const [openModal, setOpenModal] = useState(false);
  const { selectedCharacterId } = useSelectedCharacter();
  const { data: characterData, isLoading } = useQuery({
    ...characterQuery.getById(selectedCharacterId!),
  });
  const { data: ownedItems } = useQuery({
    ...characterQuery.getById(selectedCharacterId!)._ctx.items,
  });

  if (isLoading) {
    return <StateMessage title="Loading..." kind="loading" />;
  }

  const { name, role, roleRank, money, bodyArmor, headArmor } = characterData!;
  return (
    <div className="w-full h-full overflow-hidden bg-surface-body text-primary flex flex-col font-sans text-body">
      <MainMenu open={openModal} onClose={() => setOpenModal(false)} />
      <div className="px-4 py-6 flex flex-col gap-4 bg-surface-well">
        <div className="flex justify-between">
          <div className="flex flex-col">
            <span className="font-display text-title-xl">{name}</span>
            <span className="text-secondary font-sans text-body">
              {role}, poziom {roleRank}
            </span>
          </div>

          <div className="flex items-start gap-1">
            <span className="font-display text-title-xl shrink-0 whitespace-nowrap">
              {money} ed
            </span>
            <Button
              variant="ghost"
              size="icon-sm"
              className="-mt-1 -mr-3"
              aria-label="Menu"
              onClick={() => setOpenModal(true)}
            >
              <MenuIcon size={26} />
            </Button>
          </div>
        </div>

        <HpSummary character={characterData!} size="lg" />
      </div>

      <div className="flex-1 p-1 flex flex-col gap-1">
        <Tile
          title="Postać"
          subtitle={`Pancerz: głowa ${headArmor}, ciało ${bodyArmor}`}
          Icon={CharacterIcon}
          to="/character"
          className="flex-1"
        />

        <div className="flex-1 flex gap-1">
          <Tile
            title="Wiadomości"
            subtitle="Nowe od: Ito"
            badge={2}
            Icon={MessageIcon}
            to="/messages"
            layout="column"
            className="flex-1"
          />

          <Tile
            title="Plecak"
            subtitle={ownedItems && `Przedmioty: ${ownedItems.length}`}
            Icon={BagIcon}
            to="/backpack"
            layout="column"
            className="flex-1"
          />
        </div>

        <Tile
          title="Nocny targ"
          subtitle="Zamknięty"
          Icon={MarketIcon}
          to="/market"
          disabled
          variant="light"
          className="flex-1"
        />
      </div>
    </div>
  );
};
