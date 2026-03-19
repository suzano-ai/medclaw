import { NavLink, Route, Routes } from 'react-router-dom';
import { AgentListPage } from './pages/AgentListPage';
import { CreateAgentPage } from './pages/CreateAgentPage';
import { SessionViewPage } from './pages/SessionViewPage';

const navItems = [
  { to: '/', label: 'Agent list' },
  { to: '/agents/new', label: 'Create agent' },
  { to: '/sessions/sess-1001', label: 'Session view' },
];

export function App() {
  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <p className="eyebrow">MedClaw</p>
          <h1>Clinical Agent Dashboard</h1>
          <p className="muted">
            Manage domain agents, launch new configurations, and inspect live sessions.
          </p>
        </div>

        <nav className="nav">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-card">
          <span className="status-dot" />
          <div>
            <strong>System healthy</strong>
            <p className="muted">3 agents configured · 223 sessions processed this week</p>
          </div>
        </div>
      </aside>

      <main className="content">
        <Routes>
          <Route path="/" element={<AgentListPage />} />
          <Route path="/agents/new" element={<CreateAgentPage />} />
          <Route path="/sessions/:sessionId" element={<SessionViewPage />} />
        </Routes>
      </main>
    </div>
  );
}
