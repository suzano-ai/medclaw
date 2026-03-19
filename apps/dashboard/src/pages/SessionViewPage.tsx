import { Link, useParams } from 'react-router-dom';
import { agents, sessions } from '../data';

export function SessionViewPage() {
  const { sessionId } = useParams();
  const session = sessions.find((item) => item.id === sessionId) ?? sessions[0];
  const agent = agents.find((item) => item.id === session.agentId);

  return (
    <div className="page-stack two-column">
      <section className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Session</p>
            <h2>{session.patientName}</h2>
            <p className="muted">{session.summary}</p>
          </div>
          <span className={`pill ${session.riskLevel}`}>{session.riskLevel} risk</span>
        </div>

        <div className="message-list">
          {session.messages.map((message) => (
            <article key={message.id} className={`message ${message.role}`}>
              <header>
                <strong>{message.role}</strong>
                <span>{new Date(message.timestamp).toLocaleString()}</span>
              </header>
              <p>{message.content}</p>
            </article>
          ))}
        </div>
      </section>

      <aside className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Metadata</p>
            <h2>Session details</h2>
          </div>
        </div>

        <dl className="definition-list">
          <div>
            <dt>Session ID</dt>
            <dd>{session.id}</dd>
          </div>
          <div>
            <dt>Agent</dt>
            <dd>{agent?.name ?? session.agentId}</dd>
          </div>
          <div>
            <dt>Channel</dt>
            <dd>{String(session.metadata?.channel ?? 'n/a')}</dd>
          </div>
          <div>
            <dt>Assigned clinician</dt>
            <dd>{String(session.metadata?.assignedClinician ?? 'Unassigned')}</dd>
          </div>
        </dl>

        <div className="preview-block">
          <h3>Explore more</h3>
          <div className="stack-links">
            {sessions.map((item) => (
              <Link key={item.id} to={`/sessions/${item.id}`} className="inline-link">
                {item.patientName}
              </Link>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
