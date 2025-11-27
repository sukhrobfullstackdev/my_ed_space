import LoginControls from "./components/LoginControls/LoginControls";
import ProtectedVideo from "./components/ProtectedVideo/ProtectedVideo";
import EventList from "./components/EventList/EventList";
import { useAuth } from "./auth/useAuth";

export default function App() {
  const { isLoggedIn } = useAuth();
  return (
    <div className="app">
      <header className="header">
        <div className="brand">
          <div className="logo">M</div>
          <div>
            <div className="title">MyEdSpace</div>
            <div className="subtitle">Livestream viewer</div>
          </div>
        </div>
        <LoginControls />
      </header>

      <main>
        <section className="panel">
          <ProtectedVideo videoId="s07oR6aHrAw" />
        </section>

        <section className="panel">
          <div className="event-list">
            <div>
              <h3 style={{margin:0}}>Captured events</h3>
              <div className="count" style={{marginTop:6}}>
                {isLoggedIn ? "Live session active" : "Sign in to start capturing events"}
              </div>
            </div>
            <div>
              <EventList />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">Made with care by Sukhrobbek Odilov</footer>
    </div>
  );
}
