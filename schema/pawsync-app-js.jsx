// Pawsync App — Full interactive prototype v2
const { useState, useEffect, useRef } = React;

// ── Design tokens ──────────────────────────────────────────
const C = {
  cream:  '#f0ebe0',
  brown:  '#3d2314',
  terra:  '#c45a5a',
  amber:  '#e8c97a',
  sage:   '#a8a48a',
  card:   '#faf7f2',
  muted:  '#9a8878',
  border: '#e0d8cc',
};
const FONT = "'DM Sans', sans-serif";

// ── Breed data ─────────────────────────────────────────────
const BREEDS = {
  Dog: [
    'Australian Shepherd','Basset Hound','Beagle','Belgian Malinois','Bernese Mountain Dog',
    'Bichon Frisé','Border Collie','Boston Terrier','Boxer','Bulldog',
    'Bullmastiff','Cane Corso','Cavalier King Charles Spaniel','Chihuahua','Chow Chow',
    'Cocker Spaniel','Dachshund','Dalmatian','Doberman Pinscher','French Bulldog',
    'German Shepherd','German Shorthaired Pointer','Golden Retriever','Great Dane','Greyhound',
    'Irish Setter','Jack Russell Terrier','Labrador Retriever','Lhasa Apso','Maltese',
    'Miniature Pinscher','Miniature Schnauzer','Newfoundland','Old English Sheepdog','Papillon',
    'Pekingese','Pit Bull Terrier','Pointer','Pomeranian','Poodle',
    'Portuguese Water Dog','Pug','Rhodesian Ridgeback','Rottweiler','Saint Bernard',
    'Samoyed','Scottish Terrier','Shar Pei','Shetland Sheepdog','Shih Tzu',
    'Siberian Husky','Staffordshire Bull Terrier','Vizsla','Weimaraner','Whippet',
    'Yorkshire Terrier','Mixed','Other',
  ],
  Cat: [
    'Abyssinian','American Shorthair','Bengal','Birman','British Shorthair',
    'Burmese','Devon Rex','Exotic Shorthair','Maine Coon','Manx',
    'Norwegian Forest Cat','Persian','Ragdoll','Russian Blue','Scottish Fold',
    'Siamese','Siberian','Sphynx','Turkish Angora','Mixed','Other',
  ],
  Bird: [
    'African Grey Parrot','Amazon Parrot','Budgerigar','Canary','Cockatiel',
    'Cockatoo','Conure','Finch','Lovebird','Macaw','Other',
  ],
  Rabbit: [
    'Dutch','English Angora','Flemish Giant','Holland Lop','Lionhead',
    'Mini Rex','Netherland Dwarf','Other',
  ],
  Other: ['Mixed','Other'],
};

// ── Helpers ────────────────────────────────────────────────
function calcAge(birthdate) {
  const birth = new Date(birthdate), now = new Date();
  let y = now.getFullYear() - birth.getFullYear();
  let m = now.getMonth() - birth.getMonth();
  if (m < 0) { y--; m += 12; }
  return y > 0 ? `${y}y ${m}m` : `${m}mo`;
}
function fmtDate(d) {
  return new Date(d).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}

// ── Vaccine & disease data ─────────────────────────────────
const VACCINE_NAMES = {
  Dog:    ['Bordetella','Canine Coronavirus','Canine Influenza H3N2','Canine Influenza H3N8','DA2PP','DHPP','DHLPP','Giardia','Leptospirosis','Lyme (Borrelia burgdorferi)','Rabies (1-year)','Rabies (3-year)','Other'],
  Cat:    ['Bordetella','Chlamydophila felis','FeLV (Feline Leukemia)','FIP (Feline Infectious Peritonitis)','FIV','FVRCP','Rabies (1-year)','Rabies (3-year)','Other'],
  Bird:   ['Pacheco\'s Disease (Herpesvirus)','Polyomavirus','Proventricular Dilatation Disease','Psittacosis (Chlamydiosis)','Other'],
  Rabbit: ['Encephalitozoonosis','Myxomatosis','RHDV1','RHDV2 (Rabbit Hemorrhagic Disease)','Other'],
  Other:  ['Rabies','Other'],
};

const DISEASE_TAGS = {
  Dog:    ['Rabies','Distemper','Adenovirus / Hepatitis','Parvovirus','Parainfluenza','Bordetella','Leptospirosis','Lyme Disease','Canine Influenza','Coronavirus','Giardia'],
  Cat:    ['Rabies','Panleukopenia','Calicivirus','Rhinotracheitis','Feline Leukemia (FeLV)','FIV','Chlamydophila','Bordetella','FIP'],
  Bird:   ['Polyomavirus','Pacheco\'s Disease','Psittacosis','PDD'],
  Rabbit: ['RHDV1','RHDV2','Myxomatosis','Encephalitozoonosis'],
  Other:  ['Rabies','Other'],
};

// ── Sample data ────────────────────────────────────────────
const INIT_PETS = [
  { id: 1, name: 'Biscuit', species: 'Dog',  breed: 'Golden Retriever', birthdate: '2021-03-15', color: '#e8c97a', emoji: '🐕', photo: null },
  { id: 2, name: 'Mochi',   species: 'Cat',  breed: 'Scottish Fold',    birthdate: '2020-07-22', color: '#c4785a', emoji: '🐈', photo: null },
  { id: 3, name: 'Pepper',  species: 'Dog',  breed: 'Border Collie',    birthdate: '2022-11-05', color: '#a8c4a0', emoji: '🐕', photo: null },
];
const INIT_USER = { name: 'Alex Rivera', email: 'alex@example.com' };

const INIT_VACCINATIONS = {
  1: [
    { id: 101, name: 'Rabies (1-year)',  date: '2023-04-10', vet: 'City Vet Clinic', notes: '',         diseases: ['Rabies'] },
    { id: 102, name: 'DHPP',             date: '2023-04-10', vet: 'City Vet Clinic', notes: 'Booster',  diseases: ['Distemper','Adenovirus / Hepatitis','Parvovirus','Parainfluenza'] },
    { id: 103, name: 'Bordetella',       date: '2023-09-01', vet: 'Happy Paws Vets', notes: '',         diseases: ['Bordetella'] },
  ],
  2: [
    { id: 201, name: 'Rabies (3-year)', date: '2023-06-15', vet: 'Feline Care', notes: '3-year dose', diseases: ['Rabies'] },
    { id: 202, name: 'FVRCP',           date: '2023-06-15', vet: 'Feline Care', notes: '',             diseases: ['Panleukopenia','Calicivirus','Rhinotracheitis'] },
  ],
  3: [],
};

// ── Shared primitives ──────────────────────────────────────
function Label({ children }) {
  return (
    <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.muted, fontFamily: FONT, marginBottom: 6 }}>
      {children}
    </div>
  );
}

function Field({ label, type = 'text', value, onChange, placeholder }) {
  return (
    <div>
      {label && <Label>{label}</Label>}
      <input
        type={type} value={value} onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        style={{
          width: '100%', boxSizing: 'border-box', padding: '13px 16px', borderRadius: 14,
          border: `1.5px solid ${C.border}`, background: 'rgba(255,255,255,0.9)',
          fontSize: 15, color: C.brown, fontFamily: FONT, outline: 'none',
        }}
      />
    </div>
  );
}

function SelectField({ label, value, onChange, options }) {
  return (
    <div>
      {label && <Label>{label}</Label>}
      <div style={{ position: 'relative' }}>
        <select
          value={value} onChange={e => onChange(e.target.value)}
          style={{
            width: '100%', boxSizing: 'border-box', padding: '13px 40px 13px 16px',
            borderRadius: 14, border: `1.5px solid ${C.border}`,
            background: 'rgba(255,255,255,0.9)', fontSize: 15, color: C.brown,
            fontFamily: FONT, outline: 'none', appearance: 'none', cursor: 'pointer',
          }}
        >
          <option value="">Select breed…</option>
          {options.map(o => <option key={o} value={o}>{o}</option>)}
        </select>
        <svg style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
             width="12" height="8" viewBox="0 0 12 8" fill="none">
          <path d="M1 1l5 5 5-5" stroke={C.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </div>
  );
}

function Btn({ children, onClick, variant = 'primary', disabled, small }) {
  const variants = {
    primary: { background: C.brown,  color: '#fff' },
    accent:  { background: C.terra,  color: '#fff' },
    ghost:   { background: 'transparent', color: C.brown, border: `1.5px solid ${C.border}` },
    danger:  { background: '#d04040', color: '#fff' },
  };
  return (
    <button onClick={disabled ? undefined : onClick} style={{
      width: '100%', padding: small ? '10px 16px' : '14px 20px',
      borderRadius: 14, border: 'none', fontSize: small ? 13 : 15,
      fontWeight: 700, fontFamily: FONT, cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.45 : 1, transition: 'opacity .15s, transform .1s',
      ...variants[variant],
    }}
    onMouseDown={e => { if (!disabled) e.currentTarget.style.transform = 'scale(0.97)'; }}
    onMouseUp={e => { e.currentTarget.style.transform = 'scale(1)'; }}
    onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; }}
    >{children}</button>
  );
}

// ── Logo ───────────────────────────────────────────────────
function Logo({ size = 'md' }) {
  const sz = size === 'lg' ? 80 : 46;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: size === 'lg' ? 4 : 1 }}>
      <img src="uploads/pawsync-dog.png" alt="Pawsync dog"
           style={{ width: sz, height: sz, objectFit: 'contain' }} />
      <span style={{ fontFamily: FONT, fontWeight: 800, fontSize: size === 'lg' ? 21 : 12, letterSpacing: '0.2em', color: C.brown, lineHeight: 1 }}>
        PAWSYNC
      </span>
    </div>
  );
}

function BackBtn({ onBack }) {
  return (
    <button onClick={onBack} style={{
      background: 'rgba(255,255,255,0.7)', border: `1.5px solid ${C.border}`,
      borderRadius: 12, width: 38, height: 38, display: 'flex', alignItems: 'center',
      justifyContent: 'center', cursor: 'pointer', flexShrink: 0,
    }}>
      <svg width="10" height="16" viewBox="0 0 10 16" fill="none">
        <path d="M8 2L2 8l6 6" stroke={C.brown} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    </button>
  );
}

function TabBar({ active, onChange }) {
  const tabs = [
    { id: 'dashboard', label: 'Pets',
      svg: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><ellipse cx="12" cy="7" rx="3.5" ry="4" stroke="currentColor" strokeWidth="2"/><ellipse cx="5" cy="9" rx="2" ry="2.5" stroke="currentColor" strokeWidth="1.8"/><ellipse cx="19" cy="9" rx="2" ry="2.5" stroke="currentColor" strokeWidth="1.8"/><path d="M4 20c0-3.5 3.6-6 8-6s8 2.5 8 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg> },
    { id: 'profile', label: 'Profile',
      svg: <svg width="22" height="22" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2"/><path d="M4 20c0-3.87 3.58-7 8-7s8 3.13 8 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg> },
  ];
  return (
    <div style={{ display: 'flex', background: C.card, borderTop: `1.5px solid ${C.border}`, paddingBottom: 28, paddingTop: 10 }}>
      {tabs.map(t => {
        const on = active === t.id;
        return (
          <button key={t.id} onClick={() => onChange(t.id)} style={{
            flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4,
            background: 'none', border: 'none', cursor: 'pointer',
            color: on ? C.terra : C.muted, fontFamily: FONT, fontSize: 11, fontWeight: on ? 700 : 500,
          }}>{t.svg}{t.label}</button>
        );
      })}
    </div>
  );
}

// ── Auth card wrapper ──────────────────────────────────────
function AuthShell({ children }) {
  return (
    <div style={{ height: '100%', background: C.cream, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: `linear-gradient(90deg, ${C.terra}, ${C.amber})`, zIndex: 2 }} />
      <div style={{ position: 'relative', zIndex: 1, flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 28px', gap: 28, overflowY: 'auto' }}>
        {children}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// SCREEN: Sign In
// ══════════════════════════════════════════════════════════
function SignInScreen({ onSignIn, onForgot, onSignUp }) {
  const [email, setEmail] = useState('');
  const [pass,  setPass]  = useState('');
  const [err,   setErr]   = useState('');

  const submit = () => {
    if (!email || !pass) { setErr('Please fill in all fields.'); return; }
    if (pass.length < 4) { setErr('Invalid credentials.'); return; }
    onSignIn();
  };

  return (
    <AuthShell>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10 }}>
        <Logo size="lg" />
        <p style={{ color: C.muted, fontSize: 13, fontFamily: FONT, margin: 0, letterSpacing: '0.02em' }}>
          Your pet's life, perfectly synced.
        </p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Field label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
        <Field label="Password" type="password" value={pass} onChange={setPass} placeholder="••••••••" />
        {err && <p style={{ margin: 0, fontSize: 12, color: '#d04040', fontFamily: FONT }}>{err}</p>}
        <div style={{ textAlign: 'right' }}>
          <button onClick={onForgot} style={{ background: 'none', border: 'none', color: C.terra, fontSize: 13, fontWeight: 600, cursor: 'pointer', fontFamily: FONT, whiteSpace: 'nowrap' }}>
            Forgot password?
          </button>
        </div>
        <Btn onClick={submit}>Sign In</Btn>
      </div>
      <p style={{ textAlign: 'center', fontSize: 13, color: C.muted, fontFamily: FONT, margin: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, flexWrap: 'nowrap' }}>
        <span style={{ whiteSpace: 'nowrap' }}>No account?</span>
        <button onClick={onSignUp} style={{ background: 'none', border: 'none', color: C.terra, fontWeight: 700, cursor: 'pointer', fontFamily: FONT, whiteSpace: 'nowrap' }}>
          Sign Up
        </button>
      </p>
    </AuthShell>
  );
}

// ══════════════════════════════════════════════════════════
// SCREEN: Sign Up
// ══════════════════════════════════════════════════════════
function SignUpScreen({ onSignUp, onSignIn }) {
  const [name,    setName]    = useState('');
  const [email,   setEmail]   = useState('');
  const [pass,    setPass]    = useState('');
  const [confirm, setConfirm] = useState('');
  const [err,     setErr]     = useState('');

  const submit = () => {
    if (!name || !email || !pass || !confirm) { setErr('Please fill in all fields.'); return; }
    if (pass.length < 6) { setErr('Password must be at least 6 characters.'); return; }
    if (pass !== confirm) { setErr('Passwords do not match.'); return; }
    onSignUp({ name, email });
  };

  return (
    <AuthShell>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6 }}>
        <Logo size="lg" />
        <p style={{ color: C.muted, fontSize: 13, fontFamily: FONT, margin: 0 }}>Create your account</p>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        <Field label="Full Name"        value={name}    onChange={setName}    placeholder="Alex Rivera" />
        <Field label="Email" type="email" value={email} onChange={setEmail}   placeholder="you@example.com" />
        <Field label="Password"    type="password" value={pass}    onChange={setPass}    placeholder="Min. 6 characters" />
        <Field label="Confirm Password" type="password" value={confirm} onChange={setConfirm} placeholder="••••••••" />
        {err && <p style={{ margin: 0, fontSize: 12, color: '#d04040', fontFamily: FONT }}>{err}</p>}
        <Btn onClick={submit}>Create Account</Btn>
      </div>
      <p style={{ textAlign: 'center', fontSize: 13, color: C.muted, fontFamily: FONT, margin: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4, flexWrap: 'nowrap' }}>
        <span style={{ whiteSpace: 'nowrap' }}>Already have an account?</span>
        <button onClick={onSignIn} style={{ background: 'none', border: 'none', color: C.terra, fontWeight: 700, cursor: 'pointer', fontFamily: FONT, whiteSpace: 'nowrap' }}>
          Sign In
        </button>
      </p>
    </AuthShell>
  );
}

// ══════════════════════════════════════════════════════════
// SCREEN: Forgot Password
// ══════════════════════════════════════════════════════════
function ForgotScreen({ onBack, onSend }) {
  const [email, setEmail] = useState('');
  return (
    <AuthShell>
      <BackBtn onBack={onBack} />
      <div>
        <h2 style={{ fontFamily: FONT, fontWeight: 800, fontSize: 26, color: C.brown, margin: '0 0 8px' }}>Forgot Password?</h2>
        <p style={{ color: C.muted, fontSize: 14, fontFamily: FONT, margin: 0, lineHeight: 1.55 }}>Enter your email and we'll send you a reset link.</p>
      </div>
      <Field label="Email" type="email" value={email} onChange={setEmail} placeholder="you@example.com" />
      <Btn onClick={() => email && onSend()} disabled={!email}>Send Reset Link</Btn>
    </AuthShell>
  );
}

// ══════════════════════════════════════════════════════════
// SCREEN: Reset Sent
// ══════════════════════════════════════════════════════════
function ResetSentScreen({ onBack }) {
  return (
    <div style={{ height: '100%', background: C.cream, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 32px', gap: 22, textAlign: 'center' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 4, background: `linear-gradient(90deg, ${C.terra}, ${C.amber})` }} />
      <div style={{ width: 80, height: 80, borderRadius: 24, background: C.amber, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 40 }}>📬</div>
      <h2 style={{ fontFamily: FONT, fontWeight: 800, fontSize: 24, color: C.brown, margin: 0 }}>Check your inbox!</h2>
      <p style={{ color: C.muted, fontSize: 14, fontFamily: FONT, lineHeight: 1.6, margin: 0 }}>
        We've sent a password reset link to your email address. Follow the instructions to create a new password.
      </p>
      <Btn onClick={onBack} variant="ghost">Back to Sign In</Btn>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// Pet Card
// ══════════════════════════════════════════════════════════
const PET_PALETTES = ['#e8c97a','#c4785a','#a8c4a0','#8ab4d0','#c4a0c4','#c0b898'];

function PetCard({ pet, onClick }) {
  return (
    <div onClick={onClick} style={{
      background: C.card, borderRadius: 22, border: `1.5px solid ${C.border}`,
      boxShadow: '0 3px 12px rgba(61,35,20,0.07)', cursor: 'pointer', overflow: 'hidden',
      transition: 'transform .15s, box-shadow .15s',
    }}
    onMouseDown={e => { e.currentTarget.style.transform = 'scale(0.96)'; }}
    onMouseUp={e => { e.currentTarget.style.transform = ''; }}
    onMouseLeave={e => { e.currentTarget.style.transform = ''; }}
    >
      <div style={{ height: 104, background: pet.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 46, position: 'relative', overflow: 'hidden' }}>
        {pet.photo
          ? <img src={pet.photo} alt={pet.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          : pet.emoji}
        <div style={{ position: 'absolute', bottom: 7, right: 9, background: 'rgba(255,255,255,0.88)', borderRadius: 8, padding: '2px 8px', fontSize: 10, fontWeight: 700, color: C.brown, fontFamily: FONT }}>
          {pet.species}
        </div>
      </div>
      <div style={{ padding: '12px 14px 14px' }}>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 15, color: C.brown }}>{pet.name}</div>
        <div style={{ fontSize: 11, color: C.muted, fontFamily: FONT, marginTop: 2, marginBottom: 10 }}>{pet.breed || '—'}</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 11, color: C.muted, fontFamily: FONT }}>Age</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: C.brown, fontFamily: FONT }}>{calcAge(pet.birthdate)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 11, color: C.muted, fontFamily: FONT }}>Birthday</span>
            <span style={{ fontSize: 11, fontWeight: 700, color: C.brown, fontFamily: FONT }}>{fmtDate(pet.birthdate)}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// SCREEN: Dashboard
// ══════════════════════════════════════════════════════════
function DashboardScreen({ pets, user, onPetClick, onAddPet }) {
  return (
    <div style={{ height: '100%', overflowY: 'auto', background: C.cream }}>
      <div style={{ padding: '18px 20px 14px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, background: C.cream, zIndex: 10, borderBottom: `1px solid ${C.border}` }}>
        <div>
          <p style={{ margin: 0, fontSize: 12, color: C.muted, fontFamily: FONT }}>Good morning,</p>
          <h1 style={{ margin: 0, fontSize: 22, fontWeight: 800, color: C.brown, fontFamily: FONT }}>{user.name.split(' ')[0]} 👋</h1>
        </div>
        <Logo />
      </div>
      <div style={{ padding: '18px 18px 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div>
            <h2 style={{ margin: 0, fontSize: 16, fontWeight: 800, color: C.brown, fontFamily: FONT }}>Your Pets</h2>
            <p style={{ margin: 0, fontSize: 12, color: C.muted, fontFamily: FONT }}>{pets.length} {pets.length === 1 ? 'companion' : 'companions'}</p>
          </div>
          <button onClick={onAddPet} style={{
            background: C.terra, color: '#fff', border: 'none', borderRadius: 12,
            padding: '9px 16px', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: FONT,
          }}>+ Add Pet</button>
        </div>
        {pets.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '50px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div style={{ fontSize: 52 }}>🐾</div>
            <p style={{ color: C.muted, fontFamily: FONT, fontSize: 14, margin: 0, lineHeight: 1.5 }}>No pets yet.<br/>Tap "Add Pet" to get started!</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            {pets.map(p => <PetCard key={p.id} pet={p} onClick={() => onPetClick(p)} />)}
          </div>
        )}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// SCREEN: Pet Form (Add / Edit)
// ══════════════════════════════════════════════════════════
const SPECIES = { Dog: '🐕', Cat: '🐈', Bird: '🐦', Rabbit: '🐇', Other: '🐾' };

function PetFormScreen({ pet, onSave, onDelete, onBack }) {
  const isEdit = !!pet;
  const [name,      setName]      = useState(pet?.name      || '');
  const [species,   setSpecies]   = useState(pet?.species   || 'Dog');
  const [breed,     setBreed]     = useState(pet?.breed     || '');
  const [birthdate, setBirthdate] = useState(pet?.birthdate || '');
  const [color,     setColor]     = useState(pet?.color     || C.amber);
  const [confirm,   setConfirm]   = useState(false);
  const [photoMode, setPhotoMode] = useState(pet?.photo ? 'real' : 'default');
  const [photoSrc,  setPhotoSrc]  = useState(pet?.photo || null);
  const fileRef = useRef();

  // Reset breed when species changes
  const handleSpeciesChange = (s) => { setSpecies(s); setBreed(''); };

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => setPhotoSrc(ev.target.result);
    reader.readAsDataURL(file);
  };

  const canSave = name.trim() && birthdate;

  const handleSave = () => {
    if (!canSave) return;
    onSave({
      id: pet?.id || Date.now(), name: name.trim(), species, breed, birthdate,
      color, emoji: SPECIES[species],
      photo: photoMode === 'real' ? photoSrc : null,
    });
  };

  return (
    <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', background: C.cream }}>
      <div style={{ padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: `1px solid ${C.border}`, background: C.cream, flexShrink: 0 }}>
        <BackBtn onBack={onBack} />
        <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: C.brown, fontFamily: FONT }}>
          {isEdit ? `Edit ${pet.name}` : 'Add New Pet'}
        </h2>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '22px 18px 36px', display: 'flex', flexDirection: 'column', gap: 20 }}>

        {/* ── Photo mode toggle ── */}
        <div>
          <Label>Pet Photo</Label>
          <div style={{ display: 'flex', gap: 10, marginBottom: 16 }}>
            {[['default', '🎨 Use Default'], ['real', '📷 Real Photo']].map(([mode, label]) => {
              const on = photoMode === mode;
              return (
                <button key={mode} onClick={() => setPhotoMode(mode)} style={{
                  flex: 1, padding: '11px 0', borderRadius: 12, cursor: 'pointer', fontFamily: FONT,
                  fontSize: 13, fontWeight: on ? 700 : 500,
                  border: `1.5px solid ${on ? C.terra : C.border}`,
                  background: on ? C.terra + '18' : 'rgba(255,255,255,0.7)',
                  color: on ? C.terra : C.muted, transition: 'all .15s',
                }}>{label}</button>
              );
            })}
          </div>

          {photoMode === 'default' ? (
            /* Default avatar + color picker */
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14 }}>
              <div style={{ width: 96, height: 96, borderRadius: 28, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 46, boxShadow: `0 8px 24px ${color}88` }}>
                {SPECIES[species]}
              </div>
              <div>
                <Label>Card Color</Label>
                <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
                  {PET_PALETTES.map(pc => (
                    <button key={pc} onClick={() => setColor(pc)} style={{
                      width: 30, height: 30, borderRadius: '50%', background: pc, border: 'none',
                      cursor: 'pointer', outline: color === pc ? `3px solid ${C.brown}` : '2px solid transparent',
                      outlineOffset: 2, transition: 'outline .1s',
                    }} />
                  ))}
                </div>
              </div>
            </div>
          ) : (
            /* Real photo upload */
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
              <input ref={fileRef} type="file" accept="image/*" capture="environment" onChange={handleFile} style={{ display: 'none' }} />
              <div
                onClick={() => fileRef.current.click()}
                style={{
                  width: '100%', height: 160, borderRadius: 20, cursor: 'pointer',
                  border: `2px dashed ${photoSrc ? 'transparent' : C.border}`,
                  background: photoSrc ? 'transparent' : 'rgba(255,255,255,0.6)',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  overflow: 'hidden', position: 'relative', transition: 'border .15s',
                }}
              >
                {photoSrc ? (
                  <>
                    <img src={photoSrc} alt="Pet" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 0, transition: 'opacity .2s' }}
                         onMouseEnter={e => e.currentTarget.style.opacity = 1}
                         onMouseLeave={e => e.currentTarget.style.opacity = 0}>
                      <span style={{ color: '#fff', fontSize: 13, fontWeight: 700, fontFamily: FONT }}>Change Photo</span>
                    </div>
                  </>
                ) : (
                  <>
                    <div style={{ width: 52, height: 52, borderRadius: '50%', background: C.amber + '55', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, marginBottom: 8 }}>📷</div>
                    <p style={{ margin: 0, fontSize: 14, fontWeight: 600, color: C.brown, fontFamily: FONT }}>Take or Upload a Photo</p>
                    <p style={{ margin: '4px 0 0', fontSize: 12, color: C.muted, fontFamily: FONT }}>Tap to open camera or gallery</p>
                  </>
                )}
              </div>
              {photoSrc && (
                <button onClick={() => setPhotoSrc(null)} style={{ background: 'none', border: 'none', color: C.muted, fontSize: 12, cursor: 'pointer', fontFamily: FONT, textDecoration: 'underline' }}>
                  Remove photo
                </button>
              )}
            </div>
          )}
        </div>

        <Field label="Pet Name" value={name} onChange={setName} placeholder="e.g. Biscuit" />

        {/* Species selector */}
        <div>
          <Label>Species</Label>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {Object.entries(SPECIES).map(([s, e]) => {
              const on = species === s;
              return (
                <button key={s} onClick={() => handleSpeciesChange(s)} style={{
                  padding: '8px 14px', borderRadius: 10, border: `1.5px solid ${on ? C.terra : C.border}`,
                  background: on ? C.terra + '18' : 'rgba(255,255,255,0.7)',
                  color: on ? C.terra : C.muted, fontSize: 13, fontWeight: on ? 700 : 500,
                  cursor: 'pointer', fontFamily: FONT,
                }}>{e} {s}</button>
              );
            })}
          </div>
        </div>

        <SelectField label="Breed" value={breed} onChange={setBreed} options={BREEDS[species] || BREEDS.Other} />
        <Field label="Birthday" type="date" value={birthdate} onChange={setBirthdate} />

        <Btn onClick={handleSave} disabled={!canSave}>{isEdit ? 'Save Changes' : 'Add Pet'}</Btn>
        {isEdit && <Btn variant="danger" onClick={() => setConfirm(true)}>Delete Pet</Btn>}
      </div>

      {confirm && (
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(30,15,5,0.45)', display: 'flex', alignItems: 'flex-end', zIndex: 80 }}
             onClick={() => setConfirm(false)}>
          <div onClick={e => e.stopPropagation()} style={{ background: C.card, borderRadius: '26px 26px 0 0', padding: '28px 24px 48px', width: '100%', boxSizing: 'border-box' }}>
            <div style={{ width: 40, height: 4, borderRadius: 2, background: C.border, margin: '0 auto 20px' }} />
            <h3 style={{ fontFamily: FONT, fontWeight: 800, fontSize: 20, color: C.brown, margin: '0 0 8px' }}>Delete {pet?.name}?</h3>
            <p style={{ color: C.muted, fontSize: 14, fontFamily: FONT, margin: '0 0 22px', lineHeight: 1.55 }}>This will permanently remove {pet?.name} and all their data. This cannot be undone.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Btn variant="danger" onClick={onDelete}>Yes, Delete {pet?.name}</Btn>
              <Btn variant="ghost" onClick={() => setConfirm(false)}>Cancel</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// SCREEN: Profile
// ══════════════════════════════════════════════════════════
function ProfileScreen({ user, onUpdate, onSignOut, onChangePassword }) {
  const [name,  setName]  = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    onUpdate({ name, email });
    setSaved(true);
    setTimeout(() => setSaved(false), 2200);
  };

  return (
    <div style={{ height: '100%', overflowY: 'auto', background: C.cream }}>
      <div style={{ background: C.brown, padding: '28px 20px 44px', position: 'relative', overflow: 'hidden' }}>
        <h2 style={{ margin: '0 0 20px', fontFamily: FONT, fontWeight: 800, fontSize: 22, color: '#fff' }}>My Profile</h2>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 64, height: 64, borderRadius: '50%', background: C.amber, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 800, color: C.brown, fontFamily: FONT, flexShrink: 0 }}>
            {user.name.charAt(0)}
          </div>
          <div>
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 18, color: '#fff' }}>{user.name}</div>
            <div style={{ fontFamily: FONT, fontSize: 13, color: 'rgba(255,255,255,0.65)', marginTop: 2 }}>{user.email}</div>
          </div>
        </div>
      </div>
      <div style={{ padding: '24px 18px 36px', display: 'flex', flexDirection: 'column', gap: 16, marginTop: -12 }}>
        <div style={{ background: C.card, borderRadius: 20, padding: '20px', border: `1.5px solid ${C.border}`, boxShadow: '0 4px 16px rgba(61,35,20,0.07)', display: 'flex', flexDirection: 'column', gap: 16 }}>
          <h3 style={{ margin: 0, fontFamily: FONT, fontWeight: 700, fontSize: 14, color: C.brown }}>Account Information</h3>
          <Field label="Full Name" value={name} onChange={setName} placeholder="Your name" />
          <Field label="Email" type="email" value={email} onChange={setEmail} placeholder="your@email.com" />
          {saved && <div style={{ background: '#e8f5ea', borderRadius: 10, padding: '10px 14px', fontSize: 13, color: '#3a7a44', fontWeight: 600, fontFamily: FONT }}>✓ Profile updated!</div>}
          <Btn onClick={handleSave}>Save Changes</Btn>
        </div>
        <div style={{ background: C.card, borderRadius: 20, padding: '20px', border: `1.5px solid ${C.border}`, boxShadow: '0 4px 16px rgba(61,35,20,0.07)', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <h3 style={{ margin: 0, fontFamily: FONT, fontWeight: 700, fontSize: 14, color: C.brown }}>Security</h3>
          <Btn variant="ghost" onClick={onChangePassword}>Change Password</Btn>
        </div>
        <Btn variant="danger" onClick={onSignOut}>Sign Out</Btn>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// SCREEN: Change Password
// ══════════════════════════════════════════════════════════
function ChangePasswordScreen({ onBack }) {
  const [cur,     setCur]     = useState('');
  const [next,    setNext]    = useState('');
  const [confirm, setConfirm] = useState('');
  const [err,     setErr]     = useState('');
  const [success, setSuccess] = useState(false);

  const submit = () => {
    if (!cur || !next || !confirm) { setErr('All fields are required.'); return; }
    if (next.length < 6) { setErr('Password must be at least 6 characters.'); return; }
    if (next !== confirm) { setErr('Passwords do not match.'); return; }
    setErr(''); setSuccess(true);
    setTimeout(() => onBack(), 1800);
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: C.cream }}>
      <div style={{ padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: `1px solid ${C.border}`, background: C.cream, flexShrink: 0 }}>
        <BackBtn onBack={onBack} />
        <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: C.brown, fontFamily: FONT }}>Change Password</h2>
      </div>
      <div style={{ flex: 1, padding: '24px 18px', display: 'flex', flexDirection: 'column', gap: 16 }}>
        <Field label="Current Password"     type="password" value={cur}     onChange={setCur}     placeholder="••••••••" />
        <Field label="New Password"         type="password" value={next}    onChange={setNext}    placeholder="Min. 6 characters" />
        <Field label="Confirm New Password" type="password" value={confirm} onChange={setConfirm} placeholder="••••••••" />
        {err     && <p style={{ margin: 0, fontSize: 13, color: '#d04040', fontFamily: FONT }}>{err}</p>}
        {success && <div style={{ background: '#e8f5ea', borderRadius: 10, padding: '12px 14px', fontSize: 13, color: '#3a7a44', fontWeight: 600, fontFamily: FONT }}>✓ Password updated! Returning…</div>}
        <Btn onClick={submit} disabled={success}>Update Password</Btn>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// SCREEN: Pet Detail (hub)
// ══════════════════════════════════════════════════════════
function PetDetailScreen({ pet, vaccinations, onEdit, onVaccinations, onBack }) {
  const vaxCount = vaccinations?.length || 0;

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: C.cream, overflowY: 'auto' }}>

      {/* ── Full-bleed hero ── */}
      <div style={{ position: 'relative', height: 260, flexShrink: 0, background: pet.color, overflow: 'hidden' }}>
        {/* back button */}
        <div style={{ position: 'absolute', top: 14, left: 16, zIndex: 10 }}>
          <BackBtn onBack={onBack} />
        </div>

        {/* edit shortcut */}
        <button onClick={onEdit} style={{
          position: 'absolute', top: 14, right: 16, zIndex: 10,
          background: 'rgba(255,255,255,0.85)', border: 'none', borderRadius: 12,
          padding: '8px 14px', fontSize: 13, fontWeight: 700, color: C.brown,
          cursor: 'pointer', fontFamily: FONT,
        }}>Edit</button>

        {/* pet image / emoji — centered, large */}
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {pet.photo
            ? <img src={pet.photo} alt={pet.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            : <span style={{ fontSize: 110, lineHeight: 1, filter: 'drop-shadow(0 8px 24px rgba(0,0,0,0.18))' }}>{pet.emoji}</span>
          }
        </div>

        {/* gradient overlay at bottom */}
        <div style={{
          position: 'absolute', bottom: 0, left: 0, right: 0, height: 120,
          background: `linear-gradient(to top, ${pet.color}ff 0%, ${pet.color}00 100%)`,
        }} />

        {/* name + species badge overlaid on gradient */}
        <div style={{ position: 'absolute', bottom: 18, left: 20, right: 20 }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between' }}>
            <div>
              <h1 style={{ margin: 0, fontFamily: FONT, fontWeight: 800, fontSize: 34, color: C.brown, lineHeight: 1.1, textShadow: '0 1px 8px rgba(255,255,255,0.3)' }}>
                {pet.name}
              </h1>
              <p style={{ margin: '4px 0 0', fontFamily: FONT, fontSize: 14, color: C.brown, opacity: 0.75 }}>
                {pet.breed || pet.species}
              </p>
            </div>
            <div style={{ background: 'rgba(255,255,255,0.85)', borderRadius: 12, padding: '6px 12px', fontSize: 12, fontWeight: 700, color: C.brown, fontFamily: FONT, flexShrink: 0 }}>
              {pet.species}
            </div>
          </div>
        </div>
      </div>

      {/* ── Stats strip ── */}
      <div style={{ background: C.card, borderBottom: `1px solid ${C.border}`, display: 'flex', flexShrink: 0 }}>
        {[
          { icon: '🎂', label: 'Birthday', value: fmtDate(pet.birthdate) },
          { icon: '⏳', label: 'Age',      value: calcAge(pet.birthdate)  },
          { icon: '💉', label: 'Vaccines', value: `${vaxCount} dose${vaxCount !== 1 ? 's' : ''}` },
        ].map((item, i, arr) => (
          <div key={item.label} style={{
            flex: 1, padding: '16px 8px', textAlign: 'center',
            borderRight: i < arr.length - 1 ? `1px solid ${C.border}` : 'none',
          }}>
            <div style={{ fontSize: 18, marginBottom: 4 }}>{item.icon}</div>
            <div style={{ fontSize: 13, fontWeight: 700, color: C.brown, fontFamily: FONT }}>{item.value}</div>
            <div style={{ fontSize: 10, color: C.muted, fontFamily: FONT, marginTop: 2, textTransform: 'uppercase', letterSpacing: '0.06em' }}>{item.label}</div>
          </div>
        ))}
      </div>

      {/* ── Action cards ── */}
      <div style={{ flex: 1, padding: '22px 18px 36px', display: 'flex', flexDirection: 'column', gap: 14 }}>
        <p style={{ margin: '0 0 4px', fontSize: 11, fontWeight: 700, letterSpacing: '0.08em', textTransform: 'uppercase', color: C.muted, fontFamily: FONT }}>Manage</p>

        {[
          {
            icon: '✏️', bg: C.amber + '44', title: 'Edit Information',
            sub: 'Update name, breed, birthday & photo', onClick: onEdit,
          },
          {
            icon: '💉', bg: '#e8f5ea', title: 'Vaccination Records',
            sub: vaxCount === 0 ? 'No records yet — tap to add' : `${vaxCount} dose${vaxCount > 1 ? 's' : ''} on file`,
            onClick: onVaccinations,
          },
        ].map(card => (
          <button key={card.title} onClick={card.onClick} style={{
            width: '100%', background: C.card, border: `1.5px solid ${C.border}`,
            borderRadius: 20, padding: '18px 20px', cursor: 'pointer', textAlign: 'left',
            display: 'flex', alignItems: 'center', gap: 16,
            boxShadow: '0 3px 14px rgba(61,35,20,0.07)', transition: 'transform .12s',
          }}
          onMouseDown={e => e.currentTarget.style.transform = 'scale(0.98)'}
          onMouseUp={e => e.currentTarget.style.transform = ''}
          onMouseLeave={e => e.currentTarget.style.transform = ''}
          >
            <div style={{ width: 52, height: 52, borderRadius: 16, background: card.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24, flexShrink: 0 }}>
              {card.icon}
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 15, color: C.brown }}>{card.title}</div>
              <div style={{ fontFamily: FONT, fontSize: 12, color: C.muted, marginTop: 3 }}>{card.sub}</div>
            </div>
            <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
              <path d="M1 1l6 6-6 6" stroke={C.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        ))}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// SCREEN: Vaccination Records
// ══════════════════════════════════════════════════════════
function VaccinationsScreen({ pet, vaccinations, onAdd, onEdit, onBack }) {
  const now = new Date();

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: C.cream }}>
      {/* header */}
      <div style={{ padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: `1px solid ${C.border}`, background: C.cream, flexShrink: 0 }}>
        <BackBtn onBack={onBack} />
        <div style={{ flex: 1 }}>
          <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: C.brown, fontFamily: FONT }}>Vaccinations</h2>
          <p style={{ margin: 0, fontSize: 12, color: C.muted, fontFamily: FONT }}>{pet.name}'s records</p>
        </div>
        <button onClick={onAdd} style={{
          background: C.terra, color: '#fff', border: 'none', borderRadius: 12,
          padding: '9px 16px', fontSize: 13, fontWeight: 700, cursor: 'pointer', fontFamily: FONT,
        }}>+ Add</button>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '16px 18px 32px' }}>
        {vaccinations.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div style={{ fontSize: 52 }}>💉</div>
            <p style={{ color: C.muted, fontFamily: FONT, fontSize: 14, margin: 0, lineHeight: 1.5 }}>No vaccination records yet.<br/>Tap "+ Add" to get started!</p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {vaccinations.map(v => (
              <button key={v.id} onClick={() => onEdit(v)} style={{
                width: '100%', background: C.card, border: `1.5px solid ${C.border}`,
                borderRadius: 18, padding: '16px 18px', cursor: 'pointer', textAlign: 'left',
                boxShadow: '0 2px 8px rgba(61,35,20,0.05)', transition: 'transform .12s',
                display: 'flex', flexDirection: 'column', gap: 10,
              }}
              onMouseDown={e => e.currentTarget.style.transform = 'scale(0.98)'}
              onMouseUp={e => e.currentTarget.style.transform = ''}
              onMouseLeave={e => e.currentTarget.style.transform = ''}
              >
                {/* name + chevron */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10 }}>
                  <div style={{ fontFamily: FONT, fontWeight: 700, fontSize: 14, color: C.brown, flex: 1, lineHeight: 1.35 }}>{v.name}</div>
                  <svg width="8" height="14" viewBox="0 0 8 14" fill="none"><path d="M1 1l6 6-6 6" stroke={C.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                </div>
                {/* date + vet */}
                <div style={{ display: 'flex', gap: 20 }}>
                  <div>
                    <div style={{ fontSize: 10, color: C.muted, fontFamily: FONT, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Administered</div>
                    <div style={{ fontSize: 13, fontWeight: 600, color: C.brown, fontFamily: FONT, marginTop: 2 }}>{fmtDate(v.date)}</div>
                  </div>
                  {v.vet && (
                    <div>
                      <div style={{ fontSize: 10, color: C.muted, fontFamily: FONT, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Clinic</div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: C.brown, fontFamily: FONT, marginTop: 2 }}>{v.vet}</div>
                    </div>
                  )}
                </div>
                {/* disease tags */}
                {v.diseases && v.diseases.length > 0 && (
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                    {v.diseases.map(d => (
                      <span key={d} style={{ background: C.terra + '18', color: C.terra, borderRadius: 8, padding: '3px 9px', fontSize: 11, fontWeight: 600, fontFamily: FONT }}>{d}</span>
                    ))}
                  </div>
                )}
                {v.notes && <div style={{ fontSize: 12, color: C.muted, fontFamily: FONT, fontStyle: 'italic' }}>"{v.notes}"</div>}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// SCREEN: Vaccine Form (Add / Edit)
// ══════════════════════════════════════════════════════════
function VaccineFormScreen({ vaccine, pet, onSave, onDelete, onBack }) {
  const isEdit = !!vaccine;
  const [name,     setName]     = useState(vaccine?.name     || '');
  const [date,     setDate]     = useState(vaccine?.date     || '');
  const [vet,      setVet]      = useState(vaccine?.vet      || '');
  const [notes,    setNotes]    = useState(vaccine?.notes    || '');
  const [diseases, setDiseases] = useState(vaccine?.diseases || []);
  const [confirm,  setConfirm]  = useState(false);
  const [showPicker, setShowPicker] = useState(false);
  const [search,   setSearch]   = useState('');

  const speciesVaccines = VACCINE_NAMES[pet?.species] || VACCINE_NAMES.Other;
  const speciesDiseases = DISEASE_TAGS[pet?.species]  || DISEASE_TAGS.Other;
  const filtered = speciesVaccines.filter(v => v.toLowerCase().includes(search.toLowerCase()));

  const toggleDisease = (d) => setDiseases(prev => prev.includes(d) ? prev.filter(x => x !== d) : [...prev, d]);
  const canSave = name.trim() && date;

  const handleSave = () => {
    if (!canSave) return;
    onSave({ id: vaccine?.id || Date.now(), name: name.trim(), date, vet, notes, diseases });
  };

  return (
    <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', background: C.cream }}>
      <div style={{ padding: '16px 18px', display: 'flex', alignItems: 'center', gap: 12, borderBottom: `1px solid ${C.border}`, background: C.cream, flexShrink: 0 }}>
        <BackBtn onBack={onBack} />
        <div style={{ flex: 1 }}>
          <h2 style={{ margin: 0, fontSize: 19, fontWeight: 800, color: C.brown, fontFamily: FONT }}>{isEdit ? 'Edit Vaccine' : 'Add Vaccine'}</h2>
          <p style={{ margin: 0, fontSize: 12, color: C.muted, fontFamily: FONT }}>{pet?.name}'s record</p>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '22px 18px 36px', display: 'flex', flexDirection: 'column', gap: 20 }}>

        {/* ── Vaccine name — tap to open searchable picker ── */}
        <div>
          <Label>Vaccine Name</Label>
          <button onClick={() => { setShowPicker(true); setSearch(''); }} style={{
            width: '100%', padding: '13px 16px', borderRadius: 14, textAlign: 'left',
            border: `1.5px solid ${name ? C.terra : C.border}`,
            background: 'rgba(255,255,255,0.9)', fontSize: 15, cursor: 'pointer',
            fontFamily: FONT, color: name ? C.brown : C.muted,
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          }}>
            <span>{name || 'Select vaccine…'}</span>
            <svg width="12" height="8" viewBox="0 0 12 8" fill="none">
              <path d="M1 1l5 5 5-5" stroke={C.muted} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>

        {/* ── Disease tags ── */}
        <div>
          <Label>Diseases Covered</Label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {speciesDiseases.map(d => {
              const on = diseases.includes(d);
              return (
                <button key={d} onClick={() => toggleDisease(d)} style={{
                  padding: '7px 13px', borderRadius: 20, border: `1.5px solid ${on ? C.terra : C.border}`,
                  background: on ? C.terra : 'rgba(255,255,255,0.8)',
                  color: on ? '#fff' : C.muted, fontSize: 12, fontWeight: on ? 700 : 500,
                  cursor: 'pointer', fontFamily: FONT, transition: 'all .15s',
                }}>{d}</button>
              );
            })}
          </div>
          {diseases.length === 0 && <p style={{ margin: '8px 0 0', fontSize: 12, color: C.muted, fontFamily: FONT }}>Select all diseases this vaccine covers</p>}
        </div>

        <Field label="Date Administered" type="date" value={date} onChange={setDate} />
        <Field label="Vet / Clinic" value={vet} onChange={setVet} placeholder="e.g. City Vet Clinic" />

        {/* Notes textarea */}
        <div>
          <Label>Notes</Label>
          <textarea value={notes} onChange={e => setNotes(e.target.value)} placeholder="Any additional notes…"
            style={{
              width: '100%', boxSizing: 'border-box', padding: '13px 16px', borderRadius: 14,
              border: `1.5px solid ${C.border}`, background: 'rgba(255,255,255,0.9)',
              fontSize: 15, color: C.brown, fontFamily: FONT, outline: 'none',
              resize: 'none', height: 90, lineHeight: 1.5,
            }}
          />
        </div>

        <Btn onClick={handleSave} disabled={!canSave}>{isEdit ? 'Save Changes' : 'Add Vaccine'}</Btn>
        {isEdit && <Btn variant="danger" onClick={() => setConfirm(true)}>Delete Record</Btn>}
      </div>

      {/* ── Searchable vaccine picker sheet ── */}
      {showPicker && (
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(30,15,5,0.45)', display: 'flex', alignItems: 'flex-end', zIndex: 90 }}
             onClick={() => setShowPicker(false)}>
          <div onClick={e => e.stopPropagation()} style={{ background: C.card, borderRadius: '26px 26px 0 0', width: '100%', boxSizing: 'border-box', maxHeight: '75%', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '16px 20px 12px' }}>
              <div style={{ width: 40, height: 4, borderRadius: 2, background: C.border, margin: '0 auto 16px' }} />
              <h3 style={{ margin: '0 0 12px', fontFamily: FONT, fontWeight: 800, fontSize: 17, color: C.brown }}>Select Vaccine</h3>
              {/* search input */}
              <div style={{ position: 'relative' }}>
                <svg style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
                     width="16" height="16" viewBox="0 0 16 16" fill="none">
                  <circle cx="7" cy="7" r="5" stroke={C.muted} strokeWidth="1.8"/>
                  <path d="M11 11l3 3" stroke={C.muted} strokeWidth="1.8" strokeLinecap="round"/>
                </svg>
                <input
                  autoFocus
                  value={search} onChange={e => setSearch(e.target.value)}
                  placeholder="Search vaccines…"
                  style={{
                    width: '100%', boxSizing: 'border-box', padding: '11px 14px 11px 36px',
                    borderRadius: 12, border: `1.5px solid ${C.border}`,
                    background: '#fff', fontSize: 14, color: C.brown,
                    fontFamily: FONT, outline: 'none',
                  }}
                />
              </div>
            </div>
            <div style={{ overflowY: 'auto', padding: '0 12px 32px' }}>
              {filtered.length === 0
                ? <p style={{ textAlign: 'center', color: C.muted, fontFamily: FONT, fontSize: 14, padding: '20px 0' }}>No vaccines match "{search}"</p>
                : filtered.map(v => (
                  <button key={v} onClick={() => { setName(v); setShowPicker(false); }} style={{
                    width: '100%', padding: '14px 16px', borderRadius: 12, cursor: 'pointer',
                    background: name === v ? C.terra + '18' : 'transparent',
                    border: 'none', textAlign: 'left', fontFamily: FONT, fontSize: 14,
                    fontWeight: name === v ? 700 : 500, color: name === v ? C.terra : C.brown,
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  }}>
                    {v}
                    {name === v && <svg width="16" height="12" viewBox="0 0 16 12" fill="none"><path d="M1 6l5 5L15 1" stroke={C.terra} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>}
                  </button>
                ))
              }
            </div>
          </div>
        </div>
      )}

      {/* ── Delete confirm sheet ── */}
      {confirm && (
        <div style={{ position: 'absolute', inset: 0, background: 'rgba(30,15,5,0.45)', display: 'flex', alignItems: 'flex-end', zIndex: 80 }}
             onClick={() => setConfirm(false)}>
          <div onClick={e => e.stopPropagation()} style={{ background: C.card, borderRadius: '26px 26px 0 0', padding: '28px 24px 48px', width: '100%', boxSizing: 'border-box' }}>
            <div style={{ width: 40, height: 4, borderRadius: 2, background: C.border, margin: '0 auto 20px' }} />
            <h3 style={{ fontFamily: FONT, fontWeight: 800, fontSize: 20, color: C.brown, margin: '0 0 8px' }}>Delete this record?</h3>
            <p style={{ color: C.muted, fontSize: 14, fontFamily: FONT, margin: '0 0 22px', lineHeight: 1.55 }}>This vaccine dose record will be permanently removed.</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <Btn variant="danger" onClick={onDelete}>Yes, Delete</Btn>
              <Btn variant="ghost" onClick={() => setConfirm(false)}>Cancel</Btn>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════
// ROOT APP
// ══════════════════════════════════════════════════════════
function PawsyncApp({ tweaks }) {
  const startMap = { signin: 'signin', dashboard: 'main', profile: 'main' };
  const startTab = tweaks?.startScreen === 'profile' ? 'profile' : 'dashboard';

  const [screen,      setScreen]      = useState(startMap[tweaks?.startScreen] || 'signin');
  const [tab,         setTab]         = useState(startTab);
  const [pets,        setPets]        = useState(INIT_PETS);
  const [user,        setUser]        = useState(INIT_USER);
  const [vaccinations, setVaccinations] = useState(INIT_VACCINATIONS);
  const [selectedPet, setSelectedPet] = useState(null);
  const [selectedVax, setSelectedVax] = useState(null);

  useEffect(() => {
    const saved = localStorage.getItem('pawsync_tab');
    if (saved) setTab(saved);
  }, []);
  const changeTab = (t) => { setTab(t); localStorage.setItem('pawsync_tab', t); };

  const petVax = (petId) => vaccinations[petId] || [];

  const saveVax = (petId, vax) => {
    setVaccinations(prev => {
      const list = prev[petId] || [];
      const exists = list.find(v => v.id === vax.id);
      return { ...prev, [petId]: exists ? list.map(v => v.id === vax.id ? vax : v) : [...list, vax] };
    });
  };

  const deleteVax = (petId, vaxId) => {
    setVaccinations(prev => ({ ...prev, [petId]: (prev[petId] || []).filter(v => v.id !== vaxId) }));
  };

  let content;
  switch (screen) {
    case 'signin':
      content = <SignInScreen onSignIn={() => setScreen('main')} onForgot={() => setScreen('forgot')} onSignUp={() => setScreen('signup')} />;
      break;
    case 'signup':
      content = <SignUpScreen onSignUp={u => { setUser(u); setScreen('main'); }} onSignIn={() => setScreen('signin')} />;
      break;
    case 'forgot':
      content = <ForgotScreen onBack={() => setScreen('signin')} onSend={() => setScreen('reset-sent')} />;
      break;
    case 'reset-sent':
      content = <ResetSentScreen onBack={() => setScreen('signin')} />;
      break;
    case 'main':
      content = tab === 'dashboard'
        ? <DashboardScreen pets={pets} user={user}
            onPetClick={p => { setSelectedPet(p); setScreen('pet-detail'); }}
            onAddPet={() => { setSelectedPet(null); setScreen('add-pet'); }} />
        : <ProfileScreen user={user}
            onUpdate={u => setUser(u)}
            onSignOut={() => { setScreen('signin'); changeTab('dashboard'); }}
            onChangePassword={() => setScreen('change-password')} />;
      break;
    case 'pet-detail':
      content = <PetDetailScreen
        pet={selectedPet}
        vaccinations={petVax(selectedPet?.id)}
        onEdit={() => setScreen('edit-pet')}
        onVaccinations={() => setScreen('vaccinations')}
        onBack={() => setScreen('main')} />;
      break;
    case 'add-pet':
      content = <PetFormScreen pet={null}
        onSave={p => { setPets(ps => [...ps, p]); setScreen('main'); }}
        onBack={() => setScreen('main')} />;
      break;
    case 'edit-pet':
      content = <PetFormScreen pet={selectedPet}
        onSave={p => { setPets(ps => ps.map(x => x.id === p.id ? p : x)); setSelectedPet(p); setScreen('pet-detail'); }}
        onDelete={() => { setPets(ps => ps.filter(x => x.id !== selectedPet.id)); setScreen('main'); }}
        onBack={() => setScreen('pet-detail')} />;
      break;
    case 'vaccinations':
      content = <VaccinationsScreen
        pet={selectedPet}
        vaccinations={petVax(selectedPet?.id)}
        onAdd={() => { setSelectedVax(null); setScreen('add-vaccine'); }}
        onEdit={v => { setSelectedVax(v); setScreen('edit-vaccine'); }}
        onBack={() => setScreen('pet-detail')} />;
      break;
    case 'add-vaccine':
      content = <VaccineFormScreen vaccine={null} pet={selectedPet}
        onSave={v => { saveVax(selectedPet.id, v); setScreen('vaccinations'); }}
        onBack={() => setScreen('vaccinations')} />;
      break;
    case 'edit-vaccine':
      content = <VaccineFormScreen vaccine={selectedVax} pet={selectedPet}
        onSave={v => { saveVax(selectedPet.id, v); setScreen('vaccinations'); }}
        onDelete={() => { deleteVax(selectedPet.id, selectedVax.id); setScreen('vaccinations'); }}
        onBack={() => setScreen('vaccinations')} />;
      break;
    case 'change-password':
      content = <ChangePasswordScreen onBack={() => setScreen('main')} />;
      break;
    default:
      content = null;
  }

  return (
    <IOSDevice width={390} height={844}>
      <div style={{ paddingTop: 58, height: '100%', display: 'flex', flexDirection: 'column', boxSizing: 'border-box' }}>
        <div style={{ flex: 1, overflow: 'hidden', position: 'relative' }}>
          {content}
        </div>
        {screen === 'main' && <TabBar active={tab} onChange={changeTab} />}
      </div>
    </IOSDevice>
  );
}

Object.assign(window, { PawsyncApp });
