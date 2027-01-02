// oxlint-disable no-unused-vars
import clsx from 'clsx';
import {
  Button,
  type ButtonSize,
  type ButtonVariant,
} from '../components/Button';
import { Tab, type TabVariant } from '../components/Tab';
import { AppHeader } from '../components/AppHeader';
import { Input, type InputProps } from '../components/Input';
import { StateMessage } from '../components/StateMessage';
import { HpBar } from '../components/HpBar';
import { Tile } from '../components/Tile';
import { BagIcon, CharacterIcon, MessageIcon } from '../components/icons';
import { BackpackScreen } from '../screens/BackpackScreen';

const buttonVariants: ButtonVariant[] = [
  'primary',
  'secondary',
  'light',
  'dark',
  'outline',
  'outline-dark',
  'ghost',
];
const textSizes: ButtonSize[] = ['xs', 'sm', 'md', 'lg', 'key'];
const iconSizes: ButtonSize[] = ['icon-sm', 'icon'];
const tabVariants: TabVariant[] = ['filter', 'segment'];
const inputSizes: InputProps['size'][] = ['sm', 'md', 'lg'];

// Te warianty są zaprojektowane na jasną kartę.
const onPaper: ButtonVariant[] = ['dark', 'outline-dark'];

// 31/45, pasek 18/45 z lost 13 i warning, pasek 60/60 oraz kafelki w obu układach i jeden z disabled.

export const DevPage = () => {
  return (
    <div className="flex flex-col gap-4 p-5">
      <HpBar max={45} value={31} />
      <HpBar max={45} value={18} lost={13} warning />
      <HpBar max={60} value={60} />

      <Tile
        title="Plecak"
        subtitle="Pancerz: głowa 7, ciało 11"
        Icon={CharacterIcon}
        to="/dev"
      />

      <Tile
        title="Wiadomości"
        subtitle="Nowe od: Ito"
        badge={2}
        Icon={MessageIcon}
        to="/dev"
        layout="column"
      />

      <Tile
        title="Plecak"
        subtitle="Przedmioty: 4"
        Icon={BagIcon}
        to="/dev"
        layout="column"
        disabled
      />
      {/* <StateMessage title="Title" kind="empty" />
      <StateMessage title="Title" kind="loading" />
      <StateMessage
        title="Title"
        kind="error"
        text="Sprawdź, czy jesteś w tej samej sieci Wi-Fi co MG."
        action="Hello"
        onAction={() => {}}
      /> */}
      {/* <section className="flex flex-col gap-3">
        <h2 className="font-sans text-label">AppHeader</h2>
        <AppHeader title="Plecak" onBack={() => {}} rightText="640 ed" />
        <AppHeader title="Postać" onBack={() => {}} />
        <AppHeader title="Wybierz postać" />
        <AppHeader
          title="Bardzo długi tytuł, który nie mieści się na telefonie"
          onBack={() => {}}
          rightText="640 ed"
        />
      </section>

      {inputSizes.map((size) => (
        <section key={size} className="flex flex-col gap-3">
          <h2 className="font-sans text-label">Input {size}</h2>
          <Input
            size={size}
            placeholder="Zwykłe"
            aria-label={`${size} zwykłe`}
          />
          <Input
            size={size}
            placeholder="Z błędem"
            aria-label={`${size} z błędem`}
            invalid
          />
          <Input
            size={size}
            placeholder="Wyłączone"
            aria-label={`${size} wyłączone`}
            disabled
          />
        </section>
      ))}

      {buttonVariants.map((variant) => (
        <section
          key={variant}
          className={clsx(
            'flex flex-col gap-3 p-3',
            onPaper.includes(variant) && 'bg-surface-paper text-on-paper',
          )}
        >
          <h2 className="font-sans text-label">{variant}</h2>
          <div className="flex flex-wrap items-center gap-3">
            {textSizes.map((size) => (
              <Button key={size} variant={variant} size={size}>
                {size}
              </Button>
            ))}
            {iconSizes.map((size) => (
              <Button
                key={size}
                variant={variant}
                size={size}
                aria-label={`${variant} ${size}`}
              >
                +
              </Button>
            ))}
            <Button variant={variant} disabled>
              disabled
            </Button>
            <Button variant={variant} loading>
              loading
            </Button>
            <Button
              variant={variant}
              size="icon"
              loading
              aria-label={`${variant} loading`}
            >
              +
            </Button>
          </div>
        </section>
      ))}

      {tabVariants.map((variant) => (
        <section key={variant} className="flex flex-col gap-3 p-3">
          <h2 className="font-sans text-label">Tab {variant}</h2>
          <div className="flex flex-wrap gap-3">
            <Tab variant={variant}>Zwykła</Tab>
            <Tab variant={variant} active>
              Aktywna
            </Tab>
            <Tab variant={variant} dot>
              Z kropką
            </Tab>
            <Tab variant={variant} active dot>
              Aktywna z kropką
            </Tab>
          </div>
        </section>
      ))} */}
    </div>
  );
};
