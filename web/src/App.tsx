import { ServerStatus } from './components/ServerStatus';
import { DevPage } from './dev/DevPage';

const showDevPage = import.meta.env.DEV && window.location.pathname === '/dev';

function App() {
  return (
    <>
      <section id="center">
        {showDevPage ? <DevPage /> : <ServerStatus />}
      </section>
    </>
  );
}

export default App;
