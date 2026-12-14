import { ImageResponse } from 'next/og';

export const size = {
  width: 512,
  height: 512,
};
export const contentType = 'image/png';

export default function Icon() {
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
          borderRadius: 96,
          fontFamily: 'sans-serif',
          fontWeight: 900,
          fontSize: 310,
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
