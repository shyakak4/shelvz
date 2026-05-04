export default function BackCircles() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden opacity-40">
      <svg className="absolute w-0 h-0">
        <filter id="grainyNoise">
          <feTurbulence 
            type="fractalNoise" 
            baseFrequency="0.65" 
            numOctaves="3" 
            stitchTiles="stitch" 
          />
          <feColorMatrix type="saturate" values="0" />
          <feComponentTransfer>
            <feFuncA type="linear" slope="0.1" />
          </feComponentTransfer>
        </filter>
      </svg>
      
      {/* Circle 1 */}
      <div 
        className="absolute rounded-full border border-gray-200/20"
        style={{
          width: '846px',
          height: '823px',
          left: '594px',
          top: '-74px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, rgba(233,233,233,0) 80%)',
          filter: 'url(#grainyNoise)'
        }}
      />
      {/* Circle 2 */}
      <div 
        className="absolute rounded-full border border-gray-200/20"
        style={{
          width: '846px',
          height: '823px',
          left: '0px',
          top: '301px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.4) 0%, rgba(233,233,233,0) 80%)',
          filter: 'url(#grainyNoise)'
        }}
      />
    </div>
  );
}