import { useQuery } from '@tanstack/react-query';
import { characterQuery } from '../queries/characters';
import { useSelectedCharacter } from '../hooks/useSelectedCharacter';
import { Tile } from '../components/Tile';
import {
  BagIcon,
  CharacterIcon,
  MarketIcon,
  MessageIcon,
} from '../components/icons';
import { HpBar } from '../components/HpBar';
import { StateMessage } from '../components/StateMessage';

export const HomeScreen = () => {
  const { selectedCharacterId } = useSelectedCharacter();
  const { data: characterData, isLoading } = useQuery({
    ...characterQuery.getById(selectedCharacterId!),
  });

  if (isLoading) {
    return <StateMessage title="Loading..." kind="loading" />;
  }

  const { name, role, roleRank, money, hp, maxHp, bodyArmor, headArmor } =
    characterData!;
  return (
    <div className="w-full h-full overflow-hidden bg-surface-body text-primary flex flex-col font-sans text-body">
      <div className="px-4 py-6 flex flex-col gap-4 bg-surface-well">
        <div className="flex justify-between">
          <div className="flex flex-col">
            <span className="font-display text-title-xl">{name}</span>
            <span className="text-secondary font-sans text-body">
              {role}, rank {roleRank}
            </span>
          </div>

          <span className="font-display text-title-xl shrink-0 whitespace-nowrap">
            {money} eb
          </span>
        </div>

        <div className="flex items-end gap-3">
          <span className="font-display text-hp-lg">{hp}</span>
          <div className="flex flex-col">
            <span className="text-secondary text-body-lg">HP z {maxHp}</span>
            <span className="text-body-lg-strong">Lekkie rany</span>
            <span className="text-body-lg">Brak kar</span>
          </div>
        </div>

        <HpBar max={maxHp} value={hp} />
      </div>

      <div className="flex-1 p-1 flex flex-col gap-1">
        <Tile
          title="Postać"
          subtitle={`Pancerz: głowa ${headArmor}, tułów ${bodyArmor}`}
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
            subtitle="Przedmioty: 4"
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
