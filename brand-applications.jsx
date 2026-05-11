// Frezze — Applications: business card, lookbook, web hero, hangtag, spec
// Tone: silent, museum-label. Italic rare; brass hairline only.

function BusinessCardBoard() {
  return (
    <div style={{ width: '100%', height: '100%', background: FZ.travertino, padding: 48, position: 'relative', fontFamily: FZ.editorial, overflow: 'hidden' }}>
      <Meta size={9} color={FZ.noce + '88'} style={{ position: 'absolute', top: 18, left: 22 }}>09 · BIZNESOWE · 85 × 55 mm</Meta>

      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 40 }}>
        {/* Front — walnut */}
        <div style={{
          width: 380, height: 244, background: FZ.noceDeep, color: FZ.calce, padding: '28px 30px',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          boxShadow: '0 30px 60px -30px rgba(0,0,0,0.5)', position: 'relative', overflow: 'hidden',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <Caps size={8} tracking="0.55em" color={FZ.calce} style={{ opacity: 0.6 }}>Atelier · MMXXVI</Caps>
            <Caps size={8} tracking="0.55em" color={FZ.calce} style={{ opacity: 0.4 }}>FZ–001</Caps>
          </div>
          <div>
            <div style={{
              fontFamily: FZ.arch, fontWeight: 400, fontSize: 38,
              letterSpacing: '0.42em', paddingLeft: '0.42em',
              color: FZ.calce, lineHeight: 1,
            }}>
              FREZZE
            </div>
            <div style={{ marginTop: 14, height: 0.5, background: FZ.ottone, opacity: 0.7, width: '38%' }} />
            <Caps size={8} tracking="0.6em" color={FZ.calce} style={{ marginTop: 12, opacity: 0.55 }}>Frezowane Panele Ścienne</Caps>
          </div>
        </div>

        {/* Back — calce */}
        <div style={{
          width: 380, height: 244, background: FZ.calce, color: FZ.noce, padding: '28px 30px',
          display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
          boxShadow: '0 30px 60px -30px rgba(0,0,0,0.3)', border: `0.5px solid ${FZ.noce}22`,
        }}>
          <div>
            <div style={{
              fontFamily: FZ.arch, fontWeight: 400, fontSize: 26, lineHeight: 1.05,
              letterSpacing: '0.06em', textTransform: 'uppercase', color: FZ.noce,
            }}>
              Aldo Bianchi
            </div>
            <Caps size={9} tracking="0.5em" color={FZ.noceWarm} style={{ marginTop: 8 }}>Direttore · Atelier</Caps>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, fontFamily: FZ.mono, fontSize: 10, lineHeight: 1.6, letterSpacing: '0.04em', color: FZ.noce }}>
            <div>aldo@frezze.com<br/>+48 22 000 00 00</div>
            <div style={{ textAlign: 'right' }}>ul. Mokotowska 12<br/>00-561 Warszawa</div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LookbookBoard() {
  return (
    <div style={{ width: '100%', height: '100%', background: FZ.parchment, position: 'relative', fontFamily: FZ.editorial, overflow: 'hidden' }}>
      <Meta size={9} color={FZ.noce + '88'} style={{ position: 'absolute', top: 16, left: 22, zIndex: 3 }}>10 · LOOKBOOK · ROZKŁADÓWKA</Meta>
      <div style={{ position: 'absolute', top: 40, bottom: 40, left: '50%', width: 0.5, background: FZ.noce + '22', zIndex: 2 }} />

      <div style={{ position: 'absolute', inset: 40, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40 }}>
        {/* Left — full-bleed photo */}
        <div style={{ position: 'relative', overflow: 'hidden' }}>
          <img src="assets/interior-loft.jpg" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.72)' }} />
          <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(180deg, ${FZ.noceDeep}55 0%, transparent 35%, ${FZ.noceDeep}cc 100%)` }} />
          <div style={{ position: 'absolute', top: 28, left: 28, right: 28, color: FZ.calce }}>
            <Caps size={10} tracking="0.55em" color={FZ.calce} style={{ opacity: 0.7 }}>Linia Onda · No. 07</Caps>
          </div>
          <div style={{ position: 'absolute', bottom: 64, left: 28, right: 28 }}>
            <div style={{
              fontFamily: FZ.arch, fontWeight: 400, fontSize: 52, color: FZ.calce,
              lineHeight: 1.05, letterSpacing: '0.06em', textTransform: 'uppercase',
            }}>
              Penthouse<br/>Warszawa
            </div>
          </div>
          <Meta size={9} color={FZ.calce + '99'} style={{ position: 'absolute', bottom: 24, left: 28 }}>fot. M. Kowalski · MMXXVI · Plate I</Meta>
        </div>

        {/* Right — editorial */}
        <div style={{ display: 'flex', flexDirection: 'column', padding: '8px 24px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <Caps size={10} tracking="0.55em" color={FZ.noceWarm}>Notatka projektowa</Caps>
            <Meta size={9} color={FZ.noce + '88'}>pag. 24–25</Meta>
          </div>
          <span style={{ display: 'block', height: 0.5, background: FZ.noce, opacity: 0.4, marginTop: 14 }} />

          <h2 style={{
            fontFamily: FZ.arch, fontWeight: 400, fontSize: 58, lineHeight: 1.1, margin: '36px 0 22px',
            letterSpacing: '0.04em', textTransform: 'uppercase', color: FZ.noce,
          }}>
            Pion, który oddycha.
          </h2>
          <div style={{ fontFamily: FZ.editorial, fontStyle: 'italic', fontSize: 20, color: FZ.noceWarm, lineHeight: 1.45, maxWidth: 460, fontWeight: 300 }}>
            Linia Onda powstała z&nbsp;myślą o&nbsp;wnętrzach, w&nbsp;których wysokość jest cnotą — apartamentach i&nbsp;poddaszach o&nbsp;dramatycznej skali.
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 36, fontFamily: FZ.editorial, fontSize: 14, lineHeight: 1.6, color: FZ.noce }}>
            <p style={{ margin: 0, textIndent: 20 }}>
              Pionowy splot frezów łączy moduły w&nbsp;ciągłą falę. Powierzchnia odbiera światło inaczej w&nbsp;ciągu dnia i&nbsp;wieczorem — usłojenie orzecha amerykańskiego zmienia temperaturę pomieszczenia.
            </p>
            <p style={{ margin: 0, textIndent: 20 }}>
              Panele dostarczamy w&nbsp;trzech modułach o&nbsp;tej samej szerokości i&nbsp;trzech wysokościach. Pozwala to&nbsp;budować rozkład bez fug widocznych z&nbsp;dystansu kanapy.
            </p>
          </div>

          <div style={{ marginTop: 'auto', paddingTop: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <Caps size={9} tracking="0.5em" color={FZ.noceWarm}>Specyfikacja</Caps>
              <div style={{ fontFamily: FZ.mono, fontSize: 11, marginTop: 8, lineHeight: 1.6, color: FZ.noce }}>
                FZ-OND-12 · 1200 × 2400 × 18 mm<br/>
                Noce Canaletto · Olej mat · R12
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{
                fontFamily: FZ.arch, fontWeight: 400, fontSize: 18,
                letterSpacing: '0.42em', paddingLeft: '0.42em', color: FZ.noce,
              }}>
                FREZZE
              </div>
              <Meta size={9} color={FZ.noce + '88'} style={{ marginTop: 6 }}>frezze.com</Meta>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function WebHeroBoard() {
  return (
    <div style={{ width: '100%', height: '100%', background: FZ.noceDeep, fontFamily: FZ.editorial, position: 'relative', overflow: 'hidden' }}>
      {/* browser chrome */}
      <div style={{ height: 36, background: FZ.calceCool, borderBottom: `0.5px solid ${FZ.noce}22`, display: 'flex', alignItems: 'center', padding: '0 16px', gap: 10 }}>
        <span style={{ width: 8, height: 8, borderRadius: 4, background: FZ.noce + '55' }} />
        <span style={{ width: 8, height: 8, borderRadius: 4, background: FZ.noce + '33' }} />
        <span style={{ width: 8, height: 8, borderRadius: 4, background: FZ.noce + '22' }} />
        <div style={{ flex: 1, textAlign: 'center', fontFamily: FZ.mono, fontSize: 10, color: FZ.noce + '88', letterSpacing: '0.06em' }}>frezze.com</div>
      </div>

      {/* nav */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '28px 56px', position: 'relative', zIndex: 3 }}>
        <div style={{
          fontFamily: FZ.arch, fontWeight: 400, fontSize: 18,
          letterSpacing: '0.42em', paddingLeft: '0.42em', color: FZ.calce,
        }}>
          FREZZE
        </div>
        <div style={{ display: 'flex', gap: 40 }}>
          {['Kolekcje', 'Atelier', 'Realizacje', 'Pracownie', 'Kontakt'].map((x) => (
            <Caps key={x} size={10} tracking="0.4em" color={FZ.calce} style={{ opacity: 0.75 }}>{x}</Caps>
          ))}
        </div>
        <Caps size={10} tracking="0.4em" color={FZ.calce} style={{ opacity: 0.6 }}>PL · EN · IT</Caps>
      </div>

      {/* full-bleed image right */}
      <div style={{ position: 'absolute', top: 36, right: 0, bottom: 0, width: '52%', overflow: 'hidden' }}>
        <img src="assets/panel-fish.jpg" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', filter: 'brightness(0.85)' }} />
        <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(90deg, ${FZ.noceDeep}f5 0%, ${FZ.noceDeep}55 35%, transparent 100%)` }} />
      </div>

      {/* hero copy */}
      <div style={{ position: 'absolute', top: 140, left: 56, right: 56, bottom: 56, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <Caps size={11} tracking="0.55em" color={FZ.calce} style={{ opacity: 0.7 }}>Nuova Collezione · Primavera ’26</Caps>
        <h1 style={{
          fontFamily: FZ.arch, fontWeight: 400, fontSize: 124, lineHeight: 1.05,
          margin: '32px 0 0', letterSpacing: '0.04em', textTransform: 'uppercase',
          color: FZ.calce, maxWidth: '90%',
        }}>
          Drewno cięte<br/>rysunkiem.
        </h1>
        <span style={{ display: 'block', height: 0.5, background: FZ.ottone, opacity: 0.7, marginTop: 36, width: '32%' }} />
        <div style={{ fontFamily: FZ.editorial, fontStyle: 'italic', fontSize: 22, color: FZ.calce, opacity: 0.75, marginTop: 28, maxWidth: 520, lineHeight: 1.45, fontWeight: 300 }}>
          Frezowane panele ścienne dla pracowni, które wiedzą, że detal jest ostatecznym argumentem.
        </div>
        <div style={{ display: 'flex', gap: 14, marginTop: 44 }}>
          <button style={{
            fontFamily: FZ.caps, fontSize: 10.5, letterSpacing: '0.55em',
            textTransform: 'uppercase', color: FZ.noceDeep, background: FZ.calce,
            border: 'none', padding: '18px 32px', cursor: 'pointer',
          }}>
            Zamów próbnik
          </button>
          <button style={{
            fontFamily: FZ.caps, fontSize: 10.5, letterSpacing: '0.55em',
            textTransform: 'uppercase', color: FZ.calce, background: 'transparent',
            border: `0.6px solid ${FZ.calce}88`, padding: '18px 32px', cursor: 'pointer',
          }}>
            Katalog &nbsp;PDF
          </button>
        </div>
      </div>

      <Meta size={9} color={FZ.calce} style={{ position: 'absolute', bottom: 28, left: 56, opacity: 0.55 }}>
        01 — Onda &nbsp; · &nbsp; 02 — Stadio &nbsp; · &nbsp; 03 — Foglio &nbsp; · &nbsp; 04 — Concavo
      </Meta>
      <Meta size={9} color={FZ.calce} style={{ position: 'absolute', bottom: 28, right: 56, opacity: 0.55 }}>MMXXVI · Vol. I</Meta>
    </div>
  );
}

function HangtagBoard() {
  return (
    <div style={{ width: '100%', height: '100%', background: FZ.travertino, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 50, fontFamily: FZ.editorial }}>
      <Meta size={9} color={FZ.noce + '88'} style={{ position: 'absolute', top: 16, left: 22 }}>11 · HANG-TAG · NA PRÓBCE</Meta>

      <div style={{
        width: 260, height: 520, background: FZ.calce, position: 'relative',
        boxShadow: '0 30px 60px -30px rgba(0,0,0,0.45)', border: `0.5px solid ${FZ.noce}22`,
        padding: '44px 26px 30px', display: 'flex', flexDirection: 'column',
      }}>
        <div style={{ position: 'absolute', top: 22, left: '50%', transform: 'translateX(-50%)', width: 14, height: 14, borderRadius: 14, border: `1px solid ${FZ.noce}`, background: FZ.travertino }} />

        <div style={{ marginTop: 12, textAlign: 'center' }}>
          <div style={{
            fontFamily: FZ.arch, fontWeight: 400, fontSize: 22,
            letterSpacing: '0.42em', paddingLeft: '0.42em', color: FZ.noce, lineHeight: 1,
          }}>
            FREZZE
          </div>
          <Caps size={8} tracking="0.6em" color={FZ.noceWarm} style={{ marginTop: 12 }}>Frezowane Panele</Caps>
        </div>

        <div style={{ marginTop: 36, display: 'flex', justifyContent: 'center' }}>
          <Stadium w={56} h={150} color={FZ.noce} stroke={1} />
        </div>

        <div style={{ marginTop: 28, textAlign: 'center' }}>
          <div style={{
            fontFamily: FZ.arch, fontWeight: 400, fontSize: 28,
            letterSpacing: '0.1em', textTransform: 'uppercase', color: FZ.noce, lineHeight: 1,
          }}>
            Stadio
          </div>
          <Caps size={9} tracking="0.5em" color={FZ.noceWarm} style={{ marginTop: 10 }}>FZ–STA–04</Caps>
        </div>

        <div style={{ marginTop: 'auto' }}>
          <span style={{ display: 'block', height: 0.5, background: FZ.noce, opacity: 0.35 }} />
          <div style={{ marginTop: 14, fontFamily: FZ.mono, fontSize: 9, lineHeight: 1.65, letterSpacing: '0.06em', color: FZ.noce, textAlign: 'left' }}>
            NOCE CANALETTO<br/>
            1200 × 2400 × 18 MM<br/>
            OLEJ MAT · FREZ 1.6 MM
          </div>
          <div style={{ marginTop: 14, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <Meta size={8} color={FZ.noce + '88'}>MMXXVI</Meta>
            <Meta size={8} color={FZ.noce + '88'}>frezze.com</Meta>
          </div>
        </div>
      </div>

      {/* sample chip */}
      <div style={{
        width: 240, height: 340, position: 'relative',
        boxShadow: '0 30px 60px -30px rgba(0,0,0,0.5)',
        backgroundImage: 'url(assets/panel-arches.jpg)', backgroundSize: 'cover', backgroundPosition: 'center',
      }}>
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '16px 14px 14px', background: 'linear-gradient(to top, rgba(0,0,0,0.65), transparent)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <Caps size={9} tracking="0.55em" color={FZ.calce}>Próbnik · 1 / 6</Caps>
          <Caps size={9} tracking="0.55em" color={FZ.calce} style={{ opacity: 0.8 }}>Onda</Caps>
        </div>
      </div>
    </div>
  );
}

function SpecSheetBoard() {
  const specs = [
    ['Wymiar', '1200 × 2400 × 18 mm'],
    ['Gatunek', 'Noce Canaletto · A/A'],
    ['Wykończenie', 'Olej naturalny · mat 5°'],
    ['Frezowanie', 'CNC · R12 · głęb. 1.6 mm'],
    ['Klasa pożar.', 'B-s1, d0 (EN 13501)'],
    ['Montaż', 'Klips ukryty · klej hybrydowy'],
    ['Czas realizacji', '6–8 tygodni · MOQ 6 m²'],
  ];
  return (
    <div style={{ width: '100%', height: '100%', background: FZ.calce, color: FZ.noce, fontFamily: FZ.editorial, padding: 56, position: 'relative', overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
        <div style={{
          fontFamily: FZ.arch, fontWeight: 400, fontSize: 20,
          letterSpacing: '0.42em', paddingLeft: '0.42em', color: FZ.noce,
        }}>
          FREZZE
        </div>
        <Meta>FZ–STA–04 · KT · MMXXVI</Meta>
      </div>
      <span style={{ display: 'block', height: 0.5, background: FZ.noce, opacity: 0.4, marginTop: 18 }} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.05fr', gap: 48, marginTop: 36, height: 'calc(100% - 170px)' }}>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <Caps size={10} tracking="0.55em" color={FZ.noceWarm}>Karta techniczna</Caps>
          <h2 style={{
            fontFamily: FZ.arch, fontWeight: 400, fontSize: 76, lineHeight: 1.05, margin: '20px 0 16px',
            letterSpacing: '0.04em', textTransform: 'uppercase', color: FZ.noce,
          }}>
            Linia<br/>Stadio.
          </h2>
          <div style={{ fontFamily: FZ.editorial, fontStyle: 'italic', fontSize: 18, color: FZ.noceWarm, maxWidth: 420, lineHeight: 1.5, fontWeight: 300 }}>
            Klasyczny owal w&nbsp;pionie. Czytelny moduł, który skaluje się od&nbsp;recepcji butiku po&nbsp;dwukondygnacyjne atrium.
          </div>

          <div style={{ marginTop: 36 }}>
            <span style={{ display: 'block', height: 0.5, background: FZ.noce, opacity: 0.4 }} />
            <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: 8, fontFamily: FZ.editorial, fontSize: 15, color: FZ.noce }}>
              <tbody>
                {specs.map(([k, v]) => (
                  <tr key={k} style={{ borderBottom: `0.5px solid ${FZ.noce}22` }}>
                    <td style={{ padding: '12px 0', fontFamily: FZ.caps, fontSize: 10, letterSpacing: '0.4em', textTransform: 'uppercase', color: FZ.noceWarm, width: 160 }}>{k}</td>
                    <td style={{ padding: '12px 0' }}>{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ position: 'relative', flex: 1, overflow: 'hidden' }}>
            <img src="assets/panel-stadium.jpg" alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            <Meta size={9} color={FZ.calce} style={{ position: 'absolute', bottom: 14, left: 14, opacity: 0.85 }}>FIG. I · Stadio · Noce Canaletto</Meta>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6, height: 70 }}>
            <div style={{ background: FZ.noceDeep, position: 'relative' }}><Meta size={8} color={FZ.calce + '99'} style={{ position: 'absolute', bottom: 6, left: 8 }}>Profondo</Meta></div>
            <div style={{ background: FZ.noce, position: 'relative' }}><Meta size={8} color={FZ.calce + '99'} style={{ position: 'absolute', bottom: 6, left: 8 }}>Standard</Meta></div>
            <div style={{ background: FZ.noceLight, position: 'relative' }}><Meta size={8} color={FZ.calce + '99'} style={{ position: 'absolute', bottom: 6, left: 8 }}>Chiaro</Meta></div>
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 36, left: 56, right: 56 }}>
        <span style={{ display: 'block', height: 0.5, background: FZ.noce, opacity: 0.4 }} />
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14 }}>
          <Meta size={9} color={FZ.noce + '88'}>FREZZE · ul. Mokotowska 12 · 00-561 Warszawa</Meta>
          <Meta size={9} color={FZ.noce + '88'}>+48 22 000 00 00 · atelier@frezze.com · frezze.com</Meta>
        </div>
      </div>
    </div>
  );
}

Object.assign(window, { BusinessCardBoard, LookbookBoard, WebHeroBoard, HangtagBoard, SpecSheetBoard });
