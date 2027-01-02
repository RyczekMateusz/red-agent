import { useMutation } from '@tanstack/react-query';
import { useState } from 'react';
import type { OwnedItem } from '../lib/api-schema';
import { characterMutations } from '../queries/characters';
import { Button } from './Button';
import { Dialog } from './Dialog';
import { Notice } from './Notice';
import { Textarea } from './Textarea';

type ItemNoteProps = {
  characterId: number;
  ownedItem: OwnedItem;
};

export const ItemNote = ({ characterId, ownedItem }: ItemNoteProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [note, setNote] = useState('');
  const { mutate, isPending, isError, reset } = useMutation({
    ...characterMutations.updateOwnedItem,
  });

  const handleOpen = () => {
    setNote(ownedItem.note ?? '');
    // Clears the error left from the previous attempt.
    reset();
    setIsOpen(true);
  };

  const handleClose = () => setIsOpen(false);

  const handleSave = () => {
    mutate(
      { characterId, ownedItemId: ownedItem.id, body: { note } },
      { onSuccess: handleClose },
    );
  };

  return (
    <>
      {ownedItem.note ? (
        <div className="flex items-start gap-3">
          <div className="flex-1 flex flex-col min-w-0">
            <span className="font-sans text-body-strong">Notatka</span>
            <span className="font-sans text-body whitespace-pre-line wrap-anywhere">
              {ownedItem.note}
            </span>
          </div>
          <Button
            variant="ghost"
            size="xs"
            className="-mt-2 -mr-3"
            onClick={handleOpen}
          >
            Edytuj
          </Button>
        </div>
      ) : (
        <div className="-my-2 -ml-3 flex">
          <Button variant="ghost" size="xs" onClick={handleOpen}>
            Dodaj notatkę
          </Button>
        </div>
      )}

      <Dialog title="Notatka" open={isOpen} onClose={handleClose}>
        {isError && <Notice>Nie zapisano. Tekst jest dalej w polu.</Notice>}
        <Textarea
          rows={3}
          maxLength={200}
          placeholder="Np. skąd to masz"
          value={note}
          onChange={(event) => setNote(event.target.value)}
        />
        <div className="flex justify-end gap-3">
          <Button variant="outline" onClick={handleClose}>
            Anuluj
          </Button>
          <Button loading={isPending} onClick={handleSave}>
            Zapisz
          </Button>
        </div>
      </Dialog>
    </>
  );
};
