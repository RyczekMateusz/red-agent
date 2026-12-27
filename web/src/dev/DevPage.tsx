import clsx from 'clsx';
import {
  Button,
  type ButtonSize,
  type ButtonVariant,
} from '../components/Button';
import { Tab, type TabVariant } from '../components/Tab';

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

// Te warianty są zaprojektowane na jasną kartę.
const onPaper: ButtonVariant[] = ['dark', 'outline-dark'];

export const DevPage = () => {
  return (
    <div className="flex flex-col gap-4 p-5">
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
      ))}
    </div>
  );
};
