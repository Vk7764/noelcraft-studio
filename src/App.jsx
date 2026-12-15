import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Sparkles,
  Gift,
  Send,
  Copy,
  Check,
  Download,
  Music,
  Volume2,
  VolumeX,
  RefreshCw,
  Heart,
  Star,
  Snowflake,
  Eye,
  Share2,
  Wand2,
  Palette,
  Mail,
  Play,
  Pause,
  Award,
  Smile,
  Users,
  Briefcase,
  ExternalLink
} from 'lucide-react';

// ============================================================================
// 1. HOLIDAY AESTHETIC THEMES CONFIGURATION
// ============================================================================
const HOLIDAY_THEMES = {
  midnight: {
    id: 'midnight',
    code: '01',
    name: 'Midnight Velvet & 24K Gold',
    shortName: 'Midnight & 24K Gold',
    bgHex: '#070B0E',
    panelBg: 'rgba(13, 20, 26, 0.84)',
    cardBg: 'linear-gradient(165deg, rgba(16, 26, 33, 0.96) 0%, rgba(9, 14, 18, 0.98) 100%)',
    borderHex: 'rgba(245, 158, 11, 0.32)',
    accentHex: '#F59E0B',
    accentSoft: '#FDE68A',
    accentTextClass: 'text-amber-400',
    accentSoftTextClass: 'text-amber-200',
    buttonGradient: 'linear-gradient(135deg, #D97706 0%, #F59E0B 50%, #FBBF24 100%)',
    buttonTextClass: 'text-slate-950',
    glowRgba: 'rgba(245, 158, 11, 0.22)',
    skyStops: ['#03070A', '#0A1922', '#14303B'],
    mountainFar: '#0C212B',
    mountainNear: '#08171F',
    treeBack: '#0D2B26',
    treeFront: '#09201C',
    snowTint: '#E2F1F8',
    snowShadow: '#93B7C9',
    plaqueStops: ['#784B08', '#D97706', '#FCD34D', '#B45309', '#5C3804'],
    plaquePlate: '#17120A',
    plaqueText: '#FDE68A',
    sealBg: 'radial-gradient(circle at 32% 28%, #DC2626 0%, #991B1B 58%, #580D0D 100%)',
    sealRing: '#FBBF24',
    sealFillHex: '#991B1B',
    swatchColors: ['#070B0E', '#F59E0B', '#FDE68A']
  },
  nordic: {
    id: 'nordic',
    code: '02',
    name: 'Nordic Cozy Cabin & Pine',
    shortName: 'Nordic Cabin & Pine',
    bgHex: '#140E0A',
    panelBg: 'rgba(28, 19, 14, 0.86)',
    cardBg: 'linear-gradient(165deg, rgba(35, 23, 16, 0.96) 0%, rgba(20, 14, 10, 0.98) 100%)',
    borderHex: 'rgba(234, 88, 12, 0.35)',
    accentHex: '#EA580C',
    accentSoft: '#FDBA74',
    accentTextClass: 'text-orange-400',
    accentSoftTextClass: 'text-orange-200',
    buttonGradient: 'linear-gradient(135deg, #C2410C 0%, #EA580C 50%, #FB923C 100%)',
    buttonTextClass: 'text-white',
    glowRgba: 'rgba(234, 88, 12, 0.24)',
    skyStops: ['#0F172A', '#291B14', '#4A2816'],
    mountainFar: '#2B1F1A',
    mountainNear: '#1F1612',
    treeBack: '#1B3022',
    treeFront: '#122418',
    snowTint: '#FFF7ED',
    snowShadow: '#D6BBA7',
    plaqueStops: ['#5C2812', '#B45309', '#FDBA74', '#9A3412', '#451A03'],
    plaquePlate: '#1C110A',
    plaqueText: '#FED7AA',
    sealBg: 'radial-gradient(circle at 32% 28%, #EA580C 0%, #9A3412 60%, #581C08 100%)',
    sealRing: '#FDBA74',
    sealFillHex: '#9A3412',
    swatchColors: ['#140E0A', '#EA580C', '#FDBA74']
  },
  crimson: {
    id: 'crimson',
    code: '03',
    name: 'Royal Crimson & Champagne',
    shortName: 'Crimson & Champagne',
    bgHex: '#16070B',
    panelBg: 'rgba(32, 11, 17, 0.86)',
    cardBg: 'linear-gradient(165deg, rgba(40, 13, 21, 0.96) 0%, rgba(22, 7, 11, 0.98) 100%)',
    borderHex: 'rgba(253, 230, 138, 0.32)',
    accentHex: '#FDE68A',
    accentSoft: '#FECDD3',
    accentTextClass: 'text-amber-200',
    accentSoftTextClass: 'text-rose-200',
    buttonGradient: 'linear-gradient(135deg, #BE123C 0%, #E11D48 55%, #FB7185 100%)',
    buttonTextClass: 'text-white',
    glowRgba: 'rgba(225, 29, 72, 0.25)',
    skyStops: ['#120408', '#2E0A15', '#4F1224'],
    mountainFar: '#360E1B',
    mountainNear: '#260912',
    treeBack: '#1A241E',
    treeFront: '#111A15',
    snowTint: '#FFF1F2',
    snowShadow: '#D8AEB8',
    plaqueStops: ['#7F1D1D', '#E11D48', '#FDE68A', '#BE123C', '#4C0519'],
    plaquePlate: '#1F0910',
    plaqueText: '#FDE68A',
    sealBg: 'radial-gradient(circle at 32% 28%, #E11D48 0%, #881337 60%, #4C0519 100%)',
    sealRing: '#FDE68A',
    sealFillHex: '#881337',
    swatchColors: ['#16070B', '#E11D48', '#FDE68A']
  },
  aurora: {
    id: 'aurora',
    code: '04',
    name: 'Aurora Borealis Ice Palace',
    shortName: 'Aurora Ice Palace',
    bgHex: '#060D14',
    panelBg: 'rgba(10, 22, 34, 0.86)',
    cardBg: 'linear-gradient(165deg, rgba(13, 29, 44, 0.96) 0%, rgba(6, 13, 20, 0.98) 100%)',
    borderHex: 'rgba(56, 189, 248, 0.34)',
    accentHex: '#38BDF8',
    accentSoft: '#A78BFA',
    accentTextClass: 'text-sky-400',
    accentSoftTextClass: 'text-violet-300',
    buttonGradient: 'linear-gradient(135deg, #0284C7 0%, #38BDF8 50%, #818CF8 100%)',
    buttonTextClass: 'text-slate-950',
    glowRgba: 'rgba(56, 189, 248, 0.24)',
    skyStops: ['#02060C', '#071B2E', '#0F304A'],
    mountainFar: '#0E2B42',
    mountainNear: '#091E30',
    treeBack: '#0D2B38',
    treeFront: '#081E29',
    snowTint: '#F0F9FF',
    snowShadow: '#93C5FD',
    plaqueStops: ['#1E3A5F', '#38BDF8', '#E0F2FE', '#6366F1', '#172554'],
    plaquePlate: '#091522',
    plaqueText: '#E0F2FE',
    sealBg: 'radial-gradient(circle at 32% 28%, #0284C7 0%, #1E3A8A 60%, #0F172A 100%)',
    sealRing: '#7DD3FC',
    sealFillHex: '#1E3A8A',
    swatchColors: ['#060D14', '#38BDF8', '#A78BFA']
  }
};

// ============================================================================
// 2. WAX SEAL EMBLEMS CONFIGURATION
// ============================================================================
const WAX_SEALS = [
  { id: 'star', label: 'North Star' },
  { id: 'snowflake', label: 'Snowflake' },
  { id: 'reindeer', label: 'Reindeer' },
  { id: 'tree', label: 'Christmas Tree' },
  { id: 'heart', label: 'Warm Heart' }
];

// ============================================================================
// 3. RELATIONSHIP PRESETS & 15 CURATED NON-CLICHÉ HOLIDAY WISHES
// ============================================================================
const RELATIONSHIP_PRESETS = [
  { id: 'friend', label: 'Best Friend', icon: Smile },
  { id: 'family', label: 'Family', icon: Users },
  { id: 'partner', label: 'Partner', icon: Heart },
  { id: 'colleague', label: 'Colleague', icon: Briefcase },
  { id: 'santa', label: 'Secret Santa', icon: Gift }
];

const CURATED_WISHES = {
  friend: [
    {
      headline: 'Wishing You Magic, Warmth & Wonder',
      msg: 'May your cocoa be warm, your nights be merry, and the year ahead bring you every adventure your heart is wishing for. So grateful for your friendship this season and always!'
    },
    {
      headline: 'Cheers to Cozy Nights & Bright Days',
      msg: 'No matter how busy life gets, knowing I have a friend like you makes every season brighter. Wishing you unhurried mornings, spontaneous laughter, and a dazzling New Year!'
    },
    {
      headline: 'A Little Winter Sparkle Just for You',
      msg: 'Here is to late-night talks, shared playlists, and memories we have not even made yet. Hope your holidays are wrapped in pure joy and zero stress!'
    }
  ],
  family: [
    {
      headline: 'Home Is Wherever We Are Together',
      msg: 'Every twinkling light reminds me how lucky I am to call you family. Wishing you peace, glowing health, and a table overflowing with warmth and laughter this Christmas.'
    },
    {
      headline: 'Gratitude, Love & Holiday Cheer',
      msg: 'Thank you for being my constant anchor through every season of life. May this Christmas wrap our family in comfort, cherished stories, and new blessings.'
    },
    {
      headline: 'Warmest Wishes Under the Winter Sky',
      msg: 'Sending you the biggest holiday hug across the miles. May your home echo with music, sweet treats, and the quiet magic of a peaceful December night.'
    }
  ],
  partner: [
    {
      headline: 'You Are My Favorite Holiday Magic',
      msg: 'Forget what is under the tree—having you by my side is the greatest gift I could ever ask for. Here is to snowy walks, warm embraces, and a lifetime of Decembers together.'
    },
    {
      headline: 'All I Want for Christmas Is Every Day With You',
      msg: 'You turn ordinary winter days into my favorite memories. Wishing my favorite person a Christmas as radiant, kind, and unforgettable as you are.'
    },
    {
      headline: 'Under the Mistletoe & Starlight',
      msg: 'Every year with you feels sweeter than the last. May our holiday season be filled with quiet wonder, shared dreams, and endless reasons to smile.'
    }
  ],
  colleague: [
    {
      headline: 'Warmest Season’s Greetings & Cheers',
      msg: 'Working alongside you has been a genuine highlight of this year. Wishing you a well-deserved, restful holiday break and an inspiring, successful year ahead!'
    },
    {
      headline: 'Wishing You a Joyful & Restful Holiday',
      msg: 'May your inbox stay quiet, your coffee stay hot, and your holidays be filled with quality time with the people who matter most. Merry Christmas!'
    },
    {
      headline: 'Celebrating a Wonderful Year Together',
      msg: 'Thank you for your kindness, teamwork, and positive energy all year long. Sending warm holiday wishes to you and your loved ones this festive season!'
    }
  ],
  santa: [
    {
      headline: 'A Special Delivery from Your Secret Santa!',
      msg: 'Ho, ho, ho! Word from the North Pole is that you earned a top spot on the Nice List this year. Wishing you an unexpected burst of holiday magic and cheer!'
    },
    {
      headline: 'Mystery Cheer & North Pole Magic',
      msg: 'Consider this your official festive surprise! May your December be packed with sweet treats, cozy socks, and joyful moments from your Secret Santa.'
    },
    {
      headline: 'Sparkles, Snowflakes & Secret Wishes',
      msg: 'Your Secret Santa is sending warm winter wishes your way! Hope this little keepsake brings a big smile to your face today and all season long.'
    }
  ]
};

// ============================================================================
// 4. WEB AUDIO API CELESTA / MUSIC BOX MELODIES (ZERO EXTERNAL AUDIO)
// ============================================================================
const NOTE_FREQS = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, B5: 987.77,
  REST: 0
};

const MUSIC_BOX_SONGS = {
  jingle: {
    id: 'jingle',
    title: 'Jingle Bells (Music Box)',
    tempoMs: 260,
    notes: [
      ['E5', 1], ['E5', 1], ['E5', 2],
      ['E5', 1], ['E5', 1], ['E5', 2],
      ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 3], ['REST', 1],
      ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
      ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
      ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2]
    ]
  },
  silent: {
    id: 'silent',
    title: 'Silent Night (Celesta)',
    tempoMs: 360,
    notes: [
      ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
      ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
      ['D5', 2], ['D5', 1], ['B4', 3],
      ['C5', 2], ['C5', 1], ['G4', 3],
      ['A4', 2], ['A4', 1], ['C5', 1.5], ['B4', 0.5], ['A4', 1],
      ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3]
    ]
  },
  wish: {
    id: 'wish',
    title: 'We Wish You a Merry Christmas (Chimes)',
    tempoMs: 280,
    notes: [
      ['D4', 1], ['G4', 1], ['G4', 0.5], ['A4', 0.5], ['G4', 0.5], ['F4', 0.5],
      ['E4', 1], ['E4', 1], ['E4', 1],
      ['A4', 1], ['A4', 0.5], ['B4', 0.5], ['A4', 0.5], ['G4', 0.5],
      ['F4', 1], ['D4', 1], ['D4', 1],
      ['B4', 1], ['B4', 0.5], ['C5', 0.5], ['B4', 0.5], ['A4', 0.5],
      ['G4', 1], ['E4', 1], ['D4', 0.5], ['D4', 0.5],
      ['E4', 1], ['A4', 1], ['F4', 1], ['G4', 3]
    ]
  }
};

// ============================================================================
// 5. HELPER: WAX SEAL EMBLEM SVG & CANVAS RENDERERS
// ============================================================================
function WaxSealEmblemSVG({ sealId, color = '#FDE68A', size = 28 }) {
  switch (sealId) {
    case 'snowflake':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round">
          <line x1="16" y1="3" x2="16" y2="29" />
          <line x1="4.7" y1="9.5" x2="27.3" y2="22.5" />
          <line x1="27.3" y1="9.5" x2="4.7" y2="22.5" />
          <polyline points="13,6 16,9 19,6" />
          <polyline points="13,26 16,23 19,26" />
          <polyline points="6.5,13 10.5,13 9,9.5" />
          <polyline points="25.5,19 21.5,19 23,22.5" />
          <polyline points="23,9.5 21.5,13 25.5,13" />
          <polyline points="9,22.5 10.5,19 6.5,19" />
          <circle cx="16" cy="16" r="2.2" fill={color} />
        </svg>
      );
    case 'reindeer':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          {/* Antlers */}
          <path d="M13 12 C11 8, 8 6, 6 4 M10 8 L8 10 M11 6 L12 4" />
          <path d="M19 12 C21 8, 24 6, 26 4 M22 8 L24 10 M21 6 L20 4" />
          {/* Noble Stag Head */}
          <path d="M12 13 L20 13 L21 19 L16 25 L11 19 Z" fill={color} fillOpacity="0.22" />
          <circle cx="16" cy="24.5" r="1.4" fill={color} />
          <circle cx="13.8" cy="16.5" r="0.9" fill={color} />
          <circle cx="18.2" cy="16.5" r="0.9" fill={color} />
        </svg>
      );
    case 'tree':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <polygon points="16,4 17.2,6.8 20.2,7 17.9,8.9 18.6,11.8 16,10.2 13.4,11.8 14.1,8.9 11.8,7 14.8,6.8" fill={color} />
          <polygon points="16,11 9,18 13,18 7.5,24 24.5,24 19,18 23,18" fill={color} fillOpacity="0.24" />
          <rect x="14.2" y="24" width="3.6" height="4" fill={color} />
        </svg>
      );
    case 'heart':
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M16 26.5 C16 26.5 6 20 6 12.5 C6 9.2 8.6 6.8 11.7 6.8 C13.7 6.8 15.2 7.8 16 9.3 C16.8 7.8 18.3 6.8 20.3 6.8 C23.4 6.8 26 9.2 26 12.5 C26 20 16 26.5 16 26.5 Z"
            fill={color}
            fillOpacity="0.28"
          />
          <path d="M11 11.5 C11.5 10.2 12.6 9.6 13.8 9.8" />
        </svg>
      );
    case 'star':
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke={color} strokeWidth="1.7" strokeLinejoin="round">
          <polygon
            points="16,3 18.4,12.2 27.5,9.5 20.5,16 27.5,22.5 18.4,19.8 16,29 13.6,19.8 4.5,22.5 11.5,16 4.5,9.5 13.6,12.2"
            fill={color}
            fillOpacity="0.28"
          />
          <circle cx="16" cy="16" r="2.3" fill={color} />
        </svg>
      );
  }
}

// ============================================================================
// 6. HIGH-DPI SNOWGLOBE SCENE RENDERER (SHARED BY LIVE CANVAS & HD PNG EXPORT)
// ============================================================================
function drawSnowglobeArtwork(ctx, width, height, options) {
  const {
    theme,
    recipientName,
    particles,
    time,
    tiltX = 0,
    tiltY = 0,
    shakeFlash = 0
  } = options;

  ctx.clearRect(0, 0, width, height);

  const cx = width * 0.5;
  const globeRadius = Math.min(width * 0.43, height * 0.39);
  const cy = globeRadius + height * 0.055;

  // Ambient halo behind the snowglobe
  const haloGrad = ctx.createRadialGradient(cx, cy, globeRadius * 0.25, cx, cy, globeRadius * 1.32);
  haloGrad.addColorStop(0, theme.glowRgba);
  haloGrad.addColorStop(0.65, 'rgba(0,0,0,0)');
  ctx.fillStyle = haloGrad;
  ctx.fillRect(0, 0, width, height);

  // Soft ground shadow beneath pedestal
  const pedTopY = cy + globeRadius * 0.78;
  const pedHeight = globeRadius * 0.42;
  const shadowGrad = ctx.createRadialGradient(cx, pedTopY + pedHeight * 0.98, 10, cx, pedTopY + pedHeight * 0.98, globeRadius * 1.05);
  shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
  shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(cx, pedTopY + pedHeight * 0.98, globeRadius * 0.98, pedHeight * 0.24, 0, 0, Math.PI * 2);
  ctx.fill();

  // --------------------------------------------------------------------------
  // CLIP TO GLASS SPHERE INTERIOR
  // --------------------------------------------------------------------------
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, globeRadius, 0, Math.PI * 2);
  ctx.clip();

  // 1. Sky Gradient
  const skyGrad = ctx.createLinearGradient(cx, cy - globeRadius, cx, cy + globeRadius);
  skyGrad.addColorStop(0, theme.skyStops[0]);
  skyGrad.addColorStop(0.52, theme.skyStops[1]);
  skyGrad.addColorStop(1, theme.skyStops[2]);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(cx - globeRadius, cy - globeRadius, globeRadius * 2, globeRadius * 2);

  // Parallax offsets
  const pxFar = tiltX * globeRadius * 0.035;
  const pyFar = tiltY * globeRadius * 0.025;
  const pxMid = tiltX * globeRadius * 0.065;
  const pyMid = tiltY * globeRadius * 0.04;
  const pxNear = tiltX * globeRadius * 0.095;

  // 2. Theme-Specific Sky Magic (Aurora Borealis, Fairy Lights, or Twinkling Stars)
  if (theme.id === 'aurora') {
    // Undulating Northern Lights Ribbons
    for (let ribbon = 0; ribbon < 3; ribbon++) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const baseY = cy - globeRadius * (0.48 - ribbon * 0.13) + pyFar;
      const auroraGrad = ctx.createLinearGradient(cx - globeRadius, baseY - 30, cx + globeRadius, baseY + 35);
      if (ribbon === 0) {
        auroraGrad.addColorStop(0, 'rgba(52, 211, 153, 0)');
        auroraGrad.addColorStop(0.35, 'rgba(52, 211, 153, 0.34)');
        auroraGrad.addColorStop(0.7, 'rgba(56, 189, 248, 0.38)');
        auroraGrad.addColorStop(1, 'rgba(167, 139, 250, 0)');
      } else if (ribbon === 1) {
        auroraGrad.addColorStop(0, 'rgba(167, 139, 250, 0)');
        auroraGrad.addColorStop(0.45, 'rgba(167, 139, 250, 0.30)');
        auroraGrad.addColorStop(0.8, 'rgba(56, 189, 248, 0.25)');
        auroraGrad.addColorStop(1, 'rgba(52, 211, 153, 0)');
      } else {
        auroraGrad.addColorStop(0, 'rgba(56, 189, 248, 0)');
        auroraGrad.addColorStop(0.5, 'rgba(125, 211, 252, 0.24)');
        auroraGrad.addColorStop(1, 'rgba(56, 189, 248, 0)');
      }

      ctx.fillStyle = auroraGrad;
      ctx.beginPath();
      ctx.moveTo(cx - globeRadius, baseY);
      for (let x = -globeRadius; x <= globeRadius; x += 12) {
        const wave =
          Math.sin(x * 0.025 + time * 1.4 + ribbon * 1.7) * (globeRadius * 0.07) +
          Math.cos(x * 0.012 - time * 0.9) * (globeRadius * 0.04);
        ctx.lineTo(cx + x + pxFar, baseY + wave);
      }
      ctx.lineTo(cx + globeRadius, baseY - globeRadius * 0.24);
      ctx.lineTo(cx - globeRadius, baseY - globeRadius * 0.24);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  // Twinkling Stars & Crescent Moon
  const moonX = cx - globeRadius * 0.44 + pxFar;
  const moonY = cy - globeRadius * 0.48 + pyFar;
  const moonR = globeRadius * 0.085;
  ctx.save();
  ctx.fillStyle = theme.accentSoft;
  ctx.shadowColor = theme.accentSoft;
  ctx.shadowBlur = 14;
  ctx.beginPath();
  ctx.arc(moonX, moonY, moonR, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalCompositeOperation = 'destination-out';
  ctx.beginPath();
  ctx.arc(moonX + moonR * 0.38, moonY - moonR * 0.22, moonR * 0.88, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Deterministic Starfield
  for (let s = 0; s < 36; s++) {
    const angle = (s * 137.5) * (Math.PI / 180);
    const dist = ((s * 29) % 78) * 0.01 * globeRadius * 0.88;
    const sx = cx + Math.cos(angle) * dist + pxFar;
    const sy = cy - globeRadius * 0.28 + Math.sin(angle) * dist * 0.65 + pyFar;
    const twinkle = 0.35 + 0.65 * Math.sin(time * 2.4 + s * 1.3);
    ctx.fillStyle = s % 3 === 0 ? theme.accentSoft : '#FFFFFF';
    ctx.globalAlpha = twinkle * 0.85;
    ctx.beginPath();
    ctx.arc(sx, sy, s % 4 === 0 ? 1.9 : 1.15, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Golden Fairy Light Garland Arc for Midnight & Crimson themes
  if (theme.id === 'midnight' || theme.id === 'crimson') {
    ctx.save();
    ctx.strokeStyle = 'rgba(253, 230, 138, 0.28)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx - globeRadius * 0.85 + pxMid, cy - globeRadius * 0.42 + pyMid);
    ctx.quadraticCurveTo(cx + pxMid, cy - globeRadius * 0.14 + pyMid, cx + globeRadius * 0.85 + pxMid, cy - globeRadius * 0.42 + pyMid);
    ctx.stroke();

    for (let b = 0; b <= 12; b++) {
      const t = b / 12;
      const bx = (1 - t) * (1 - t) * (cx - globeRadius * 0.85) + 2 * (1 - t) * t * cx + t * t * (cx + globeRadius * 0.85) + pxMid;
      const by = (1 - t) * (1 - t) * (cy - globeRadius * 0.42) + 2 * (1 - t) * t * (cy - globeRadius * 0.14) + t * t * (cy - globeRadius * 0.42) + pyMid;
      const pulse = 0.6 + 0.4 * Math.sin(time * 3.2 + b * 0.9);
      ctx.fillStyle = b % 2 === 0 ? '#FBBF24' : '#FDE68A';
      ctx.shadowColor = '#F59E0B';
      ctx.shadowBlur = 10 * pulse;
      ctx.beginPath();
      ctx.arc(bx, by + 3, 2.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // 3. Distant Snow-Capped Mountains
  ctx.fillStyle = theme.mountainFar;
  ctx.beginPath();
  ctx.moveTo(cx - globeRadius, cy + globeRadius * 0.42);
  ctx.lineTo(cx - globeRadius * 0.58 + pxFar, cy - globeRadius * 0.08 + pyFar);
  ctx.lineTo(cx - globeRadius * 0.18 + pxFar, cy + globeRadius * 0.18 + pyFar);
  ctx.lineTo(cx + globeRadius * 0.26 + pxFar, cy - globeRadius * 0.14 + pyFar);
  ctx.lineTo(cx + globeRadius * 0.72 + pxFar, cy + globeRadius * 0.16 + pyFar);
  ctx.lineTo(cx + globeRadius, cy + globeRadius * 0.42);
  ctx.closePath();
  ctx.fill();

  // Helper to draw a snow-dusted layered pine tree
  const drawPineTree = (tx, ty, scale, isFront) => {
    const h = globeRadius * 0.34 * scale;
    const w = globeRadius * 0.17 * scale;
    ctx.fillStyle = isFront ? theme.treeFront : theme.treeBack;

    // 3 foliage tiers
    for (let tier = 0; tier < 3; tier++) {
      const topY = ty - h + tier * (h * 0.26);
      const botY = topY + h * 0.46;
      const tierW = w * (0.58 + tier * 0.24);
      ctx.beginPath();
      ctx.moveTo(tx, topY);
      ctx.lineTo(tx - tierW, botY);
      ctx.lineTo(tx + tierW, botY);
      ctx.closePath();
      ctx.fill();

      // Snow cap on tree branches
      ctx.fillStyle = theme.snowTint;
      ctx.globalAlpha = isFront ? 0.85 : 0.55;
      ctx.beginPath();
      ctx.moveTo(tx, topY);
      ctx.lineTo(tx - tierW * 0.46, topY + (botY - topY) * 0.44);
      ctx.quadraticCurveTo(tx, topY + (botY - topY) * 0.34, tx + tierW * 0.46, topY + (botY - topY) * 0.44);
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = isFront ? theme.treeFront : theme.treeBack;
    }
  };

  // Back Row Pine Trees
  const groundY = cy + globeRadius * 0.38;
  drawPineTree(cx - globeRadius * 0.62 + pxMid, groundY + 4, 0.78, false);
  drawPineTree(cx - globeRadius * 0.36 + pxMid, groundY + 2, 0.92, false);
  drawPineTree(cx + globeRadius * 0.42 + pxMid, groundY + 3, 0.88, false);
  drawPineTree(cx + globeRadius * 0.66 + pxMid, groundY + 6, 0.72, false);

  // 4. Rolling Snowy Ground Hills
  const backSnowGrad = ctx.createLinearGradient(cx, groundY - 25, cx, cy + globeRadius);
  backSnowGrad.addColorStop(0, theme.snowShadow);
  backSnowGrad.addColorStop(1, theme.snowTint);
  ctx.fillStyle = backSnowGrad;
  ctx.beginPath();
  ctx.ellipse(cx + pxMid * 0.5, cy + globeRadius * 0.68, globeRadius * 1.05, globeRadius * 0.42, 0, Math.PI, Math.PI * 2);
  ctx.fill();

  // 5. Centerpiece Cozy Alpine Cabin + Glowing Christmas Tree
  const cabinX = cx - globeRadius * 0.16 + pxNear;
  const cabinY = groundY + globeRadius * 0.05;
  const cabinW = globeRadius * 0.31;
  const cabinH = globeRadius * 0.20;

  // Gentle Chimney Smoke Puffs
  for (let p = 0; p < 4; p++) {
    const smokeProgress = ((time * 0.35 + p * 0.25) % 1);
    const sx = cabinX + cabinW * 0.26 + Math.sin(time * 1.5 + p) * 6 + smokeProgress * 12;
    const sy = cabinY - cabinH * 1.38 - smokeProgress * (globeRadius * 0.24);
    const sr = (3 + smokeProgress * 7);
    ctx.fillStyle = `rgba(255, 255, 255, ${(1 - smokeProgress) * 0.26})`;
    ctx.beginPath();
    ctx.arc(sx, sy, sr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Stone Chimney
  ctx.fillStyle = '#3B2820';
  ctx.fillRect(cabinX + cabinW * 0.18, cabinY - cabinH * 1.35, cabinW * 0.14, cabinH * 0.55);

  // Cabin Timber Body
  ctx.fillStyle = '#3E2417';
  ctx.fillRect(cabinX - cabinW * 0.5, cabinY - cabinH, cabinW, cabinH);

  // Warm Glowing Windows & Door
  ctx.save();
  ctx.fillStyle = '#FBBF24';
  ctx.shadowColor = '#F59E0B';
  ctx.shadowBlur = 14;
  // Left window
  ctx.fillRect(cabinX - cabinW * 0.34, cabinY - cabinH * 0.68, cabinW * 0.22, cabinH * 0.32);
  // Right window
  ctx.fillRect(cabinX + cabinW * 0.12, cabinY - cabinH * 0.68, cabinW * 0.22, cabinH * 0.32);
  // Warm cottage door
  ctx.fillStyle = '#78350F';
  ctx.fillRect(cabinX - cabinW * 0.08, cabinY - cabinH * 0.56, cabinW * 0.16, cabinH * 0.56);
  ctx.restore();

  // Window crossbars
  ctx.strokeStyle = '#3E2417';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(cabinX - cabinW * 0.23, cabinY - cabinH * 0.68);
  ctx.lineTo(cabinX - cabinW * 0.23, cabinY - cabinH * 0.36);
  ctx.moveTo(cabinX - cabinW * 0.34, cabinY - cabinH * 0.52);
  ctx.lineTo(cabinX - cabinW * 0.12, cabinY - cabinH * 0.52);
  ctx.moveTo(cabinX + cabinW * 0.23, cabinY - cabinH * 0.68);
  ctx.lineTo(cabinX + cabinW * 0.23, cabinY - cabinH * 0.36);
  ctx.moveTo(cabinX + cabinW * 0.12, cabinY - cabinH * 0.52);
  ctx.lineTo(cabinX + cabinW * 0.34, cabinY - cabinH * 0.52);
  ctx.stroke();

  // Steep Snow-Blanketed Roof
  ctx.fillStyle = '#1E110A';
  ctx.beginPath();
  ctx.moveTo(cabinX, cabinY - cabinH * 1.55);
  ctx.lineTo(cabinX - cabinW * 0.62, cabinY - cabinH * 0.92);
  ctx.lineTo(cabinX + cabinW * 0.62, cabinY - cabinH * 0.92);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = theme.snowTint;
  ctx.lineWidth = Math.max(4, globeRadius * 0.032);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(cabinX - cabinW * 0.62, cabinY - cabinH * 0.92);
  ctx.lineTo(cabinX, cabinY - cabinH * 1.55);
  ctx.lineTo(cabinX + cabinW * 0.62, cabinY - cabinH * 0.92);
  ctx.stroke();

  // Festive Hero Christmas Tree Next to Cabin
  const heroTreeX = cx + globeRadius * 0.22 + pxNear;
  const heroTreeY = groundY + globeRadius * 0.06;
  drawPineTree(heroTreeX, heroTreeY, 1.15, true);

  // Pulsing Golden Topper Star on Hero Tree
  const starY = heroTreeY - globeRadius * 0.34 * 1.15 - 4;
  const starPulse = 0.75 + 0.25 * Math.sin(time * 4);
  ctx.save();
  ctx.fillStyle = '#FDE68A';
  ctx.shadowColor = '#F59E0B';
  ctx.shadowBlur = 16 * starPulse;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 7.5 * starPulse : 3.2 * starPulse;
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const sx = heroTreeX + Math.cos(a) * r;
    const sy = starY + Math.sin(a) * r;
    if (i === 0) ctx.moveTo(sx, sy);
    else ctx.lineTo(sx, sy);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Tiny Ornament Lights on Hero Tree
  const ornamentOffsets = [
    [-0.04, -0.26, '#F43F5E'],
    [0.05, -0.22, '#FBBF24'],
    [-0.07, -0.15, '#38BDF8'],
    [0.03, -0.14, '#FDE68A'],
    [0.09, -0.10, '#F43F5E'],
    [-0.09, -0.07, '#FBBF24'],
    [0.01, -0.06, '#38BDF8']
  ];
  ornamentOffsets.forEach(([ox, oy, oColor], idx) => {
    const blink = 0.65 + 0.35 * Math.sin(time * 3 + idx * 1.4);
    ctx.fillStyle = oColor;
    ctx.globalAlpha = blink;
    ctx.beginPath();
    ctx.arc(heroTreeX + globeRadius * ox, heroTreeY + globeRadius * oy, 2.3, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  // Foreground Framing Pine Trees
  drawPineTree(cx - globeRadius * 0.56 + pxNear, groundY + globeRadius * 0.14, 1.05, true);
  drawPineTree(cx + globeRadius * 0.58 + pxNear, groundY + globeRadius * 0.14, 1.0, true);

  // Foreground Snow Drift Base
  const foreSnowGrad = ctx.createLinearGradient(cx, groundY + globeRadius * 0.04, cx, cy + globeRadius);
  foreSnowGrad.addColorStop(0, theme.snowTint);
  foreSnowGrad.addColorStop(0.65, theme.snowTint);
  foreSnowGrad.addColorStop(1, theme.snowShadow);
  ctx.fillStyle = foreSnowGrad;
  ctx.beginPath();
  ctx.ellipse(cx, cy + globeRadius * 0.78, globeRadius * 1.06, globeRadius * 0.44, 0, Math.PI, Math.PI * 2);
  ctx.fill();

  // 6. Physics Snowflakes & Golden Stardust Particles
  if (particles && particles.length > 0) {
    particles.forEach((p) => {
      const px = cx + p.nx * globeRadius;
      const py = cy + p.ny * globeRadius;
      ctx.save();
      ctx.globalAlpha = p.opacity;
      if (p.kind === 'gold') {
        ctx.fillStyle = theme.accentSoft;
        ctx.shadowColor = theme.accentHex;
        ctx.shadowBlur = 7;
        ctx.beginPath();
        ctx.arc(px, py, p.radius * 1.15, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.kind === 'crystal' && p.radius > 2.2) {
        // 6-point crystalline snowflake
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 1.1;
        ctx.translate(px, py);
        ctx.rotate(p.spin);
        const r = p.radius * 1.45;
        for (let arm = 0; arm < 3; arm++) {
          ctx.rotate(Math.PI / 3);
          ctx.beginPath();
          ctx.moveTo(-r, 0);
          ctx.lineTo(r, 0);
          ctx.stroke();
        }
      } else {
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(px, py, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });
  }

  // Shake celebration shimmer overlay inside dome
  if (shakeFlash > 0.01) {
    const flashGrad = ctx.createRadialGradient(cx, cy, globeRadius * 0.1, cx, cy, globeRadius);
    flashGrad.addColorStop(0, `rgba(255, 255, 255, ${shakeFlash * 0.14})`);
    flashGrad.addColorStop(1, `rgba(253, 230, 138, ${shakeFlash * 0.22})`);
    ctx.fillStyle = flashGrad;
    ctx.fillRect(cx - globeRadius, cy - globeRadius, globeRadius * 2, globeRadius * 2);
  }

  // 7. Curved Glass Dome Depth, Inner Rim & Specular Highlight
  const innerRim = ctx.createRadialGradient(cx, cy, globeRadius * 0.78, cx, cy, globeRadius);
  innerRim.addColorStop(0, 'rgba(255, 255, 255, 0)');
  innerRim.addColorStop(0.84, 'rgba(255, 255, 255, 0.06)');
  innerRim.addColorStop(0.96, 'rgba(255, 255, 255, 0.24)');
  innerRim.addColorStop(1, 'rgba(255, 255, 255, 0.42)');
  ctx.fillStyle = innerRim;
  ctx.beginPath();
  ctx.arc(cx, cy, globeRadius, 0, Math.PI * 2);
  ctx.fill();

  // Primary Curved Glass Specular Reflection Arc (Top-Left)
  ctx.save();
  ctx.translate(cx + tiltX * 6, cy + tiltY * 6);
  ctx.rotate(-0.62);
  const specGrad = ctx.createLinearGradient(0, -globeRadius * 0.88, 0, -globeRadius * 0.54);
  specGrad.addColorStop(0, 'rgba(255, 255, 255, 0.34)');
  specGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = specGrad;
  ctx.beginPath();
  ctx.ellipse(0, -globeRadius * 0.72, globeRadius * 0.46, globeRadius * 0.14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.restore(); // End Globe Sphere Clip

  // Crisp Outer Glass Rim Stroke
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.28)';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(cx, cy, globeRadius, 0, Math.PI * 2);
  ctx.stroke();

  // --------------------------------------------------------------------------
  // 8. SCULPTED METALLIC PEDESTAL & ENGRAVED NAMEPLATE
  // --------------------------------------------------------------------------
  const topW = globeRadius * 1.24;
  const botW = globeRadius * 1.56;

  // Helper to create horizontal metallic gradient
  const makeMetalGrad = (w) => {
    const g = ctx.createLinearGradient(cx - w * 0.5, pedTopY, cx + w * 0.5, pedTopY);
    g.addColorStop(0, theme.plaqueStops[0]);
    g.addColorStop(0.24, theme.plaqueStops[1]);
    g.addColorStop(0.5, theme.plaqueStops[2]);
    g.addColorStop(0.76, theme.plaqueStops[3]);
    g.addColorStop(1, theme.plaqueStops[4]);
    return g;
  };

  // Upper collar ring hugging glass bottom
  ctx.fillStyle = makeMetalGrad(topW * 1.04);
  ctx.beginPath();
  ctx.roundRect(cx - topW * 0.52, pedTopY - pedHeight * 0.08, topW * 1.04, pedHeight * 0.22, 8);
  ctx.fill();

  // Main trapezoid pedestal body
  ctx.fillStyle = makeMetalGrad(botW);
  ctx.beginPath();
  ctx.moveTo(cx - topW * 0.5, pedTopY + pedHeight * 0.1);
  ctx.lineTo(cx + topW * 0.5, pedTopY + pedHeight * 0.1);
  ctx.lineTo(cx + botW * 0.5, pedTopY + pedHeight * 0.86);
  ctx.lineTo(cx - botW * 0.5, pedTopY + pedHeight * 0.86);
  ctx.closePath();
  ctx.fill();

  // Bottom plinth molding
  ctx.fillStyle = makeMetalGrad(botW * 1.06);
  ctx.beginPath();
  ctx.roundRect(cx - botW * 0.53, pedTopY + pedHeight * 0.82, botW * 1.06, pedHeight * 0.18, 6);
  ctx.fill();

  // Engraved Dark Inset Nameplate
  const plateW = botW * 0.78;
  const plateH = pedHeight * 0.52;
  const plateX = cx - plateW * 0.5;
  const plateY = pedTopY + pedHeight * 0.22;

  ctx.fillStyle = theme.plaquePlate;
  ctx.beginPath();
  ctx.roundRect(plateX, plateY, plateW, plateH, 6);
  ctx.fill();

  ctx.strokeStyle = theme.accentSoft;
  ctx.lineWidth = 1.2;
  ctx.globalAlpha = 0.65;
  ctx.beginPath();
  ctx.roundRect(plateX + 2.5, plateY + 2.5, plateW - 5, plateH - 5, 4);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Engraved Nameplate Text: "Merry Christmas, [Recipient Name]"
  const cleanRecipient = (recipientName || 'Dear Friend').trim();
  const plaqueLabel = `Merry Christmas, ${cleanRecipient}`;
  let fontSize = Math.max(12, Math.round(plateH * 0.42));
  ctx.font = `600 ${fontSize}px Georgia, "Times New Roman", serif`;
  while (ctx.measureText(plaqueLabel).width > plateW - 22 && fontSize > 10) {
    fontSize -= 1;
    ctx.font = `600 ${fontSize}px Georgia, "Times New Roman", serif`;
  }

  ctx.fillStyle = theme.plaqueText;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(plaqueLabel, cx, plateY + plateH * 0.52);
}

// ============================================================================
// 7. HIGH-RESOLUTION 1080x1350 POSTCARD PNG COMPOSITOR
// ============================================================================
function renderHighResPostcardPNG({
  theme,
  recipientName,
  senderName,
  headline,
  message,
  sealId,
  particles
}) {
  const W = 1080;
  const H = 1350;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');

  // 1. Background Fill
  ctx.fillStyle = theme.bgHex;
  ctx.fillRect(0, 0, W, H);

  // Subtle ambient glow
  const topGlow = ctx.createRadialGradient(W * 0.5, H * 0.3, 40, W * 0.5, H * 0.3, W * 0.72);
  topGlow.addColorStop(0, theme.glowRgba);
  topGlow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = topGlow;
  ctx.fillRect(0, 0, W, H);

  // 2. Luxury Double Foil Outer Frame
  ctx.strokeStyle = theme.accentHex;
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 36, W - 72, H - 72);

  ctx.strokeStyle = theme.accentSoft;
  ctx.globalAlpha = 0.45;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(50, 50, W - 100, H - 100);
  ctx.globalAlpha = 1;

  // 3. Top Header Branding
  ctx.fillStyle = theme.accentSoft;
  ctx.font = '600 20px system-ui, -apple-system, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('SEASON’S GREETINGS  •  NOËLCRAFT EDITION', W * 0.5, 98);

  // 4. Composite the Snowglobe Artwork onto Upper Half
  const globeCanvas = document.createElement('canvas');
  const gW = 760;
  const gH = 740;
  globeCanvas.width = gW;
  globeCanvas.height = gH;
  const gCtx = globeCanvas.getContext('2d');

  drawSnowglobeArtwork(gCtx, gW, gH, {
    theme,
    recipientName,
    particles,
    time: 1.8,
    tiltX: 0,
    tiltY: 0,
    shakeFlash: 0
  });

  ctx.drawImage(globeCanvas, (W - gW) * 0.5, 118);

  // 5. Editorial Greeting Card Plaque on Lower Half
  const cardX = 88;
  const cardY = 865;
  const cardW = W - 176;
  const cardH = 395;

  ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 24);
  ctx.fill();

  ctx.strokeStyle = theme.borderHex;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(cardX, cardY, cardW, cardH, 24);
  ctx.stroke();

  // Headline
  ctx.fillStyle = theme.accentSoft;
  ctx.font = '700 38px Georgia, "Times New Roman", serif';
  ctx.textAlign = 'center';
  const cleanHeadline = (headline || 'Wishing You Magic, Warmth & Wonder').trim();
  ctx.fillText(cleanHeadline, W * 0.5, cardY + 66, cardW - 80);

  // Divider line
  ctx.strokeStyle = theme.accentHex;
  ctx.globalAlpha = 0.45;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(W * 0.5 - 90, cardY + 92);
  ctx.lineTo(W * 0.5 + 90, cardY + 92);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Wrapped Personal Message
  ctx.fillStyle = '#F8FAFC';
  ctx.font = '400 25px Georgia, "Times New Roman", serif';
  const words = (message || '').trim().split(/\s+/);
  const lines = [];
  let currentLine = '';
  const maxTextW = cardW - 110;

  words.forEach((word) => {
    const testLine = currentLine ? `${currentLine} ${word}` : word;
    if (ctx.measureText(testLine).width > maxTextW) {
      lines.push(currentLine);
      currentLine = word;
    } else {
      currentLine = testLine;
    }
  });
  if (currentLine) lines.push(currentLine);

  const visibleLines = lines.slice(0, 5);
  visibleLines.forEach((line, idx) => {
    ctx.fillText(line, W * 0.5, cardY + 142 + idx * 36);
  });

  // Signature & Wax Seal Stamp at Bottom of Card
  const sigY = cardY + cardH - 54;
  ctx.textAlign = 'left';
  ctx.fillStyle = theme.accentSoft;
  ctx.font = 'italic 27px Georgia, "Times New Roman", serif';
  ctx.fillText(`With love, ${(senderName || 'Your Friend').trim()}`, cardX + 48, sigY);

  // Drawn Wax Seal Circle
  const sealCx = cardX + cardW - 76;
  const sealCy = sigY - 8;
  const sealR = 34;

  ctx.save();
  ctx.fillStyle = theme.sealFillHex;
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 12;
  ctx.beginPath();
  ctx.arc(sealCx, sealCy, sealR, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = theme.sealRing;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(sealCx, sealCy, sealR - 6, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = theme.sealRing;
  ctx.font = '700 13px system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const emblemGlyph =
    sealId === 'snowflake' ? '❄' :
    sealId === 'reindeer' ? '🦌' :
    sealId === 'tree' ? '🎄' :
    sealId === 'heart' ? '♥' : '✦';
  ctx.font = '26px Georgia, serif';
  ctx.fillText(emblemGlyph, sealCx, sealCy + 1);
  ctx.restore();

  return canvas.toDataURL('image/png');
}

// ============================================================================
// 8. PARTICLE GENERATOR FOR SNOWGLOBE & ENVELOPE BACKDROP
// ============================================================================
function createSnowParticles(count = 165) {
  const arr = [];
  for (let i = 0; i < count; i++) {
    // Random uniform point inside unit disk
    const angle = Math.random() * Math.PI * 2;
    const rad = Math.sqrt(Math.random()) * 0.92;
    const nx = Math.cos(angle) * rad;
    const ny = Math.sin(angle) * rad;
    const roll = Math.random();
    const kind = roll < 0.16 ? 'gold' : roll < 0.42 ? 'crystal' : 'snow';

    arr.push({
      nx,
      ny,
      vx: (Math.random() - 0.5) * 0.004,
      vy: 0.0022 + Math.random() * 0.0045,
      radius: kind === 'gold' ? 1.5 + Math.random() * 1.4 : 1.2 + Math.random() * 2.2,
      opacity: 0.45 + Math.random() * 0.55,
      phase: Math.random() * Math.PI * 2,
      spin: Math.random() * Math.PI * 2,
      spinSpeed: (Math.random() - 0.5) * 0.03,
      kind
    });
  }
  return arr;
}

// ============================================================================
// 9. MAIN APPLICATION COMPONENT: NOËLCRAFT STUDIO
// ============================================================================
const STORAGE_KEY = 'noelcraft_studio_draft_v1';

const DEFAULT_CARD_STATE = {
  to: 'Sarah',
  from: 'Alex',
  headline: 'Wishing You Magic, Warmth & Wonder',
  msg: 'May your cocoa be warm, your nights be merry, and the year ahead bring you every adventure your heart is wishing for. So grateful for your friendship this season and always!',
  theme: 'midnight',
  seal: 'star',
  song: 'jingle',
  rel: 'friend'
};

export default function App() {
  // Parse URL parameters once on initial render
  const initialBoot = useRef(null);
  if (!initialBoot.current) {
    let hasSharedParams = false;
    let bootState = { ...DEFAULT_CARD_STATE };

    try {
      const params = new URLSearchParams(window.location.search);
      const qTo = params.get('to');
      const qFrom = params.get('from');
      const qTheme = params.get('theme');
      const qSeal = params.get('seal');
      const qSong = params.get('song');
      const qMsg = params.get('msg');
      const qHl = params.get('hl') || params.get('headline');
      const qRel = params.get('rel');

      if (qTo || qFrom || qMsg || qTheme || qSeal || qSong || qHl) {
        hasSharedParams = true;
        bootState = {
          to: qTo || 'Dear Friend',
          from: qFrom || 'Secret Admirer',
          headline: qHl || 'Wishing You Magic, Warmth & Wonder',
          msg: qMsg || DEFAULT_CARD_STATE.msg,
          theme: HOLIDAY_THEMES[qTheme] ? qTheme : 'midnight',
          seal: WAX_SEALS.some((s) => s.id === qSeal) ? qSeal : 'star',
          song: MUSIC_BOX_SONGS[qSong] ? qSong : 'jingle',
          rel: CURATED_WISHES[qRel] ? qRel : 'friend'
        };
      } else {
        const savedRaw = localStorage.getItem(STORAGE_KEY);
        if (savedRaw) {
          const parsed = JSON.parse(savedRaw);
          bootState = {
            ...DEFAULT_CARD_STATE,
            ...parsed,
            theme: HOLIDAY_THEMES[parsed.theme] ? parsed.theme : 'midnight',
            seal: WAX_SEALS.some((s) => s.id === parsed.seal) ? parsed.seal : 'star',
            song: MUSIC_BOX_SONGS[parsed.song] ? parsed.song : 'jingle',
            rel: CURATED_WISHES[parsed.rel] ? parsed.rel : 'friend'
          };
        }
      }
    } catch {
      // Fallback cleanly to default state
    }

    initialBoot.current = {
      hasSharedParams,
      card: bootState
    };
  }

  // View modes: 'envelope' (Sealed Unboxing) | 'unboxed' (Recipient Full Reveal) | 'studio' (Creator Studio)
  const [viewMode, setViewMode] = useState(
    initialBoot.current.hasSharedParams ? 'envelope' : 'studio'
  );
  const [isSharedSession, setIsSharedSession] = useState(
    initialBoot.current.hasSharedParams
  );
  const [isEnvelopeOpening, setIsEnvelopeOpening] = useState(false);

  // Card Data State
  const [card, setCard] = useState(initialBoot.current.card);
  const [wishIndexMap, setWishIndexMap] = useState({
    friend: 0,
    family: 0,
    partner: 0,
    colleague: 0,
    santa: 0
  });

  // UI & Audio States
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [copiedToast, setCopiedToast] = useState('');
  const [isExportingPng, setIsExportingPng] = useState(false);

  // Refs for High-DPI Physics Snowglobe Canvas
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const particlesRef = useRef(createSnowParticles(165));
  const tiltTargetRef = useRef({ x: 0, y: 0 });
  const tiltCurrentRef = useRef({ x: 0, y: 0 });
  const shakeFlashRef = useRef(0);
  const latestCardRef = useRef(card);
  latestCardRef.current = card;

  // Refs for Web Audio API Celesta Music Box
  const audioCtxRef = useRef(null);
  const melodyTimerRef = useRef(null);
  const noteStepRef = useRef(0);

  const activeTheme = HOLIDAY_THEMES[card.theme] || HOLIDAY_THEMES.midnight;
  const activeSeal = WAX_SEALS.find((s) => s.id === card.seal) || WAX_SEALS[0];
  const activeSong = MUSIC_BOX_SONGS[card.song] || MUSIC_BOX_SONGS.jingle;

  // Persist creator edits in localStorage when in Studio mode
  useEffect(() => {
    if (viewMode === 'studio' && !isSharedSession) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(card));
      } catch {
        // Ignore storage quota errors
      }
    }
  }, [card, viewMode, isSharedSession]);

  // Helper to show temporary celebratory toast
  const triggerToast = useCallback((message) => {
    setCopiedToast(message);
  }, []);

  useEffect(() => {
    if (!copiedToast) return;
    const t = setTimeout(() => setCopiedToast(''), 3400);
    return () => clearTimeout(t);
  }, [copiedToast]);

  // ==========================================================================
  // WEB AUDIO API CELESTA / MUSIC BOX SYNTHESIZER
  // ==========================================================================
  const ensureAudioContext = useCallback(() => {
    if (!audioCtxRef.current) {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (AudioContextClass) {
        audioCtxRef.current = new AudioContextClass();
      }
    }
    if (audioCtxRef.current && audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const playMusicBoxNote = useCallback((freq, durationSec = 0.7, volume = 0.14) => {
    if (!freq || freq <= 0) return;
    const ctx = ensureAudioContext();
    if (!ctx) return;

    const now = ctx.currentTime;

    // 1. Warm Fundamental Sine (Celesta body)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = 'sine';
    osc1.frequency.setValueAtTime(freq, now);

    gain1.gain.setValueAtTime(0.0001, now);
    gain1.gain.exponentialRampToValueAtTime(volume, now + 0.015);
    gain1.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 1.45);

    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start(now);
    osc1.stop(now + durationSec * 1.5);

    // 2. Soft Octave Triangle Harmonic (Music box tine shimmer)
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(freq * 2, now);

    gain2.gain.setValueAtTime(0.0001, now);
    gain2.gain.exponentialRampToValueAtTime(volume * 0.28, now + 0.008);
    gain2.gain.exponentialRampToValueAtTime(0.0001, now + durationSec * 0.55);

    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start(now);
    osc2.stop(now + durationSec * 0.6);

    // 3. Delicate Bell Sparkle Transient (3rd harmonic ping)
    const osc3 = ctx.createOscillator();
    const gain3 = ctx.createGain();
    osc3.type = 'sine';
    osc3.frequency.setValueAtTime(freq * 3, now);

    gain3.gain.setValueAtTime(0.0001, now);
    gain3.gain.exponentialRampToValueAtTime(volume * 0.12, now + 0.005);
    gain3.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

    osc3.connect(gain3);
    gain3.connect(ctx.destination);
    osc3.start(now);
    osc3.stop(now + 0.14);
  }, [ensureAudioContext]);

  // Magical Unboxing Arpeggio Chime when tapping the Wax Seal
  const playUnboxingChime = useCallback(() => {
    const chord = [523.25, 659.25, 783.99, 987.77, 1046.5];
    chord.forEach((freq, idx) => {
      setTimeout(() => {
        playMusicBoxNote(freq, 1.1, 0.13);
      }, idx * 75);
    });
  }, [playMusicBoxNote]);

  // Melody Sequencer Loop
  useEffect(() => {
    if (!isPlayingMusic) {
      if (melodyTimerRef.current) {
        clearTimeout(melodyTimerRef.current);
        melodyTimerRef.current = null;
      }
      return;
    }

    let cancelled = false;
    noteStepRef.current = 0;

    const scheduleNext = () => {
      if (cancelled) return;
      const songObj = MUSIC_BOX_SONGS[latestCardRef.current.song] || MUSIC_BOX_SONGS.jingle;
      const [noteName, beats] = songObj.notes[noteStepRef.current % songObj.notes.length];
      const freq = NOTE_FREQS[noteName] || 0;
      const stepDurationMs = beats * songObj.tempoMs;

      if (freq > 0) {
        playMusicBoxNote(freq, Math.max(0.55, (stepDurationMs / 1000) * 1.35), 0.13);
      }

      noteStepRef.current += 1;
      melodyTimerRef.current = setTimeout(scheduleNext, stepDurationMs);
    };

    scheduleNext();

    return () => {
      cancelled = true;
      if (melodyTimerRef.current) {
        clearTimeout(melodyTimerRef.current);
        melodyTimerRef.current = null;
      }
    };
  }, [isPlayingMusic, card.song, playMusicBoxNote]);

  // Clean up AudioContext on unmount
  useEffect(() => {
    return () => {
      if (melodyTimerRef.current) clearTimeout(melodyTimerRef.current);
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  // ==========================================================================
  // SNOWGLOBE SHAKE PHYSICS IMPULSE
  // ==========================================================================
  const shakeSnowglobe = useCallback((playGentleChime = false) => {
    shakeFlashRef.current = 1.0;
    const swirlDir = Math.random() > 0.5 ? 1 : -1;

    particlesRef.current.forEach((p) => {
      // Impart buoyant upward swirl velocity inside the dome
      const boost = 0.014 + Math.random() * 0.022;
      p.vy = -boost;
      p.vx = (Math.random() - 0.5) * 0.024 + swirlDir * (-p.ny * 0.012);
      p.spinSpeed = (Math.random() - 0.5) * 0.14;
    });

    if (playGentleChime) {
      playMusicBoxNote(1046.5, 0.65, 0.07);
    }
  }, [playMusicBoxNote]);

  // ==========================================================================
  // 60FPS HIGH-DPI SNOWGLOBE ANIMATION LOOP
  // ==========================================================================
  useEffect(() => {
    if (viewMode === 'envelope') return;

    let animId = null;
    let lastTs = performance.now();

    const renderLoop = (now) => {
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      const elapsed = now / 1000;

      const canvas = canvasRef.current;
      const container = containerRef.current;

      if (canvas && container) {
        const rect = container.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const targetW = Math.max(260, Math.floor(rect.width));
        const targetH = Math.max(260, Math.floor(rect.height));

        if (canvas.width !== Math.floor(targetW * dpr) || canvas.height !== Math.floor(targetH * dpr)) {
          canvas.width = Math.floor(targetW * dpr);
          canvas.height = Math.floor(targetH * dpr);
        }

        // Smooth mouse-tilt parallax interpolation
        tiltCurrentRef.current.x += (tiltTargetRef.current.x - tiltCurrentRef.current.x) * 0.08;
        tiltCurrentRef.current.y += (tiltTargetRef.current.y - tiltCurrentRef.current.y) * 0.08;

        // Decay shake flash
        if (shakeFlashRef.current > 0) {
          shakeFlashRef.current = Math.max(0, shakeFlashRef.current - dt * 1.4);
        }

        // Update snow particle physics inside circular dome
        particlesRef.current.forEach((p) => {
          // Gravity & fluid drag
          p.vy += 0.014 * dt; // Gentle downward gravity
          if (p.vy > 0.0055) p.vy = 0.0055; // Terminal settling velocity
          p.vx *= 0.985;
          p.spin += p.spinSpeed;

          const turbulence = Math.sin(elapsed * 1.4 + p.phase) * 0.0018;
          p.nx += p.vx + turbulence;
          p.ny += p.vy;

          // Keep particle gently settling on snowy floor or wrapping softly at top
          const floorCurve = 0.56 - Math.abs(p.nx) * 0.16;
          if (p.ny > floorCurve) {
            if (p.vy > 0) {
              p.ny = floorCurve;
              p.vy = 0;
              p.vx *= 0.7;
              // Gradually respawn settled flakes back at top of dome
              if (Math.random() < 0.018) {
                p.ny = -0.82 - Math.random() * 0.1;
                p.nx = (Math.random() - 0.5) * 1.1;
                p.vy = 0.002 + Math.random() * 0.003;
              }
            }
          }

          // Circular glass dome boundary containment
          const distSq = p.nx * p.nx + p.ny * p.ny;
          const maxR = 0.93;
          if (distSq > maxR * maxR) {
            const dist = Math.sqrt(distSq);
            const normX = p.nx / dist;
            const normY = p.ny / dist;
            p.nx = normX * maxR;
            p.ny = normY * maxR;
            // Slide along curved glass wall
            const dot = p.vx * normX + p.vy * normY;
            p.vx -= 1.4 * dot * normX;
            p.vy -= 1.4 * dot * normY;
          }
        });

        const ctx = canvas.getContext('2d');
        ctx.save();
        ctx.scale(dpr, dpr);

        const curCard = latestCardRef.current;
        const curTheme = HOLIDAY_THEMES[curCard.theme] || HOLIDAY_THEMES.midnight;

        drawSnowglobeArtwork(ctx, targetW, targetH, {
          theme: curTheme,
          recipientName: curCard.to,
          particles: particlesRef.current,
          time: elapsed,
          tiltX: tiltCurrentRef.current.x,
          tiltY: tiltCurrentRef.current.y,
          shakeFlash: shakeFlashRef.current
        });

        ctx.restore();
      }

      animId = requestAnimationFrame(renderLoop);
    };

    animId = requestAnimationFrame(renderLoop);
    return () => {
      if (animId) cancelAnimationFrame(animId);
    };
  }, [viewMode]);

  // Pointer parallax handlers for Snowglobe
  const handleGlobePointerMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    const normX = ((clientX - rect.left) / rect.width) * 2 - 1;
    const normY = ((clientY - rect.top) / rect.height) * 2 - 1;
    tiltTargetRef.current = {
      x: Math.max(-1, Math.min(1, normX)),
      y: Math.max(-1, Math.min(1, normY))
    };
  };

  const handleGlobePointerLeave = () => {
    tiltTargetRef.current = { x: 0, y: 0 };
  };

  // ==========================================================================
  // ENVELOPE UNBOXING HANDLER
  // ==========================================================================
  const handleOpenWaxSeal = () => {
    if (isEnvelopeOpening) return;
    setIsEnvelopeOpening(true);
    playUnboxingChime();

    setTimeout(() => {
      setViewMode('unboxed');
      setIsEnvelopeOpening(false);
      setIsPlayingMusic(true);
      shakeSnowglobe(false);
    }, 620);
  };

  // ==========================================================================
  // SMART AI WISH GENERATOR & RELATIONSHIP SELECTOR
  // ==========================================================================
  const handleSelectRelationship = (relId) => {
    const wishes = CURATED_WISHES[relId] || CURATED_WISHES.friend;
    const idx = wishIndexMap[relId] || 0;
    const chosen = wishes[idx % wishes.length];
    setCard((prev) => ({
      ...prev,
      rel: relId,
      headline: chosen.headline,
      msg: chosen.msg
    }));
  };

  const handleGenerateFreshWish = () => {
    const relId = card.rel || 'friend';
    const wishes = CURATED_WISHES[relId] || CURATED_WISHES.friend;
    const nextIdx = ((wishIndexMap[relId] || 0) + 1) % wishes.length;
    setWishIndexMap((prev) => ({ ...prev, [relId]: nextIdx }));
    const chosen = wishes[nextIdx];
    setCard((prev) => ({
      ...prev,
      headline: chosen.headline,
      msg: chosen.msg
    }));
    shakeSnowglobe(true);
  };

  // ==========================================================================
  // VIRAL MAGIC LINK & WHATSAPP SHARING
  // ==========================================================================
  const buildMagicShareUrl = useCallback(() => {
    const params = new URLSearchParams();
    params.set('to', (card.to || 'Friend').trim());
    params.set('from', (card.from || 'Alex').trim());
    params.set('theme', card.theme);
    params.set('seal', card.seal);
    params.set('song', card.song);
    params.set('rel', card.rel);
    params.set('hl', (card.headline || '').trim());
    params.set('msg', (card.msg || '').trim());
    return `${window.location.origin}${window.location.pathname}?${params.toString()}`;
  }, [card]);

  const handleCopyMagicLink = async () => {
    const url = buildMagicShareUrl();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(url);
      } else {
        throw new Error('Clipboard API unavailable');
      }
      triggerToast('Magic Link Copied! Ready to paste on WhatsApp / Instagram');
    } catch {
      // Reliable fallback copy
      const ta = document.createElement('textarea');
      ta.value = url;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      triggerToast('Magic Link Copied! Ready to paste on WhatsApp / Instagram');
    }
  };

  const handleShareWhatsApp = () => {
    const url = buildMagicShareUrl();
    const text = `🎄✨ Merry Christmas, ${card.to || 'Friend'}! I crafted an interactive Snowglobe & Music Box surprise for you — tap the wax seal to open it:\n${url}`;
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  // ==========================================================================
  // HIGH-RES 1080x1350 PNG POSTCARD DOWNLOAD
  // ==========================================================================
  const handleDownloadPostcard = () => {
    setIsExportingPng(true);
    setTimeout(() => {
      try {
        const dataUrl = renderHighResPostcardPNG({
          theme: activeTheme,
          recipientName: card.to,
          senderName: card.from,
          headline: card.headline,
          message: card.msg,
          sealId: card.seal,
          particles: particlesRef.current
        });
        const link = document.createElement('a');
        const safeName = (card.to || 'Friend').replace(/[^a-z0-9]/gi, '-').toLowerCase();
        link.download = `NoelCraft-Card-For-${safeName}.png`;
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        triggerToast('HD Postcard (1080×1350 .PNG) Downloaded!');
      } finally {
        setIsExportingPng(false);
      }
    }, 60);
  };

  // ==========================================================================
  // VIEW 1: SEALED LUXURY ENVELOPE UNBOXING SCREEN
  // ==========================================================================
  if (viewMode === 'envelope') {
    return (
      <div
        className="min-h-screen w-full relative overflow-hidden flex flex-col items-center justify-center px-4 py-8 select-none transition-colors duration-700"
        style={{ backgroundColor: activeTheme.bgHex }}
      >
        {/* Ambient Radial Glow */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(circle at 50% 45%, ${activeTheme.glowRgba} 0%, transparent 68%)`
          }}
        />

        {/* Subtle Floating Snowflakes in Envelope Backdrop */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          {Array.from({ length: 28 }).map((_, idx) => (
            <span
              key={idx}
              className="absolute rounded-full bg-white/40 animate-pulse"
              style={{
                width: `${(idx % 3) + 3}px`,
                height: `${(idx % 3) + 3}px`,
                left: `${(idx * 37) % 100}%`,
                top: `${(idx * 53) % 100}%`,
                animationDelay: `${(idx % 7) * 0.4}s`,
                animationDuration: `${2.5 + (idx % 4)}s`
              }}
            />
          ))}
        </div>

        {/* Top Mini Brand & Back-to-Studio Pill (if previewed from studio) */}
        <div className="relative z-10 mb-6 flex items-center gap-3">
          <div
            className="px-3.5 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase border backdrop-blur-md flex items-center gap-2"
            style={{
              borderColor: activeTheme.borderHex,
              backgroundColor: 'rgba(255,255,255,0.04)',
              color: activeTheme.accentSoft
            }}
          >
            <Sparkles className="w-3.5 h-3.5" style={{ color: activeTheme.accentHex }} />
            <span>NoëlCraft Special Delivery</span>
          </div>
          {!isSharedSession && (
            <button
              onClick={() => setViewMode('studio')}
              className="px-3 py-1.5 rounded-full text-xs text-slate-300 hover:text-white bg-white/10 hover:bg-white/15 border border-white/15 transition"
            >
              Back to Studio
            </button>
          )}
        </div>

        {/* Luxury Sealed Envelope Card */}
        <div
          className={`relative z-10 w-full max-w-lg rounded-3xl p-7 sm:p-10 border shadow-2xl transition-all duration-700 ${
            isEnvelopeOpening ? 'scale-105 opacity-0 -translate-y-4' : 'scale-100 opacity-100'
          }`}
          style={{
            background: activeTheme.cardBg,
            borderColor: activeTheme.borderHex,
            boxShadow: `0 30px 90px -15px rgba(0,0,0,0.85), 0 0 50px -10px ${activeTheme.glowRgba}`
          }}
        >
          {/* Inner Foil Border */}
          <div
            className="absolute inset-3 rounded-2xl pointer-events-none border"
            style={{ borderColor: activeTheme.borderHex, opacity: 0.55 }}
          />

          {/* Top Envelope Flap Geometry */}
          <svg
            className="absolute top-0 left-0 w-full h-36 pointer-events-none opacity-35"
            viewBox="0 0 500 140"
            preserveAspectRatio="none"
          >
            <path
              d="M 12 12 L 250 118 L 488 12"
              fill="none"
              stroke={activeTheme.accentHex}
              strokeWidth="1.8"
            />
          </svg>

          {/* North Pole Postage Stamp & Postmark */}
          <div className="relative flex items-start justify-between mb-8">
            <div className="text-left">
              <p className="text-[11px] uppercase tracking-[0.22em] text-slate-400">
                Handcrafted Holiday Keepsake
              </p>
              <p className="text-xs text-slate-300 mt-1">
                Sent with love by{' '}
                <span className="font-semibold" style={{ color: activeTheme.accentSoft }}>
                  {card.from || 'Your Friend'}
                </span>
              </p>
            </div>

            <div
              className="px-3 py-2 rounded-lg border border-dashed text-right"
              style={{
                borderColor: activeTheme.accentHex,
                backgroundColor: 'rgba(255,255,255,0.03)'
              }}
            >
              <div className="flex items-center justify-end gap-1 text-[10px] font-bold tracking-wider uppercase" style={{ color: activeTheme.accentHex }}>
                <Snowflake className="w-3 h-3" />
                <span>DEC 25</span>
              </div>
              <p className="text-[9px] tracking-widest uppercase text-slate-400 mt-0.5">
                NORTH POLE EXPRESS
              </p>
            </div>
          </div>

          {/* Recipient Calligraphic Address */}
          <div className="text-center my-6 sm:my-8">
            <p
              className="text-xs uppercase tracking-[0.26em] mb-2"
              style={{ color: activeTheme.accentHex }}
            >
              A Christmas Surprise
            </p>
            <h1
              className="text-3xl sm:text-4xl font-bold tracking-tight text-white"
              style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
            >
              For {card.to || 'Dear Friend'}
            </h1>
            <p className="text-sm text-slate-300/90 mt-2.5 max-w-xs mx-auto">
              Includes an interactive winter snowglobe &amp; wind-up celesta music box
            </p>
          </div>

          {/* Interactive 3D-Style Embossed Wax Seal Button */}
          <div className="flex flex-col items-center justify-center pt-2 pb-3">
            <button
              onClick={handleOpenWaxSeal}
              aria-label="Tap Wax Seal to Open Your Christmas Surprise"
              className="group relative flex flex-col items-center focus:outline-none cursor-pointer"
            >
              {/* Pulsing Halo Ring */}
              <span
                className="absolute -inset-3 rounded-full animate-ping opacity-30 pointer-events-none"
                style={{ backgroundColor: activeTheme.accentHex }}
              />

              {/* Embossed Wax Disc */}
              <div
                className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-full flex items-center justify-center shadow-2xl transform transition-transform duration-300 group-hover:scale-105 group-active:scale-95"
                style={{
                  background: activeTheme.sealBg,
                  boxShadow:
                    'inset 0 3px 8px rgba(255,255,255,0.35), inset 0 -6px 12px rgba(0,0,0,0.6), 0 14px 30px rgba(0,0,0,0.65)'
                }}
              >
                {/* Stamped Inner Rim */}
                <div
                  className="w-18 h-18 sm:w-20 sm:h-20 rounded-full border-2 flex items-center justify-center"
                  style={{
                    borderColor: activeTheme.sealRing,
                    boxShadow: 'inset 0 2px 5px rgba(0,0,0,0.45)'
                  }}
                >
                  <WaxSealEmblemSVG
                    sealId={card.seal}
                    color={activeTheme.sealRing}
                    size={38}
                  />
                </div>
              </div>

              {/* Action Prompt Pill */}
              <span
                className="mt-5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide shadow-lg flex items-center gap-2 transition-transform group-hover:translate-y-0.5"
                style={{
                  background: activeTheme.buttonGradient,
                  color: activeTheme.buttonTextClass === 'text-slate-950' ? '#090D16' : '#FFFFFF'
                }}
              >
                <Sparkles className="w-4 h-4" />
                <span>Tap Wax Seal to Open Your Christmas Surprise</span>
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================================
  // VIEW 2: RECIPIENT FULL INTERACTIVE SNOWGLOBE & CARD REVEAL ('unboxed')
  // ==========================================================================
  if (viewMode === 'unboxed') {
    return (
      <div
        className="min-h-screen w-full relative overflow-x-hidden flex flex-col justify-between transition-colors duration-700"
        style={{ backgroundColor: activeTheme.bgHex }}
      >
        {/* Ambient Background Glow */}
        <div
          className="pointer-events-none fixed inset-0"
          style={{
            background: `radial-gradient(circle at 50% 25%, ${activeTheme.glowRgba} 0%, transparent 65%)`
          }}
        />

        {/* Floating Toast */}
        {copiedToast && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-slate-900/95 text-amber-200 border border-amber-400/40 shadow-2xl text-xs sm:text-sm font-medium flex items-center gap-2 backdrop-blur-md">
            <Check className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{copiedToast}</span>
          </div>
        )}

        {/* Top Bar for Recipient Reveal */}
        <header className="relative z-20 w-full max-w-5xl mx-auto px-4 pt-4 pb-2 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center border"
              style={{
                borderColor: activeTheme.borderHex,
                backgroundColor: 'rgba(255,255,255,0.05)'
              }}
            >
              <Snowflake className="w-4 h-4" style={{ color: activeTheme.accentHex }} />
            </div>
            <div>
              <span className="text-sm font-semibold text-white tracking-tight">NoëlCraft Studio</span>
              <span className="hidden sm:inline text-xs text-slate-400 ml-2">• Interactive Keepsake</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Music Box Mute/Unmute Toggle */}
            <button
              onClick={() => setIsPlayingMusic((p) => !p)}
              className="px-3.5 py-2 rounded-full text-xs font-medium border backdrop-blur-md flex items-center gap-2 transition hover:bg-white/10 cursor-pointer"
              style={{
                borderColor: activeTheme.borderHex,
                backgroundColor: 'rgba(255,255,255,0.05)',
                color: activeTheme.accentSoft
              }}
            >
              {isPlayingMusic ? (
                <>
                  <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Music On</span>
                </>
              ) : (
                <>
                  <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                  <span>Unmute Music</span>
                </>
              )}
            </button>

            <button
              onClick={handleDownloadPostcard}
              disabled={isExportingPng}
              className="px-3.5 py-2 rounded-full text-xs font-medium text-slate-200 hover:text-white border border-white/15 bg-white/5 hover:bg-white/10 flex items-center gap-1.5 transition cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Save PNG</span>
            </button>
          </div>
        </header>

        {/* Centered Snowglobe + Editorial Greeting Card Showcase */}
        <main className="relative z-10 w-full max-w-4xl mx-auto px-4 py-4 flex-1 flex flex-col items-center justify-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Interactive Snowglobe */}
            <div className="lg:col-span-6 flex flex-col items-center">
              <div
                ref={containerRef}
                onClick={() => shakeSnowglobe(true)}
                onMouseMove={handleGlobePointerMove}
                onMouseLeave={handleGlobePointerLeave}
                onTouchMove={handleGlobePointerMove}
                onTouchEnd={handleGlobePointerLeave}
                title="Click or tap to shake the snowglobe!"
                className="relative w-full max-w-[380px] aspect-square cursor-pointer select-none"
              >
                <canvas ref={canvasRef} className="w-full h-full block" />
              </div>

              <button
                onClick={() => shakeSnowglobe(true)}
                className="mt-2 px-4 py-2 rounded-full text-xs font-medium border backdrop-blur-md flex items-center gap-2 transition hover:scale-105 active:scale-95 cursor-pointer"
                style={{
                  borderColor: activeTheme.borderHex,
                  backgroundColor: 'rgba(255,255,255,0.06)',
                  color: activeTheme.accentSoft
                }}
              >
                <Sparkles className="w-3.5 h-3.5" style={{ color: activeTheme.accentHex }} />
                <span>Shake Snowglobe</span>
              </button>
            </div>

            {/* Luxury Editorial Greeting Card */}
            <div className="lg:col-span-6">
              <div
                className="relative rounded-3xl p-6 sm:p-8 border shadow-2xl"
                style={{
                  background: activeTheme.cardBg,
                  borderColor: activeTheme.borderHex,
                  boxShadow: `0 25px 70px -15px rgba(0,0,0,0.8), 0 0 40px -12px ${activeTheme.glowRgba}`
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className="text-[11px] font-semibold uppercase tracking-[0.22em]"
                    style={{ color: activeTheme.accentHex }}
                  >
                    Season’s Greetings
                  </span>
                  <span className="text-xs text-slate-400">
                    For <strong className="text-white">{card.to || 'Friend'}</strong>
                  </span>
                </div>

                <h2
                  className="text-2xl sm:text-3xl font-bold leading-snug mb-4"
                  style={{
                    fontFamily: 'Georgia, "Times New Roman", serif',
                    color: activeTheme.accentSoft
                  }}
                >
                  {card.headline || 'Wishing You Magic, Warmth & Wonder'}
                </h2>

                <p
                  className="text-sm sm:text-base leading-relaxed text-slate-100/95 whitespace-pre-line mb-6"
                  style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                >
                  {card.msg}
                </p>

                <div
                  className="pt-5 border-t flex items-center justify-between gap-4"
                  style={{ borderColor: activeTheme.borderHex }}
                >
                  <div>
                    <p className="text-[11px] uppercase tracking-widest text-slate-400">Warmly,</p>
                    <p
                      className="text-lg sm:text-xl italic font-semibold mt-0.5"
                      style={{
                        fontFamily: 'Georgia, "Times New Roman", serif',
                        color: activeTheme.accentSoft
                      }}
                    >
                      With love, {card.from || 'Your Friend'}
                    </p>
                  </div>

                  {/* Wax Seal Stamp */}
                  <div className="flex flex-col items-center">
                    <div
                      className="w-14 h-14 rounded-full flex items-center justify-center shadow-lg"
                      style={{
                        background: activeTheme.sealBg,
                        boxShadow:
                          'inset 0 2px 5px rgba(255,255,255,0.3), inset 0 -4px 8px rgba(0,0,0,0.55), 0 8px 18px rgba(0,0,0,0.5)'
                      }}
                    >
                      <div
                        className="w-11 h-11 rounded-full border flex items-center justify-center"
                        style={{ borderColor: activeTheme.sealRing }}
                      >
                        <WaxSealEmblemSVG
                          sealId={card.seal}
                          color={activeTheme.sealRing}
                          size={24}
                        />
                      </div>
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1">{activeSeal.label}</span>
                  </div>
                </div>
              </div>

              {/* Viral Loop CTA Button */}
              <div className="mt-5 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => {
                    setIsSharedSession(false);
                    setViewMode('studio');
                  }}
                  className="w-full py-3.5 px-6 rounded-2xl font-semibold text-sm shadow-xl flex items-center justify-center gap-2.5 transition transform hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                  style={{
                    background: activeTheme.buttonGradient,
                    color: activeTheme.buttonTextClass === 'text-slate-950' ? '#090D16' : '#FFFFFF'
                  }}
                >
                  <Wand2 className="w-4 h-4" />
                  <span>Create &amp; Send Your Own Card to a Friend</span>
                </button>
              </div>
            </div>
          </div>
        </main>

        <footer className="relative z-10 text-center py-3 text-[11px] text-slate-500">
          Crafted with NoëlCraft Studio • Interactive Snowglobe &amp; Music Box Experience
        </footer>
      </div>
    );
  }

  // ==========================================================================
  // VIEW 3: NOËLCRAFT CARD CREATOR STUDIO ('studio' - TWO-COLUMN WORKSPACE)
  // ==========================================================================
  return (
    <div
      className="min-h-screen w-full text-slate-100 relative overflow-x-hidden transition-colors duration-700"
      style={{ backgroundColor: activeTheme.bgHex }}
    >
      {/* Subtle Ambient Radial Glow */}
      <div
        className="pointer-events-none fixed inset-0"
        style={{
          background: `radial-gradient(circle at 28% 22%, ${activeTheme.glowRgba} 0%, transparent 60%)`
        }}
      />

      {/* Celebratory Toast Notification */}
      {copiedToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-full bg-slate-900/95 text-amber-200 border border-amber-400/40 shadow-2xl text-xs sm:text-sm font-medium flex items-center gap-2.5 backdrop-blur-md">
          <Check className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{copiedToast}</span>
        </div>
      )}

      {/* ====================================================================
          COMPACT TOP STUDIO HEADER
         ==================================================================== */}
      <header
        className="sticky top-0 z-30 w-full border-b backdrop-blur-xl"
        style={{
          backgroundColor: 'rgba(7, 11, 14, 0.78)',
          borderColor: activeTheme.borderHex
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          {/* Brand Identity */}
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center border shrink-0"
              style={{
                borderColor: activeTheme.borderHex,
                backgroundColor: 'rgba(255,255,255,0.05)'
              }}
            >
              <Snowflake className="w-4 h-4" style={{ color: activeTheme.accentHex }} />
            </div>
            <div className="truncate">
              <div className="flex items-center gap-2">
                <span className="font-bold text-sm sm:text-base tracking-tight text-white">
                  NoëlCraft Studio
                </span>
                <span
                  className="hidden md:inline-block text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded-full border"
                  style={{
                    borderColor: activeTheme.borderHex,
                    color: activeTheme.accentSoft,
                    backgroundColor: 'rgba(255,255,255,0.04)'
                  }}
                >
                  Interactive Snowglobe &amp; Card Maker
                </span>
              </div>
            </div>
          </div>

          {/* Top Bar Quick Actions */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => setIsPlayingMusic((prev) => !prev)}
              className="px-3 py-1.5 rounded-full text-xs font-medium border flex items-center gap-1.5 transition hover:bg-white/10 cursor-pointer"
              style={{
                borderColor: activeTheme.borderHex,
                backgroundColor: isPlayingMusic ? 'rgba(16, 185, 129, 0.14)' : 'rgba(255,255,255,0.04)',
                color: isPlayingMusic ? '#6EE7B7' : activeTheme.accentSoft
              }}
            >
              <Music className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{isPlayingMusic ? 'Music Playing' : 'Music Box'}</span>
            </button>

            <button
              onClick={() => {
                setIsPlayingMusic(false);
                setViewMode('envelope');
              }}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold border flex items-center gap-1.5 transition hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              style={{
                borderColor: activeTheme.accentHex,
                backgroundColor: 'rgba(255,255,255,0.08)',
                color: activeTheme.accentSoft
              }}
            >
              <Eye className="w-3.5 h-3.5" style={{ color: activeTheme.accentHex }} />
              <span>Preview Friend’s Unboxing</span>
            </button>
          </div>
        </div>
      </header>

      {/* ====================================================================
          MAIN TWO-COLUMN WORKSPACE (LEFT: SNOWGLOBE + CARD | RIGHT: STUDIO)
         ==================================================================== */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-5 lg:py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* ================================================================
              LEFT / CENTER STAGE: 60FPS SNOWGLOBE + EDITORIAL CARD PLAQUE
             ================================================================ */}
          <section className="lg:col-span-7 flex flex-col gap-4">
            {/* Unified Luxury Showcase Stage */}
            <div
              className="rounded-3xl p-4 sm:p-6 border shadow-2xl relative overflow-hidden"
              style={{
                background: activeTheme.cardBg,
                borderColor: activeTheme.borderHex,
                boxShadow: `0 25px 70px -18px rgba(0,0,0,0.82), 0 0 45px -15px ${activeTheme.glowRgba}`
              }}
            >
              {/* Top Stage Bar */}
              <div className="flex items-center justify-between gap-2 mb-1">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <Sparkles className="w-3.5 h-3.5" style={{ color: activeTheme.accentHex }} />
                  <span>{activeTheme.name}</span>
                </div>

                <button
                  onClick={() => shakeSnowglobe(true)}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold border flex items-center gap-1.5 transition hover:scale-105 active:scale-95 cursor-pointer"
                  style={{
                    borderColor: activeTheme.borderHex,
                    backgroundColor: 'rgba(255,255,255,0.07)',
                    color: activeTheme.accentSoft
                  }}
                >
                  <RefreshCw className="w-3.5 h-3.5" style={{ color: activeTheme.accentHex }} />
                  <span>Shake Snowglobe</span>
                </button>
              </div>

              {/* High-DPI Interactive Snowglobe Canvas */}
              <div className="flex flex-col items-center">
                <div
                  ref={containerRef}
                  onClick={() => shakeSnowglobe(true)}
                  onMouseMove={handleGlobePointerMove}
                  onMouseLeave={handleGlobePointerLeave}
                  onTouchMove={handleGlobePointerMove}
                  onTouchEnd={handleGlobePointerLeave}
                  title="Click or drag cursor to tilt & shake the snowglobe!"
                  className="w-full max-w-[400px] aspect-square cursor-pointer select-none"
                >
                  <canvas ref={canvasRef} className="w-full h-full block" />
                </div>
                <p className="text-[11px] text-slate-400 -mt-1 mb-3">
                  Click the glass dome to swirl the snow • Move cursor for 3D parallax
                </p>
              </div>

              {/* Integrated Editorial Greeting Card Plaque */}
              <div
                className="rounded-2xl p-5 sm:p-6 border relative"
                style={{
                  backgroundColor: 'rgba(255, 255, 255, 0.025)',
                  borderColor: activeTheme.borderHex
                }}
              >
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span
                    className="text-[10px] font-semibold uppercase tracking-[0.22em]"
                    style={{ color: activeTheme.accentHex }}
                  >
                    Season’s Greetings • Keepsake Card
                  </span>
                  <span className="text-xs text-slate-400">
                    To: <strong className="text-slate-200">{card.to || 'Friend'}</strong>
                  </span>
                </div>

                <h2
                  className="text-xl sm:text-2xl font-bold leading-snug mb-2.5"
                  style={{
                    fontFamily: 'Georgia, "Times New Roman", serif',
                    color: activeTheme.accentSoft
                  }}
                >
                  {card.headline || 'Wishing You Magic, Warmth & Wonder'}
                </h2>

                <p
                  className="text-sm sm:text-[15px] leading-relaxed text-slate-200/95 whitespace-pre-line mb-4"
                  style={{ fontFamily: 'Georgia, "Times New Roman", serif' }}
                >
                  {card.msg}
                </p>

                <div
                  className="pt-3.5 border-t flex items-center justify-between gap-4"
                  style={{ borderColor: activeTheme.borderHex }}
                >
                  <div>
                    <p
                      className="text-base sm:text-lg italic font-semibold"
                      style={{
                        fontFamily: 'Georgia, "Times New Roman", serif',
                        color: activeTheme.accentSoft
                      }}
                    >
                      With love, {card.from || 'Alex'}
                    </p>
                  </div>

                  {/* Embossed Wax Seal Emblem */}
                  <div className="flex items-center gap-2.5">
                    <span className="text-[11px] text-slate-400 hidden sm:inline">
                      {activeSeal.label} Seal
                    </span>
                    <div
                      className="w-12 h-12 rounded-full flex items-center justify-center shadow-lg"
                      style={{
                        background: activeTheme.sealBg,
                        boxShadow:
                          'inset 0 2px 4px rgba(255,255,255,0.3), inset 0 -3px 7px rgba(0,0,0,0.55), 0 6px 14px rgba(0,0,0,0.45)'
                      }}
                    >
                      <div
                        className="w-9 h-9 rounded-full border flex items-center justify-center"
                        style={{ borderColor: activeTheme.sealRing }}
                      >
                        <WaxSealEmblemSVG
                          sealId={card.seal}
                          color={activeTheme.sealRing}
                          size={20}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ================================================================
              RIGHT PANEL: CARD CUSTOMIZER, AI WISH WRITER, MUSIC & EXPORT
             ================================================================ */}
          <aside className="lg:col-span-5 flex flex-col gap-4">
            {/* 1. Personalization & Smart Wish Generator Card */}
            <div
              className="rounded-3xl p-5 border backdrop-blur-xl"
              style={{
                backgroundColor: activeTheme.panelBg,
                borderColor: activeTheme.borderHex
              }}
            >
              <div className="flex items-center justify-between mb-3.5">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Mail className="w-4 h-4" style={{ color: activeTheme.accentHex }} />
                  <span>1. Personalize Your Greeting</span>
                </h3>
              </div>

              {/* Recipient & Sender Inputs */}
              <div className="grid grid-cols-2 gap-3 mb-3">
                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">
                    Friend / Recipient Name
                  </label>
                  <input
                    type="text"
                    maxLength={28}
                    value={card.to}
                    onChange={(e) => setCard((p) => ({ ...p, to: e.target.value }))}
                    placeholder="e.g. Sarah"
                    className="w-full px-3 py-2 rounded-xl bg-black/35 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-medium text-slate-400 mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    maxLength={28}
                    value={card.from}
                    onChange={(e) => setCard((p) => ({ ...p, from: e.target.value }))}
                    placeholder="e.g. Alex"
                    className="w-full px-3 py-2 rounded-xl bg-black/35 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60"
                  />
                </div>
              </div>

              {/* Card Headline Input */}
              <div className="mb-3">
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  Card Headline
                </label>
                <input
                  type="text"
                  maxLength={64}
                  value={card.headline}
                  onChange={(e) => setCard((p) => ({ ...p, headline: e.target.value }))}
                  placeholder="Wishing You Magic, Warmth & Wonder"
                  className="w-full px-3 py-2 rounded-xl bg-black/35 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60"
                />
              </div>

              {/* Relationship Presets + 1-Click Fresh Wish Generator */}
              <div className="mb-2.5">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="text-[11px] font-medium text-slate-400">
                    Relationship &amp; Smart Wish Writer
                  </span>
                  <button
                    type="button"
                    onClick={handleGenerateFreshWish}
                    className="px-2.5 py-1 rounded-lg text-[11px] font-semibold flex items-center gap-1.5 border transition hover:bg-white/10 cursor-pointer"
                    style={{
                      borderColor: activeTheme.borderHex,
                      color: activeTheme.accentSoft,
                      backgroundColor: 'rgba(255,255,255,0.05)'
                    }}
                  >
                    <Wand2 className="w-3 h-3" style={{ color: activeTheme.accentHex }} />
                    <span>Generate Fresh Wish</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {RELATIONSHIP_PRESETS.map((preset) => {
                    const IconComp = preset.icon;
                    const isSelected = card.rel === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleSelectRelationship(preset.id)}
                        className={`px-2.5 py-1.5 rounded-xl text-xs font-medium flex items-center gap-1.5 border transition cursor-pointer ${
                          isSelected
                            ? 'text-white shadow-sm'
                            : 'text-slate-400 hover:text-slate-200 border-white/10 bg-black/25'
                        }`}
                        style={
                          isSelected
                            ? {
                                borderColor: activeTheme.accentHex,
                                backgroundColor: 'rgba(255,255,255,0.1)'
                              }
                            : undefined
                        }
                      >
                        <IconComp className="w-3 h-3" style={isSelected ? { color: activeTheme.accentHex } : undefined} />
                        <span>{preset.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Personal Message Textarea */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-[11px] font-medium text-slate-400">Personal Message</label>
                  <span className="text-[10px] text-slate-500">{card.msg.length}/260</span>
                </div>
                <textarea
                  rows={3}
                  maxLength={260}
                  value={card.msg}
                  onChange={(e) => setCard((p) => ({ ...p, msg: e.target.value }))}
                  placeholder="Write a heartfelt Christmas wish..."
                  className="w-full px-3 py-2 rounded-xl bg-black/35 border border-white/15 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-amber-400/60 resize-none leading-relaxed"
                />
              </div>
            </div>

            {/* 2. Holiday Aesthetic Theme & Wax Seal Selector */}
            <div
              className="rounded-3xl p-5 border backdrop-blur-xl"
              style={{
                backgroundColor: activeTheme.panelBg,
                borderColor: activeTheme.borderHex
              }}
            >
              <h3 className="text-sm font-semibold text-white flex items-center gap-2 mb-3">
                <Palette className="w-4 h-4" style={{ color: activeTheme.accentHex }} />
                <span>2. Holiday Aesthetic &amp; Wax Seal</span>
              </h3>

              {/* 4 Holiday Themes Grid */}
              <div className="grid grid-cols-2 gap-2 mb-4">
                {Object.values(HOLIDAY_THEMES).map((t) => {
                  const selected = card.theme === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setCard((p) => ({ ...p, theme: t.id }));
                        shakeSnowglobe(false);
                      }}
                      className={`p-2.5 rounded-xl border text-left transition flex items-center gap-2.5 cursor-pointer ${
                        selected
                          ? 'bg-white/10 shadow-md'
                          : 'bg-black/25 border-white/10 hover:border-white/25'
                      }`}
                      style={selected ? { borderColor: t.accentHex } : undefined}
                    >
                      <div className="flex -space-x-1 shrink-0">
                        {t.swatchColors.map((hex, i) => (
                          <span
                            key={i}
                            className="w-3.5 h-3.5 rounded-full border border-black/50"
                            style={{ backgroundColor: hex }}
                          />
                        ))}
                      </div>
                      <div className="min-w-0">
                        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                          {t.code}
                        </p>
                        <p className="text-xs font-medium text-slate-100 truncate">
                          {t.shortName}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* 5 Wax Seal Emblems */}
              <div>
                <p className="text-[11px] font-medium text-slate-400 mb-2">
                  Embossed Wax Seal Emblem
                </p>
                <div className="grid grid-cols-5 gap-1.5">
                  {WAX_SEALS.map((seal) => {
                    const selected = card.seal === seal.id;
                    return (
                      <button
                        key={seal.id}
                        type="button"
                        onClick={() => setCard((p) => ({ ...p, seal: seal.id }))}
                        className={`py-2 px-1 rounded-xl border flex flex-col items-center justify-center gap-1 transition cursor-pointer ${
                          selected
                            ? 'bg-white/10 text-white'
                            : 'bg-black/25 border-white/10 text-slate-400 hover:text-slate-200'
                        }`}
                        style={selected ? { borderColor: activeTheme.accentHex } : undefined}
                      >
                        <WaxSealEmblemSVG
                          sealId={seal.id}
                          color={selected ? activeTheme.accentSoft : '#94A3B8'}
                          size={20}
                        />
                        <span className="text-[10px] font-medium truncate max-w-full">
                          {seal.label.split(' ')[0]}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* 3. Native Web Audio Celesta Music Box */}
            <div
              className="rounded-3xl p-5 border backdrop-blur-xl"
              style={{
                backgroundColor: activeTheme.panelBg,
                borderColor: activeTheme.borderHex
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <h3 className="text-sm font-semibold text-white flex items-center gap-2">
                  <Music className="w-4 h-4" style={{ color: activeTheme.accentHex }} />
                  <span>3. Celesta Music Box Melody</span>
                </h3>

                {/* Play / Pause Button with Sound Wave Bars */}
                <button
                  type="button"
                  onClick={() => setIsPlayingMusic((p) => !p)}
                  className="px-3.5 py-1.5 rounded-full text-xs font-semibold flex items-center gap-2 shadow-md transition hover:scale-105 active:scale-95 cursor-pointer"
                  style={{
                    background: activeTheme.buttonGradient,
                    color: activeTheme.buttonTextClass === 'text-slate-950' ? '#090D16' : '#FFFFFF'
                  }}
                >
                  {isPlayingMusic ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      <span>Pause Music Box</span>
                      <span className="flex items-end gap-0.5 h-3 ml-0.5">
                        <span className="w-0.5 h-3 bg-current animate-pulse" />
                        <span className="w-0.5 h-2 bg-current animate-bounce" />
                        <span className="w-0.5 h-3 bg-current animate-pulse" />
                      </span>
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5" />
                      <span>Play Music Box</span>
                    </>
                  )}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-1.5">
                {Object.values(MUSIC_BOX_SONGS).map((songItem) => {
                  const selected = card.song === songItem.id;
                  return (
                    <button
                      key={songItem.id}
                      type="button"
                      onClick={() => {
                        setCard((p) => ({ ...p, song: songItem.id }));
                        if (!isPlayingMusic) setIsPlayingMusic(true);
                      }}
                      className={`px-3 py-2 rounded-xl border text-xs font-medium flex items-center justify-between transition cursor-pointer ${
                        selected
                          ? 'bg-white/10 text-white'
                          : 'bg-black/25 border-white/10 text-slate-300 hover:bg-white/5'
                      }`}
                      style={selected ? { borderColor: activeTheme.accentHex } : undefined}
                    >
                      <span className="flex items-center gap-2">
                        <Volume2
                          className="w-3.5 h-3.5"
                          style={{ color: selected ? activeTheme.accentHex : '#64748B' }}
                        />
                        <span>{songItem.title}</span>
                      </span>
                      {selected && (
                        <span
                          className="text-[10px] uppercase tracking-wider font-semibold"
                          style={{ color: activeTheme.accentSoft }}
                        >
                          Selected
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. Viral Share & HD Postcard Export Actions */}
            <div
              className="rounded-3xl p-5 border backdrop-blur-xl flex flex-col gap-2.5"
              style={{
                backgroundColor: activeTheme.panelBg,
                borderColor: activeTheme.borderHex
              }}
            >
              {/* Primary Viral Action: Copy Magic Link */}
              <button
                type="button"
                onClick={handleCopyMagicLink}
                className="w-full py-3.5 px-5 rounded-2xl font-bold text-sm shadow-xl flex items-center justify-center gap-2.5 transition transform hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                style={{
                  background: activeTheme.buttonGradient,
                  color: activeTheme.buttonTextClass === 'text-slate-950' ? '#090D16' : '#FFFFFF'
                }}
              >
                <Copy className="w-4 h-4" />
                <span>Copy Magic Link for Friend</span>
              </button>

              {/* Secondary Row: Share on WhatsApp + Download HD PNG */}
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleShareWhatsApp}
                  className="py-2.5 px-3 rounded-xl text-xs font-semibold text-emerald-200 bg-emerald-950/60 hover:bg-emerald-900/60 border border-emerald-500/35 flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Share on WhatsApp</span>
                </button>

                <button
                  type="button"
                  onClick={handleDownloadPostcard}
                  disabled={isExportingPng}
                  className="py-2.5 px-3 rounded-xl text-xs font-semibold text-slate-100 bg-white/8 hover:bg-white/14 border border-white/15 flex items-center justify-center gap-1.5 transition cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" style={{ color: activeTheme.accentHex }} />
                  <span>{isExportingPng ? 'Rendering...' : 'Download HD Postcard (.PNG)'}</span>
                </button>
              </div>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}