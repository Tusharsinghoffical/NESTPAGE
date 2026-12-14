import { ImageResponse } from 'next/og';

export const alt = 'NEST — Gen Z Creator-Led Agency in New Delhi';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0C0C0C',
          color: '#F7F7F7',
          padding: '64px 72px',
          fontFamily: 'sans-serif',
          position: 'relative',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'baseline',
              fontSize: 56,
              fontWeight: 900,
              letterSpacing: '-0.06em',
            }}
          >
            <span>hey nest</span>
            <span style={{ color: '#C6FF3D' }}>.</span>
          </div>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              border: '2px solid rgba(255,255,255,0.22)',
              borderRadius: 999,
              padding: '12px 24px',
              fontSize: 22,
              color: 'rgba(255,255,255,0.88)',
            }}
          >
            <span
              style={{
                width: 12,
                height: 12,
                borderRadius: 999,
                backgroundColor: '#C6FF3D',
                display: 'flex',
              }}
            />
            <span>CR Park, New Delhi</span>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              fontSize: 74,
              fontWeight: 800,
              lineHeight: 1.05,
              letterSpacing: '-0.04em',
            }}
          >
            <span>We make brands&nbsp;</span>
            <span
              style={{
                backgroundColor: '#C6FF3D',
                color: '#0C0C0C',
                padding: '4px 22px',
                borderRadius: 20,
              }}
            >
              go viral
            </span>
            <span>&nbsp;with Gen Z creators.</span>
          </div>
          <div
            style={{
              fontSize: 28,
              color: 'rgba(255,255,255,0.72)',
              maxWidth: 920,
            }}
          >
            Influencer campaigns, ad-ready UGC &amp; Reels, exclusive creator
            management, and social media built for India&apos;s internet culture.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: 24,
            borderTop: '1px solid rgba(255,255,255,0.16)',
            paddingTop: 28,
            fontSize: 22,
            fontWeight: 700,
          }}
        >
          <span style={{ color: '#C6FF3D' }}>500+ Campaigns</span>
          <span style={{ color: 'rgba(255,255,255,0.4)' }}>·</span>
          <span style={{ color: '#FFFFFF' }}>100M+ Views</span>
          <span style={{ color: 'rgba(255,255,255,0.4)' }}>·</span>
          <span style={{ color: '#FFFFFF' }}>100+ Brands</span>
          <span style={{ color: 'rgba(255,255,255,0.4)' }}>·</span>
          <span style={{ color: '#FFFFFF' }}>5,000+ Creators</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
