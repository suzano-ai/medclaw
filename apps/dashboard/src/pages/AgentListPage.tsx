import { Link } from 'react-router-dom';
import { agents, sessions } from '../data';

export function AgentListPage() {
  return (
    <div className="page-stack">
      <section className="hero-card">
        <div>
          <p className="eyebrow">Overview</p>
          <h2>Agent fleet</h2>
          <p className="muted">
            A high-level view of each MedClaw agent, its operating model, and recent usage.
          </p>
        </div>
        <Link className="button primary" to="/agents/new">
          Create agent
        </Link>
      </section>

      <section className="stats-grid">
        <article className="stat-card">
          <span>Total agents</span>
          <strong>{agents.length}</strong>
        </article>
        <article className="stat-card">
          <span>Active agents</span>
          <strong>{agents.filter((agent) => agent.status === 'active').length}</strong>
        </article>
        <article className="stat-card">
          <span>Open sessions</span>
          <strong>{sessions.length}</strong>
        </article>
      </section>

      <section className="panel">
        <div className="panel-header">
          <div>
            <h3>Configured agents</h3>
            <p className="muted">Seeded with mock data so the UI is demo-ready immediately.</p>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Status</th>
                <th>Model</th>
                <th>Sessions</th>
                <th>Avg latency</th>
                <th>Last run</th>
              </tr>
            </thead>
            <tbody>
              {agents.map((agent) => (
                <tr key={agent.id}>
                  <td>
                    <div>
                      <strong>{agent.name}</strong>
                      <p className="table-subtitle">{agent.description}</p>
                    </div>
                  </td>
                  <td>
                    <span className={`pill ${agent.status}`}>{agent.status}</span>
                  </td>
                  <td>{agent.model}</td>
                  <td>{agent.sessions}</td>
                  <td>{agent.avgResponseTime}</td>
                  <td>{agent.lastRun}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
