import { ImageResponse } from 'next/og';
import { profile } from '@/data/profile';

export const alt = `${profile.name} — Software Developer Portfolio`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        height: '100%',
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        backgroundColor: '#0B0F14',
        color: '#F3F6FA',
        padding: '72px 80px',
        fontFamily: 'system-ui, -apple-system, sans-serif',
        border: '12px solid #111821',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
        <div
          style={{
            width: '48px',
            height: '48px',
            borderRadius: '10px',
            border: '2px solid #2DD4BF',
            backgroundColor: 'rgba(45, 212, 191, 0.14)',
            color: '#2DD4BF',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '20px',
            fontWeight: 700,
          }}
        >
          {profile.initials}
        </div>
        <span style={{ fontSize: '22px', color: '#A8B5C6' }}>Developer Portfolio</span>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <div style={{ fontSize: '64px', fontWeight: 700, letterSpacing: '-0.03em' }}>
          {profile.name}
        </div>
        <div style={{ fontSize: '30px', color: '#2DD4BF', fontWeight: 500 }}>{profile.title}</div>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: '20px',
          color: '#8A9AB0',
        }}
      >
        <span>{profile.location}</span>
        <span>{profile.email}</span>
      </div>
    </div>,
    {
      ...size,
    },
  );
}
