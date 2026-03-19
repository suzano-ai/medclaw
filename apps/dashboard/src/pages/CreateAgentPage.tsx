import { useMemo, useState } from 'react';

type FormState = {
  name: string;
  domain: string;
  model: string;
  temperature: string;
  description: string;
  systemPrompt: string;
  tools: string;
};

const initialState: FormState = {
  name: 'Medication Adherence Copilot',
  domain: 'medical',
  model: 'gpt-4.5',
  temperature: '0.2',
  description: 'Supports patients with medication reminders, compliance check-ins, and escalation rules.',
  systemPrompt: 'You are a compliant clinical support assistant focused on medication adherence.',
  tools: 'sms,email,tasks',
};

export function CreateAgentPage() {
  const [form, setForm] = useState<FormState>(initialState);
  const previewTools = useMemo(
    () => form.tools.split(',').map((tool) => tool.trim()).filter(Boolean),
    [form.tools]
  );

  return (
    <div className="page-stack two-column">
      <section className="panel">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Builder</p>
            <h2>Create a new agent</h2>
          </div>
        </div>

        <form className="form-grid">
          <label>
            Agent name
            <input value={form.name} onChange={(event) => setForm({ ...form, name: event.target.value })} />
          </label>
          <label>
            Domain
            <select value={form.domain} onChange={(event) => setForm({ ...form, domain: event.target.value })}>
              <option value="medical">Medical</option>
              <option value="legal">Legal</option>
              <option value="finance">Finance</option>
            </select>
          </label>
          <label>
            Model
            <input value={form.model} onChange={(event) => setForm({ ...form, model: event.target.value })} />
          </label>
          <label>
            Temperature
            <input
              value={form.temperature}
              type="number"
              min="0"
              max="1"
              step="0.1"
              onChange={(event) => setForm({ ...form, temperature: event.target.value })}
            />
          </label>
          <label className="full-width">
            Description
            <textarea
              rows={3}
              value={form.description}
              onChange={(event) => setForm({ ...form, description: event.target.value })}
            />
          </label>
          <label className="full-width">
            System prompt
            <textarea
              rows={6}
              value={form.systemPrompt}
              onChange={(event) => setForm({ ...form, systemPrompt: event.target.value })}
            />
          </label>
          <label className="full-width">
            Tools (comma-separated)
            <input value={form.tools} onChange={(event) => setForm({ ...form, tools: event.target.value })} />
          </label>
        </form>
      </section>

      <aside className="panel preview-card">
        <div className="panel-header">
          <div>
            <p className="eyebrow">Preview</p>
            <h2>{form.name}</h2>
          </div>
        </div>
        <dl className="definition-list">
          <div>
            <dt>Domain</dt>
            <dd>{form.domain}</dd>
          </div>
          <div>
            <dt>Model</dt>
            <dd>{form.model}</dd>
          </div>
          <div>
            <dt>Temperature</dt>
            <dd>{form.temperature}</dd>
          </div>
        </dl>

        <div className="preview-block">
          <h3>Description</h3>
          <p>{form.description}</p>
        </div>

        <div className="preview-block">
          <h3>System prompt</h3>
          <p>{form.systemPrompt}</p>
        </div>

        <div className="preview-block">
          <h3>Tools</h3>
          <div className="pill-row">
            {previewTools.map((tool) => (
              <span key={tool} className="pill neutral">
                {tool}
              </span>
            ))}
          </div>
        </div>

        <button className="button primary" type="button">
          Save draft
        </button>
      </aside>
    </div>
  );
}
