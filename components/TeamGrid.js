import Image from 'next/image';
import { TEAM, SHOW_PLACEHOLDERS } from '@/lib/site';
import Placeholder from './Placeholder';

export default function TeamGrid({ limit }) {
  const team = limit ? TEAM.slice(0, limit) : TEAM;
  if (!team.length) {
    if (!SHOW_PLACEHOLDERS) return null;
    return (
      <div className="team-grid">
        {['Principal dentist', 'Dentist', 'Dental assistant', 'Practice manager'].slice(0, limit || 4).map((r) => (
          <article className="team-card" key={r}>
            <Placeholder label={`${r}: photo`} className="team-photo" />
            <h3>Name</h3>
            <p className="team-role">{r} · qualifications</p>
            <p>Short bio supplied by the clinic.</p>
          </article>
        ))}
      </div>
    );
  }
  return (
    <div className="team-grid">
      {team.map((m) => (
        <article className="team-card" key={m.name}>
          <div className="team-photo">
            <Image src={m.photo} alt={`${m.name}, ${m.role}`} fill sizes="(max-width:680px) 100vw, 25vw" className="cover" />
          </div>
          <h3>{m.name}</h3>
          <p className="team-role">{m.role}{m.qualifications ? ` · ${m.qualifications}` : ''}</p>
          {m.bio && <p>{m.bio}</p>}
        </article>
      ))}
    </div>
  );
}
