import { ImageResponse } from 'next/og';

export const size = {
  width: 180,
  height: 180,
};
export const contentType = 'image/png';

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: '#0C0C0C',
          fontFamily: 'sans-serif',
          fontWeight: 900,
          fontSize: 112,
          letterSpacing: '-0.06em',
          color: '#FFFFFF',
        }}
      >
        <span>n</span>
        <span style={{ color: '#C6FF3D' }}>.</span>
      </div>
    ),
    { ...size }
  );
}
