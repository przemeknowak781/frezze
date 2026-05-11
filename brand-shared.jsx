// Frezze — shared brand tokens, marks, primitives

const FZ = {
  // wood
  noceDeep: '#160d09',
  noce: '#291810',
  noceWarm: '#4a2a1a',
  noceLight: '#8a5230',
  onice: '#070504',
  // neutrals
  calce: '#f2ece0',
  calceCool: '#e8dfca',
  travertino: '#d6c4a0',
  parchment: '#f7f2e6',
  // accents
  ottone: '#a37f30',
  ottoneSoft: '#caa45a',
  ottoneBright: '#e8c074',
  sangue: '#6a1f1a',     // oxblood — Scarpa-Olivetti detail
  ink: '#171210',

  // typography
  display: '"Italiana", "Cormorant Garamond", serif',
  editorial: '"Cormorant Garamond", "Italiana", serif',
  arch: '"Marcellus", "Cormorant Garamond", serif',
  caps: '"Tenor Sans", "Marcellus", sans-serif',
  mono: '"JetBrains Mono", ui-monospace, monospace',
};

// ── Stadium (the brand's signature oval) ──────────────────────────
function Stadium({ w = 24, h = 56, stroke = 1.2, color = 'currentColor', fill = 'none', style = {}, ...rest }) {
  const r = w / 2;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: 'block', ...style }} {...rest}>
      <rect x={stroke / 2} y={stroke / 2}
            width={w - stroke} height={h - stroke}
            rx={r - stroke / 2} ry={r - stroke / 2}
            fill={fill} stroke={color} strokeWidth={stroke} />
    </svg>
  );
}

// ── Wordmark — FREZZE, Italiana, the two Z's overlap into a ligature ──
function Wordmark({
  size = 96,
  color = FZ.noce,
  accent,                  // kept for API compatibility; ignored in quiet wordmark
  tracking = '0.34em',
  italic = false,
  ligature = false,
  showMark = false,
  weight = 400,
}) {
  return (
    <div style={{
      display: 'inline-flex', alignItems: 'center', gap: size * 0.22,
      fontFamily: FZ.arch, fontWeight: weight,
      fontStyle: italic ? 'italic' : 'normal',
      fontSize: size, lineHeight: 1, color,
      letterSpacing: tracking,
      textTransform: 'uppercase',
      whiteSpace: 'nowrap',
    }}>
      {showMark && (
        <Stadium w={size * 0.22} h={size * 0.7} stroke={Math.max(0.6, size * 0.01)} color={color} />
      )}
      <span style={{ display: 'inline-flex' }}>FREZZE</span>
    </div>
  );
}

// ── Mono metadata strip — for technical labels at corners ─────────
function Meta({ children, color = 'rgba(0,0,0,0.55)', size = 10, style = {} }) {
  return (
    <div style={{
      fontFamily: FZ.mono, fontSize: size, lineHeight: 1.4,
      letterSpacing: '0.08em', textTransform: 'uppercase', color, ...style,
    }}>{children}</div>
  );
}

// ── Caps eyebrow ──────────────────────────────────────────────────
function Caps({ children, color = 'currentColor', size = 11, tracking = '0.32em', style = {} }) {
  return (
    <div style={{
      fontFamily: FZ.caps, fontSize: size, lineHeight: 1.2,
      letterSpacing: tracking, textTransform: 'uppercase', color, ...style,
    }}>{children}</div>
  );
}

// ── Hairline rule with two end dots (Scarpa detail) ───────────────
function Rule({ color = FZ.noce, thickness = 0.5, style = {} }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6, ...style }}>
      <span style={{ width: 4, height: 4, borderRadius: 4, background: color }} />
      <span style={{ flex: 1, height: thickness, background: color }} />
      <span style={{ width: 4, height: 4, borderRadius: 4, background: color }} />
    </div>
  );
}

// ── Brass rule — thick architectural inlay ────────────────────────
function BrassRule({ color = FZ.ottone, height = 0.75, style = {} }) {
  return (
    <div style={{
      height, background: color, opacity: 0.85,
      ...style,
    }} />
  );
}

// ── Triple Scarpa rule — three offset hairlines ───────────────────
function ScarpaRule({ color = FZ.noce, style = {} }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 3, ...style }}>
      <span style={{ height: 0.5, background: color }} />
      <span style={{ height: 0.5, background: color, marginLeft: '8%', marginRight: '8%' }} />
      <span style={{ height: 0.5, background: color }} />
    </div>
  );
}

// ── Edition mark — Roman numeral + year ───────────────────────────
function EditionMark({ color = 'currentColor', size = 11, style = {} }) {
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color, ...style }}>
      <span style={{ fontFamily: FZ.arch, fontSize: size * 1.2, letterSpacing: '0.18em' }}>MMXXVI</span>
      <span style={{ width: 1, height: size, background: 'currentColor', opacity: 0.5 }} />
      <span style={{ fontFamily: FZ.caps, fontSize: size, letterSpacing: '0.3em', textTransform: 'uppercase' }}>Vol. I</span>
    </div>
  );
}

// ── Artboard chrome wrapper — corner crops + meta strip ──────────
function Sheet({ bg = FZ.calce, fg = FZ.noce, label, children, padding = 56, showCorners = true, style = {} }) {
  return (
    <div style={{
      position: 'relative', width: '100%', height: '100%', background: bg, color: fg,
      fontFamily: FZ.editorial, overflow: 'hidden', ...style,
    }}>
      {showCorners && <Corners color={fg} inset={20} length={14} />}
      <div style={{
        position: 'absolute', inset: 0, padding,
        display: 'flex', flexDirection: 'column',
      }}>
        {children}
      </div>
      {label && (
        <Meta color={fg + 'aa'} size={9} style={{
          position: 'absolute', bottom: 18, right: 22, opacity: 0.7,
        }}>{label}</Meta>
      )}
    </div>
  );
}

function Corners({ color = FZ.noce, inset = 20, length = 14, thickness = 0.6 }) {
  const c = { position: 'absolute', background: color, opacity: 0.5 };
  return (
    <>
      <span style={{ ...c, top: inset, left: inset, width: length, height: thickness }} />
      <span style={{ ...c, top: inset, left: inset, width: thickness, height: length }} />
      <span style={{ ...c, top: inset, right: inset, width: length, height: thickness }} />
      <span style={{ ...c, top: inset, right: inset, width: thickness, height: length }} />
      <span style={{ ...c, bottom: inset, left: inset, width: length, height: thickness }} />
      <span style={{ ...c, bottom: inset, left: inset, width: thickness, height: length }} />
      <span style={{ ...c, bottom: inset, right: inset, width: length, height: thickness }} />
      <span style={{ ...c, bottom: inset, right: inset, width: thickness, height: length }} />
    </>
  );
}

Object.assign(window, { FZ, Stadium, Wordmark, Meta, Caps, Rule, BrassRule, ScarpaRule, EditionMark, Sheet, Corners });
