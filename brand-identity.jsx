// Frezze — Identity artboards: manifesto, pillars, logo primary, logo variants
// Tone: silent, museum-label, post-Scarpa. Italic is rare; brass is hairline.

function ManifestoBoard() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: FZ.noceDeep, color: FZ.calce, fontFamily: FZ.editorial, overflow: 'hidden' }}>
      {/* full-bleed panel imagery, very deep */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'url(assets/panel-stadium.jpg)',
        backgroundSize: 'cover', backgroundPosition: 'center',
        filter: 'brightness(0.28) saturate(0.7) contrast(1.05)',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: `linear-gradient(180deg, ${FZ.noceDeep}cc 0%, ${FZ.noceDeep}66 38%, ${FZ.noceDeep}f0 100%)`,
      }} />

      {/* single hairline frame */}
      <span style={{ position: 'absolute', top: 56, left: 56, right: 56, height: 0.5, background: FZ.calce, opacity: 0.22 }} />
      <span style={{ position: 'absolute', bottom: 56, left: 56, right: 56, height: 0.5, background: FZ.calce, opacity: 0.22 }} />

      {/* top strip */}
      <div style={{ position: 'absolute', top: 84, left: 56, right: 56, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <Caps size={10} tracking="0.55em" color={FZ.calce} style={{ opacity: 0.7 }}>Atelier Frezze</Caps>
        <Caps size={10} tracking="0.55em" color={FZ.calce} style={{ opacity: 0.7 }}>MMXXVI · Vol. I</Caps>
      </div>

      {/* center — restrained Roman wordmark, very wide tracking */}
      <div style={{
        position: 'absolute', top: '50%', left: 0, right: 0,
        transform: 'translateY(-50%)', textAlign: 'center',
      }}>
        <div style={{
          fontFamily: FZ.arch, fontWeight: 400,
          fontSize: 168, lineHeight: 1,
          letterSpacing: '0.42em',
          paddingLeft: '0.42em',     // optical comp for tracking
          color: FZ.calce,
        }}>
          FREZZE
        </div>
      </div>

      {/* bottom strip */}
      <div style={{ position: 'absolute', bottom: 84, left: 56, right: 56, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
        <Caps size={10} tracking="0.55em" color={FZ.calce} style={{ opacity: 0.55 }}>
          Frezowane panele ścienne
        </Caps>
        <Caps size={10} tracking="0.55em" color={FZ.calce} style={{ opacity: 0.55 }}>
          Mediolan · Warszawa
        </Caps>
      </div>
    </div>
  );
}

function PillarsBoard() {
  const pillars = [
    { n: 'I',   t: 'Precyzja', d: 'Mikrometryczna kontrola toru frezu. Rysunek nie zna przypadku.' },
    { n: 'II',  t: 'Cisza',    d: 'Powierzchnia mówi pierwsza. Typografia ustępuje materiałowi.' },
    { n: 'III', t: 'Rytm',     d: 'Owalny moduł wraca jako bullet, dzielnik, znak. Jeden gest.' },
    { n: 'IV',  t: 'Włochy ’70', d: 'Detal architektoniczny, mosiądz na orzechu, proporcja zamiast ornamentu.' },
  ];
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: FZ.parchment, color: FZ.noce, fontFamily: FZ.editorial, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 64, left: 72, right: 72, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <Caps size={10} tracking="0.55em" color={FZ.noceWarm}>Manifesto</Caps>
        <Caps size={10} tracking="0.55em" color={FZ.noceWarm}>02 · 12</Caps>
      </div>

      {/* single hairline */}
      <span style={{ position: 'absolute', top: 104, left: 72, right: 72, height: 0.5, background: FZ.noce, opacity: 0.4 }} />

      {/* Big restrained headline — Marcellus Roman, all caps, tracked */}
      <div style={{ position: 'absolute', top: 184, left: 72, right: 72 }}>
        <h1 style={{
          fontFamily: FZ.arch, fontWeight: 400,
          fontSize: 96, lineHeight: 1.05, margin: 0,
          letterSpacing: '0.04em', textTransform: 'uppercase',
          color: FZ.noce, maxWidth: '78%',
        }}>
          Marka, która milczy<br/>
          gdy materiał mówi.
        </h1>
        <div style={{
          marginTop: 36, fontFamily: FZ.editorial, fontStyle: 'italic',
          fontSize: 22, lineHeight: 1.5, color: FZ.noceWarm,
          maxWidth: 640, fontWeight: 300,
        }}>
          Cztery zasady prowadzą każdy panel,<br/>
          każdy rysunek, każdy detal montażu.
        </div>
      </div>

      {/* Pillars — quiet four-column ledger */}
      <div style={{
        position: 'absolute', bottom: 80, left: 72, right: 72,
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 0,
      }}>
        {pillars.map((p, i) => (
          <div key={p.n} style={{
            paddingLeft: i === 0 ? 0 : 32, paddingRight: 24,
            borderLeft: i === 0 ? 'none' : `0.5px solid ${FZ.noce}40`,
            display: 'flex', flexDirection: 'column', gap: 16,
          }}>
            <Caps size={10} tracking="0.4em" color={FZ.noceWarm}>{p.n}</Caps>
            <div style={{
              fontFamily: FZ.arch, fontWeight: 400, fontSize: 26,
              color: FZ.noce, lineHeight: 1, letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}>
              {p.t}
            </div>
            <div style={{
              fontFamily: FZ.editorial, fontSize: 15.5, lineHeight: 1.55,
              color: FZ.noceWarm,
            }}>
              {p.d}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LogoPrimaryBoard() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: FZ.calce, color: FZ.noce, fontFamily: FZ.editorial, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 56, left: 64, right: 64, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <Caps size={10} tracking="0.55em" color={FZ.noceWarm}>Wordmark · Primary</Caps>
        <Caps size={10} tracking="0.55em" color={FZ.noceWarm}>03 · 12</Caps>
      </div>
      <span style={{ position: 'absolute', top: 92, left: 64, right: 64, height: 0.5, background: FZ.noce, opacity: 0.4 }} />

      {/* Centered, tracked, Roman — one note, held */}
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{
            fontFamily: FZ.arch, fontWeight: 400,
            fontSize: 156, lineHeight: 1,
            letterSpacing: '0.42em',
            paddingLeft: '0.42em',
            color: FZ.noce,
          }}>
            FREZZE
          </div>
          <div style={{
            marginTop: 38,
            fontFamily: FZ.caps, fontSize: 11.5,
            letterSpacing: '0.62em', textTransform: 'uppercase',
            color: FZ.noceWarm,
          }}>
            Atelier · Frezowane Panele · Mediolan
          </div>
        </div>
      </div>

      {/* Spec strip — JetBrains Mono, very small, technical */}
      <div style={{
        position: 'absolute', bottom: 56, left: 64, right: 64,
        display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24,
        paddingTop: 20, borderTop: `0.5px solid ${FZ.noce}30`,
      }}>
        {[
          ['Typeface',  'Marcellus · 400'],
          ['Tracking',  '0.42 em'],
          ['Color',     'Noce  #291810'],
          ['Min. h.',   '12 mm / 34 px'],
        ].map(([k, v]) => (
          <div key={k}>
            <Meta size={9} color={FZ.noce + '88'}>{k}</Meta>
            <div style={{ fontFamily: FZ.mono, fontSize: 11, marginTop: 6, letterSpacing: '0.04em' }}>{v}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function LogoVariantsBoard() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: FZ.parchment, color: FZ.noce, fontFamily: FZ.editorial, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 56, left: 64, right: 64, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <Caps size={10} tracking="0.55em" color={FZ.noceWarm}>Warianty · Lockupy</Caps>
        <Caps size={10} tracking="0.55em" color={FZ.noceWarm}>04 · 12</Caps>
      </div>
      <span style={{ position: 'absolute', top: 92, left: 64, right: 64, height: 0.5, background: FZ.noce, opacity: 0.4 }} />

      <div style={{
        position: 'absolute', top: 130, left: 64, right: 64, bottom: 64,
        display: 'grid', gridTemplateColumns: '1.35fr 1fr', gridTemplateRows: '1fr 1fr', gap: 16,
      }}>
        {/* hero — on walnut, full bleed */}
        <div style={{
          gridRow: '1 / 3',
          background: FZ.noceDeep, color: FZ.calce,
          padding: '40px 44px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Caps size={9} tracking="0.55em" color={FZ.calce} style={{ opacity: 0.6 }}>A · Hero · Walnut</Caps>
            <Caps size={9} tracking="0.55em" color={FZ.calce} style={{ opacity: 0.4 }}>FZ–LOGO–001</Caps>
          </div>

          <div>
            <div style={{
              fontFamily: FZ.arch, fontWeight: 400,
              fontSize: 124, lineHeight: 1,
              letterSpacing: '0.42em', paddingLeft: '0.42em',
              color: FZ.calce,
            }}>
              FREZZE
            </div>
            <div style={{
              marginTop: 28, height: 0.5, background: FZ.ottone, width: '40%', opacity: 0.7,
            }} />
            <div style={{
              marginTop: 18,
              fontFamily: FZ.caps, fontSize: 11, letterSpacing: '0.62em',
              textTransform: 'uppercase', color: FZ.calce, opacity: 0.7,
            }}>
              Atelier · Mediolan
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <Caps size={9} tracking="0.5em" color={FZ.calce} style={{ opacity: 0.4 }}>MMXXVI</Caps>
          </div>
        </div>

        {/* stacked, light */}
        <div style={{
          background: FZ.calce, padding: '32px 28px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18,
          border: `0.5px solid ${FZ.noce}22`, position: 'relative',
        }}>
          <Caps size={9} tracking="0.55em" color={FZ.noceWarm} style={{ position: 'absolute', top: 16, left: 16 }}>B · Stacked</Caps>
          <Stadium w={16} h={42} color={FZ.noce} stroke={1} />
          <div style={{
            fontFamily: FZ.arch, fontWeight: 400, fontSize: 38,
            letterSpacing: '0.42em', paddingLeft: '0.42em',
            color: FZ.noce, lineHeight: 1,
          }}>
            FREZZE
          </div>
          <div style={{
            fontFamily: FZ.caps, fontSize: 9, letterSpacing: '0.55em',
            textTransform: 'uppercase', color: FZ.noceWarm,
          }}>
            Atelier · MMXXVI
          </div>
        </div>

        {/* monogram F on walnut — engraved feel */}
        <div style={{
          background: FZ.noceWarm, color: FZ.calce,
          padding: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative',
        }}>
          <Caps size={9} tracking="0.55em" color={FZ.calce} style={{ position: 'absolute', top: 16, left: 16, opacity: 0.6 }}>C · Monogram</Caps>
          <div style={{ position: 'relative', width: 130, height: 210 }}>
            <Stadium w={130} h={210} color={FZ.ottoneSoft} stroke={0.8} style={{ position: 'absolute', opacity: 0.85 }} />
            <div style={{
              position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontFamily: FZ.arch, fontWeight: 400, fontSize: 120,
              color: FZ.calce, lineHeight: 1,
            }}>
              F
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { ManifestoBoard, PillarsBoard, LogoPrimaryBoard, LogoVariantsBoard });
