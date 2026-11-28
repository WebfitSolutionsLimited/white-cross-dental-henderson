import Image from 'next/image';
import { CLINIC_PHOTOS } from '@/lib/site';
import Placeholder from './Placeholder';

export default function ClinicGallery({ limit }) {
  const photos = limit ? CLINIC_PHOTOS.slice(0, limit) : CLINIC_PHOTOS;
  if (!photos.length) {
    const slots = ['Clinic exterior', 'Reception', 'Waiting area', 'Treatment room', 'Dental chair', 'Equipment'];
    const used = slots.slice(0, limit || slots.length);
    return (
      <div className="gallery">
        {used.map((s) => <Placeholder key={s} label={s} className="gallery-item" />)}
      </div>
    );
  }
  return (
    <div className="gallery">
      {photos.map((p) => (
        <figure className="gallery-item" key={p.src}>
          <Image src={p.src} alt={p.alt} fill sizes="(max-width:680px) 100vw, 33vw" className="cover" />
          {p.caption && <figcaption>{p.caption}</figcaption>}
        </figure>
      ))}
    </div>
  );
}
