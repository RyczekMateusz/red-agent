import { useState } from 'react';

const STORAGE_KEY = 'characterId';

const readCharacterIdFromStorage = (): number | null => {
  const storedId = localStorage.getItem(STORAGE_KEY);
  return storedId ? parseInt(storedId, 10) : null;
};

export const useSelectedCharacter = () => {
  const [selectedCharacterId, setSelectedCharacterId] = useState<number | null>(
    readCharacterIdFromStorage,
  );

  const saveCharacterInStorage = (id: number) => {
    localStorage.setItem(STORAGE_KEY, id.toString());
    setSelectedCharacterId(id);
  };

  const removeSelectedCharacter = () => {
    localStorage.removeItem(STORAGE_KEY);
    setSelectedCharacterId(null);
  };

  return {
    selectedCharacterId,
    saveCharacterInStorage,
    removeSelectedCharacter,
  };
};
