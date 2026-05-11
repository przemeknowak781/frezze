// Frezze — System artboards: typography, color, motif, grid

function TypographyBoard() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: FZ.calce, color: FZ.noce, fontFamily: FZ.editorial, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 56, left: 64, right: 64, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <Caps size={10} tracking="0.55em" color={FZ.noceWarm}>Tipografia</Caps>
        <Caps size={10} tracking="0.55em" color={FZ.noceWarm}>05 · 12</Caps>
      </div>
      <span style={{ position: 'absolute', top: 92, left: 64, right: 64, height: 0.5, background: FZ.noce, opacity: 0.4 }} />

      <div style={{ position: 'absolute', top: 130, left: 64, right: 64, bottom: 64, display: 'grid', gridTemplateColumns: '1.25fr 1fr', gap: 64 }}>
        {/* Display showcase — Roman, held */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <Caps size={10} tracking="0.4em" color={FZ.noceWarm}>Marcellus · Display</Caps>
            <Meta size={9} color={FZ.noce + '88'}>Roman · 400</Meta>
          </div>
          <div style={{ marginTop: 36 }}>
            <div style={{
              fontFamily: FZ.arch, fontWeight: 400, fontSize: 280, lineHeight: 0.95,
              letterSpacing: '0.02em', color: FZ.noce,
            }}>
              Aa
            </div>
          </div>
          <div style={{ marginTop: 'auto', paddingTop: 32 }}>
            <span style={{ display: 'block', height: 0.5, background: FZ.noce, opacity: 0.4 }} />
            <div style={{
              fontFamily: FZ.arch, fontWeight: 400, fontSize: 36, marginTop: 20,
              color: FZ.noce, letterSpacing: '0.06em', lineHeight: 1.15,
              textTransform: 'uppercase',
            }}>
              Powierzchnia<br/>jest treścią.
            </div>
          </div>
        </div>

        {/* Stack of secondaries */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <Caps size={10} color={FZ.noceWarm}>Marcellus · Roman caps</Caps>
              <Meta size={9} color={FZ.noce + '88'}>Tracking 0.1em</Meta>
            </div>
            <div style={{ marginTop: 8 }}><Rule color={FZ.noce + '55'} /></div>
            <div style={{ fontFamily: FZ.arch, fontSize: 36, marginTop: 14, letterSpacing: '0.1em', textTransform: 'uppercase', color: FZ.noce, lineHeight: 1 }}>
              Frezowanie<br/>Inkrustacja
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <Caps size={10} color={FZ.noceWarm}>Cormorant · Editorial</Caps>
              <Meta size={9} color={FZ.noce + '88'}>Italic 300 · Roman 400</Meta>
            </div>
            <div style={{ marginTop: 8 }}><Rule color={FZ.noce + '55'} /></div>
            <div style={{ fontFamily: FZ.editorial, fontSize: 19, lineHeight: 1.45, marginTop: 12, color: FZ.noce }}>
              Każdy panel to fragment kompozycji. Frezowanie wprowadza światło w&nbsp;głąb usłojenia — drewno odzyskuje rysunek.
            </div>
            <div style={{ fontFamily: FZ.editorial, fontStyle: 'italic', fontSize: 15, marginTop: 8, color: FZ.ottone }}>
              „Detal jest sztuką współistnienia." — C. Scarpa
            </div>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <Caps size={10} color={FZ.noceWarm}>Tenor Sans · UI · Caps</Caps>
              <Meta size={9} color={FZ.noce + '88'}>0.32–0.55em</Meta>
            </div>
            <div style={{ marginTop: 8 }}><Rule color={FZ.noce + '55'} /></div>
            <Caps size={13} tracking="0.4em" style={{ marginTop: 12 }}>Katalog · Atelier · Realizacje</Caps>
            <Caps size={10} tracking="0.55em" color={FZ.noceWarm} style={{ marginTop: 6 }}>Onda · Stadio · Foglio · Concavo</Caps>
          </div>

          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <Caps size={10} color={FZ.noceWarm}>JetBrains Mono · Technical</Caps>
              <Meta size={9} color={FZ.noce + '88'}>9–11 px</Meta>
            </div>
            <div style={{ marginTop: 8 }}><Rule color={FZ.noce + '55'} /></div>
            <div style={{ marginTop: 12, fontFamily: FZ.mono, fontSize: 11, lineHeight: 1.65, color: FZ.noce, letterSpacing: '0.05em' }}>
              FZ-STA-04 · 1200 × 2400 × 18 MM<br/>
              NOCE CANALETTO · OLEJ MAT 5°<br/>
              FREZ R12 · 1.6 MM
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ColorBoard() {
  const woods = [
    { n: 'Noce Profondo', code: FZ.noceDeep, role: 'Tło · plakat' },
    { n: 'Noce', code: FZ.noce, role: 'Drewno · korpus' },
    { n: 'Noce Caldo', code: FZ.noceWarm, role: 'Drewno · ciepły' },
    { n: 'Onice', code: FZ.onice, role: 'Rowek · kontra' },
  ];
  const stones = [
    { n: 'Calce', code: FZ.calce, role: 'Tło pierwotne', light: true },
    { n: 'Travertino', code: FZ.travertino, role: 'Kamień · ciepły', light: true },
    { n: 'Parchment', code: FZ.parchment, role: 'Papier', light: true },
  ];
  const accents = [
    { n: 'Ottone', code: FZ.ottone, role: 'Mosiądz · akcent' },
    { n: 'Ottone Chiaro', code: FZ.ottoneBright, role: 'Mosiądz · jasny' },
    { n: 'Sangue', code: FZ.sangue, role: 'Akcent · skóra' },
  ];

  function Swatch({ n, code, role, light, ratio }) {
    return (
      <div style={{
        background: code, color: light ? FZ.noce : FZ.calce,
        padding: '22px 22px 18px', display: 'flex', flexDirection: 'column',
        border: light ? `0.5px solid ${FZ.noce}22` : 'none',
        height: '100%', position: 'relative',
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Stadium w={16} h={36} color={light ? FZ.noce : FZ.calce} stroke={0.8} style={{ opacity: 0.7 }} />
          {ratio && <Meta size={9} color={(light ? FZ.noce : FZ.calce) + '99'}>{ratio}</Meta>}
        </div>
        <div style={{ marginTop: 'auto' }}>
          <div style={{ fontFamily: FZ.arch, fontWeight: 400, fontSize: 24, letterSpacing: '0.08em', lineHeight: 1.1, textTransform: 'uppercase' }}>{n}</div>
          <div style={{ marginTop: 8, fontFamily: FZ.mono, fontSize: 10, letterSpacing: '0.06em', opacity: 0.7 }}>
            {code.toUpperCase()}
          </div>
          <div style={{ fontFamily: FZ.editorial, fontStyle: 'italic', fontSize: 13.5, marginTop: 4, opacity: 0.85 }}>
            {role}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: FZ.parchment, color: FZ.noce, fontFamily: FZ.editorial, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 48, left: 56, right: 56, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <Caps tracking="0.5em" color={FZ.noceWarm}>§ Materia</Caps>
        <Meta>06 / 12</Meta>
      </div>
      <BrassRule color={FZ.ottone} height={1.5} style={{ position: 'absolute', top: 88, left: 56, right: 56 }} />

      <div style={{ position: 'absolute', top: 124, left: 56, right: 56 }}>
        <h2 style={{
          fontFamily: FZ.arch, fontWeight: 400, fontSize: 64, lineHeight: 1.1,
          margin: 0, letterSpacing: '0.05em', textTransform: 'uppercase', color: FZ.noce,
        }}>
          Cztery orzechy,<br/>jeden kamień, jeden mosiądz.
        </h2>
      </div>

      <div style={{ position: 'absolute', top: 360, left: 56, right: 56, bottom: 100 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginBottom: 10 }}>
          <Caps size={10} color={FZ.noceWarm}>Drewno</Caps>
          <span style={{ flex: 1, height: 0.5, background: FZ.noce + '33' }} />
          <Meta size={9} color={FZ.noce + '88'}>60%</Meta>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 8, height: 180 }}>
          {woods.map((c, i) => <Swatch key={c.n} {...c} ratio={['15%','25%','15%','5%'][i]} />)}
        </div>

        <div style={{ display: 'flex', alignItems: 'baseline', gap: 14, marginTop: 18, marginBottom: 10 }}>
          <Caps size={10} color={FZ.noceWarm}>Kamień & papier</Caps>
          <span style={{ flex: 1, height: 0.5, background: FZ.noce + '33' }} />
          <Meta size={9} color={FZ.noce + '88'}>32%</Meta>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1.5fr', gap: 8, height: 140 }}>
          {stones.map((c) => <Swatch key={c.n} {...c} />)}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
            {accents.map((c) => <Swatch key={c.n} {...c} />)}
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 36, left: 56, right: 56, display: 'flex', justifyContent: 'space-between' }}>
        <Meta size={9} color={FZ.noce + '88'}>Proporcja użycia: 60 drewno · 30 kamień · 8 onice · 2 mosiądz</Meta>
        <Meta size={9} color={FZ.noce + '88'}>Pantone: Black 7 · 7530 · 4625 · 871 · 1815</Meta>
      </div>
    </div>
  );
}

function MotifBoard() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: FZ.calce, color: FZ.noce, fontFamily: FZ.editorial, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 48, left: 56, right: 56, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <Caps tracking="0.5em" color={FZ.noceWarm}>§ Modulo</Caps>
        <Meta>07 / 12</Meta>
      </div>
      <BrassRule color={FZ.ottone} height={1.5} style={{ position: 'absolute', top: 88, left: 56, right: 56 }} />

      <div style={{ position: 'absolute', top: 116, left: 56, right: 56 }}>
        <h2 style={{
          fontFamily: FZ.arch, fontWeight: 400, fontSize: 60, lineHeight: 1.1,
          margin: 0, letterSpacing: '0.05em', textTransform: 'uppercase', color: FZ.noce,
        }}>
          Jeden moduł, alfabet powierzchni.
        </h2>
      </div>

      <div style={{ position: 'absolute', top: 296, left: 56, right: 56, bottom: 80, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gridTemplateRows: '1fr 1fr', gap: 12 }}>
        {/* base module — large */}
        <div style={{ background: FZ.parchment, border: `0.5px solid ${FZ.noce}22`, padding: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', gridRow: '1 / 3' }}>
          <Meta size={9} color={FZ.noce + '88'} style={{ position: 'absolute', top: 14, left: 14 }}>01 · Modulo</Meta>
          <Stadium w={120} h={280} color={FZ.noce} stroke={1.4} />
          <Meta size={9} color={FZ.noce + '88'} style={{ position: 'absolute', bottom: 14 }}>R = ½ szer. · 1 : 2.286</Meta>
        </div>

        {/* rhythm */}
        <div style={{ background: FZ.noceWarm, position: 'relative', overflow: 'hidden' }}>
          <Meta size={9} color={FZ.calce + '99'} style={{ position: 'absolute', top: 12, left: 14, zIndex: 2 }}>02 · Ritmo</Meta>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7 }}>
            {[0,1,2,3,4,5].map((i) => <Stadium key={i} w={14} h={170} color={FZ.onice} fill={FZ.onice} stroke={0} />)}
          </div>
        </div>

        {/* bullets list */}
        <div style={{ background: FZ.parchment, border: `0.5px solid ${FZ.noce}22`, padding: 22, position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 11 }}>
          <Meta size={9} color={FZ.noce + '88'} style={{ position: 'absolute', top: 14, left: 14 }}>03 · Bullet</Meta>
          {['Olejowanie mat', 'Frez 1,6 mm', 'Linia Stadio', 'R12 · CNC'].map((t) => (
            <div key={t} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Stadium w={8} h={20} color={FZ.ottone} fill={FZ.ottone} stroke={0} />
              <span style={{ fontFamily: FZ.editorial, fontSize: 15 }}>{t}</span>
            </div>
          ))}
        </div>

        {/* frame with image */}
        <div style={{ background: FZ.parchment, border: `0.5px solid ${FZ.noce}22`, padding: 22, position: 'relative' }}>
          <Meta size={9} color={FZ.noce + '88'} style={{ position: 'absolute', top: 14, left: 14 }}>04 · Cornice</Meta>
          <div style={{
            margin: '34px auto 0', width: 120, height: 200,
            borderRadius: 60, overflow: 'hidden', border: `1px solid ${FZ.noce}`,
            backgroundImage: 'url(assets/panel-arches.jpg)', backgroundSize: 'cover', backgroundPosition: 'center',
          }} />
        </div>

        {/* big arcade pattern */}
        <div style={{ gridColumn: '2 / 5', background: FZ.noceDeep, position: 'relative', overflow: 'hidden' }}>
          <Meta size={9} color={FZ.ottoneSoft} style={{ position: 'absolute', top: 12, left: 14, zIndex: 2 }}>05 · Arcata · pattern</Meta>
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'flex-end', justifyContent: 'center' }}>
            {Array.from({ length: 14 }).map((_, i) => (
              <svg key={i} width="60" height="100%" viewBox="0 0 60 220" preserveAspectRatio="none" style={{ marginLeft: -1 }}>
                <path d={`M 1 220 L 1 30 A 29 29 0 0 1 59 30 L 59 220`}
                  fill="none" stroke={FZ.ottoneBright} strokeWidth="0.9" opacity="0.85" />
              </svg>
            ))}
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 32, left: 56, right: 56 }}>
        <Meta size={9} color={FZ.noce + '88'}>
          Stadion (R = ½ szer.) jest jedynym znakiem graficznym marki. Wszystko inne to typografia, linia, kropka.
        </Meta>
      </div>
    </div>
  );
}

function GridBoard() {
  return (
    <div style={{ position: 'relative', width: '100%', height: '100%', background: FZ.parchment, color: FZ.noce, fontFamily: FZ.editorial, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 48, left: 56, right: 56, display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <Caps tracking="0.5em" color={FZ.noceWarm}>§ Composizione</Caps>
        <Meta>08 / 12</Meta>
      </div>
      <BrassRule color={FZ.ottone} height={1.5} style={{ position: 'absolute', top: 88, left: 56, right: 56 }} />

      <div style={{ position: 'absolute', top: 116, left: 56, right: 56 }}>
        <h2 style={{
          fontFamily: FZ.arch, fontWeight: 400, fontSize: 56, lineHeight: 1.1,
          margin: 0, letterSpacing: '0.05em', textTransform: 'uppercase', color: FZ.noce,
        }}>
          Marginesy generują powagę.
        </h2>
      </div>

      <div style={{ position: 'absolute', top: 270, left: 56, right: 56, bottom: 56, display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 24 }}>
        {/* 12-col */}
        <div style={{ position: 'relative', background: FZ.calce, padding: 22, display: 'flex', flexDirection: 'column' }}>
          <Caps size={10} color={FZ.noceWarm}>A · 12 kolumn</Caps>
          <div style={{ position: 'relative', flex: 1, marginTop: 18 }}>
            <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 3 }}>
              {Array.from({ length: 12 }).map((_, i) => (
                <div key={i} style={{ background: FZ.ottoneSoft + '33', borderTop: `0.5px solid ${FZ.ottone}99`, borderBottom: `0.5px solid ${FZ.ottone}99` }} />
              ))}
            </div>
            <div style={{ position: 'absolute', top: 24, left: 16, right: 16, fontFamily: FZ.arch, fontWeight: 400, fontSize: 26, color: FZ.noce, lineHeight: 1.1, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
              Kolekcje<br/><span style={{ color: FZ.noceWarm }}>’26</span>
            </div>
          </div>
        </div>

        {/* editorial 2-col */}
        <div style={{ position: 'relative', background: FZ.calce, padding: 22, display: 'flex', flexDirection: 'column' }}>
          <Caps size={10} color={FZ.noceWarm}>B · Editorial 2-col</Caps>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 18, marginTop: 18, flex: 1 }}>
            <div>
              <div style={{ fontFamily: FZ.arch, fontWeight: 400, fontSize: 32, lineHeight: 1.05, color: FZ.noce, letterSpacing: '0.08em', textTransform: 'uppercase' }}>
                Linia<br/>Onda
              </div>
              <Rule color={FZ.noce + '55'} style={{ marginTop: 14 }} />
              <Meta size={9} color={FZ.noce + '88'} style={{ marginTop: 10 }}>FZ-OND-12</Meta>
            </div>
            <div style={{ fontFamily: FZ.editorial, fontSize: 13, lineHeight: 1.55, color: FZ.noceWarm }}>
              Frezowanie biegnie pionem, splatając kolejne moduły w&nbsp;ciągłej fali. Kierunek rysunku amplifikuje wysokość pomieszczenia.
            </div>
          </div>
        </div>

        {/* asymmetric Scarpa */}
        <div style={{ position: 'relative', background: FZ.noceDeep, color: FZ.calce, padding: 22, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <Caps size={10} color={FZ.ottoneBright}>C · Scarpa · asymmetria</Caps>
          <div style={{ flex: 1, position: 'relative', marginTop: 18 }}>
            <div style={{ position: 'absolute', top: 0, left: 0, fontFamily: FZ.arch, fontWeight: 400, fontSize: 72, color: FZ.calce, lineHeight: 1, letterSpacing: '0.04em' }}>
              03
            </div>
            <div style={{ position: 'absolute', top: 130, right: 0, textAlign: 'right', width: '60%' }}>
              <Caps size={10} tracking="0.55em" color={FZ.calce} style={{ opacity: 0.7 }}>Stadio</Caps>
              <div style={{ marginTop: 10, height: 0.5, background: FZ.calce, opacity: 0.4 }} />
              <div style={{ fontFamily: FZ.editorial, fontSize: 13, marginTop: 10, color: FZ.calce, opacity: 0.7, lineHeight: 1.5 }}>
                Pełny owal<br/>w&nbsp;rytmie 8 cm.
              </div>
            </div>
            <Stadium w={22} h={64} color={FZ.calce} stroke={0.8}
              style={{ position: 'absolute', bottom: 0, left: 0, opacity: 0.6 }} />
          </div>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { TypographyBoard, ColorBoard, MotifBoard, GridBoard });
