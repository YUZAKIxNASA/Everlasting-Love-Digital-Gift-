import { assetUrl } from '../utils/assets';

/**
 * ============================================================================
 * CENTRALIZED PERSONALIZATION CONFIGURATION
 * ============================================================================
 * Edit this single file to personalize every name, message, gift reveal,
 * transparent PNG photo path, tulip dedication, playlist track, love letter,
 * and virtual hug note across the entire experience.
 *
 * SECRET PASSCODE LOCATION:
 * - Full-stack / Node server: configured in `src/config/secretCode.ts` (or via
 *   the `SECRET_PASSCODE` environment variable) and verified server-side at
 *   `POST /api/verify-code`.
 * - Static hosting (GitHub Pages): because GitHub Pages serves static files
 *   with no Node server, `SecretLockScreen` falls back to comparing the SHA-256
 *   hash below (`staticPasscodeSha256`). Keep in mind that client-side hash
 *   checks are for playful privacy, not high-security access control.
 */

export interface GiftBoxItem {
  id: 'box-1' | 'box-2' | 'box-3';
  boxNumber: number;
  label: string;
  ribbonStyle: 'strawberry' | 'vanilla-dots' | 'rose-gold';
  teaser: string;
  revealTitle: string;
  revealSubtitle: string;
  revealType: 'voucher' | 'keepsake-photo' | 'reasons-deck';
  message: string;
  voucherDetails?: {
    title: string;
    validFor: string;
    note: string;
  };
  keepsakePhoto?: {
    src: string;
    displayPath: string;
    caption: string;
    placeholderHint: string;
  };
  reasons?: string[];
}

export interface GalleryPhotoItem {
  id: string;
  slotNumber: string;
  src: string;
  displayPath: string;
  title: string;
  caption: string;
  dateLabel: string;
  tiltDeg: number;
  isPlaceholder: boolean;
}

export interface PlaylistTrack {
  id: string;
  title: string;
  artist: string;
  durationHint: string;
  moodNote: string;
  audioSrc: string;
  displayPath: string;
}

export const giftConfig = {
  // 1. Core Names & Branding
  siteTitle: 'A Little Birthday Surprise',
  recipientName: 'My Sweetheart',
  senderName: 'Forever Yours',
  occasionDate: 'Your Special Day',

  // 2. Cohesive Storybook Cartoon Illustrations (base-path aware for GitHub Pages)
  illustrations: {
    welcomeCatBear: assetUrl('src/assets/images/welcome_cat_bear_1796372099163.jpg'),
    lockLoveCharm: assetUrl('src/assets/images/lock_love_charm_1796372107531.jpg'),
    birthdayCake: assetUrl('src/assets/images/birthday_cake_cute_1796372100643.jpg'),
    coupleRomantic: assetUrl('src/assets/images/couple_romantic_1796372100583.jpg'),
    tulipsBouquet: assetUrl('src/assets/images/tulips_bouquet_1796372102368.jpg'),
    virtualHug: assetUrl('src/assets/images/virtual_hug_scene_1796372102871.jpg'),
  },

  // 3. Welcome Screen
  welcome: {
    kicker: 'Made with all my heart',
    heading: 'Hey there, birthday star — I made a little surprise just for you',
    message:
      'Before we open the ribbon, our little kitten and teddy bear have one very important question for you. Are you ready to step inside your birthday gift?',
    yesLabel: 'Yes, show me!',
    noLabel: 'No, maybe later',
    noPlayfulMessages: [
      'Wait a second! The little kitten already lit the birthday candles for you.',
      'Pretty please? There are three wrapped gifts waiting inside.',
      'Teddy bear refuses to put down this heart until you press Yes!',
      'Not even a tiny peek at the tulips and love letter?',
      'Okay, I nudged the No button aside so you can tap Yes more easily.',
    ],
  },

  // 4. Secret Code Lock Screen (never include the plaintext passcode here!)
  lock: {
    heading: 'Our Little Secret Lock',
    message:
      'Only someone with our special number can open this birthday keepsake. Tap the little heart keypad below to unlock your surprise.',
    clue: 'Hint: Think of the sweetest romantic day on the calendar (DDMM).',
    unlockButtonLabel: 'Unlock Surprise',
    // Static-hosting (GitHub Pages) SHA-256 fallback digest + digit count
    staticPasscodeLength: 4,
    staticPasscodeSha256: '5626696e19ac4b81318bf2bdc4af05efb210da38a29f0cc395eeda1c37d11ede',
    errorMessages: [
      'Oops, that is not our secret code yet — try again, sweetheart!',
      'Close, little kitten says the heart padlock is still shy. One more try!',
      'Not quite that number — check the sweet hint above and tap again.',
    ],
  },

  // 5. Birthday Celebration Section
  birthday: {
    kicker: 'Chapter 1 · Birthday Celebration',
    heading: 'Happy Birthday,',
    subtitle: 'Wishing you the softest, warmest, happiest year ahead.',
    message:
      'Today is all about celebrating your kindness, your laugh, and the gentle magic you bring into every ordinary day. Make a quiet wish, blow out the candles on your strawberry cake, and let us unwrap every little surprise waiting for you.',
    candlePrompt: 'Make a silent birthday wish and blow out the candles',
    candleBlownMessage:
      'Wish sealed with a kiss. May every single dream you whispered come true this year.',
  },

  // 6. Three Unique Interactive Gift Boxes
  gifts: {
    kicker: 'Chapter 2 · Three Wrapped Surprises',
    heading: 'Pick a Gift Box to Unwrap',
    subtitle:
      'Each ribbon hides something completely different. Tap every box to pop open the lid and reveal your surprise.',
    boxes: [
      {
        id: 'box-1',
        boxNumber: 1,
        label: 'Strawberry Ribbon Box',
        ribbonStyle: 'strawberry',
        teaser: 'Tied with a soft rose bow — holds a special promise for just the two of us.',
        revealTitle: 'A Cozy Date Night Voucher',
        revealSubtitle: 'Redeemable anytime your heart chooses',
        revealType: 'voucher',
        message:
          'Whenever you want an unhurried evening together — your favorite dessert, warm drinks, a scenic walk, and my undivided attention — hand me this voucher and it is yours.',
        voucherDetails: {
          title: 'One Dream Evening Together',
          validFor: 'No expiration · Unlimited refills of affection',
          note: 'Includes your favorite meal, dessert of choice, and zero rush.',
        },
      },
      {
        id: 'box-2',
        boxNumber: 2,
        label: 'Vanilla Polka-Dot Box',
        ribbonStyle: 'vanilla-dots',
        teaser: 'A keepsake portrait frame holding one of my favorite smiles of yours.',
        revealTitle: 'Our Keepsake Portrait Frame',
        revealSubtitle: 'A favorite moment kept close',
        revealType: 'keepsake-photo',
        message:
          'Every time I see this photo, it reminds me how lucky I am to have your warmth, kindness, and beautiful smile in my life.',
        keepsakePhoto: {
          src: assetUrl('assets/images/gifts/gift-keepsake.jpg'),
          displayPath: 'assets/images/gifts/gift-keepsake.jpg',
          caption: 'My favorite bloom, always',
          placeholderHint: 'You can also preview any custom PNG or photo right in this frame.',
        },
      },
      {
        id: 'box-3',
        boxNumber: 3,
        label: 'Rose-Gold Bow Box',
        ribbonStyle: 'rose-gold',
        teaser: 'Filled with tiny paper notes folded one by one just for your birthday.',
        revealTitle: 'Little Reasons I Adore You',
        revealSubtitle: 'Flip through the birthday note cards',
        revealType: 'reasons-deck',
        message:
          'Even a hundred cards would not be enough, so I tucked a few of my very favorite ones inside this box for you to flip through.',
        reasons: [
          'The way your eyes brighten whenever you talk about something you love.',
          'How peaceful even the quietest afternoon feels whenever you are nearby.',
          'Your thoughtful heart and the gentle kindness you show without ever expecting anything back.',
          'The sound of your laugh — honestly my favorite melody in the entire world.',
          'Every little inside joke that makes us smile out of nowhere.',
          'Simply being you — warm, genuine, and completely irreplaceable.',
        ],
      },
    ] as GiftBoxItem[],
  },

  // 7. Personal Photo Gallery (Uploaded personal photos — base-path aware for GitHub Pages)
  gallery: {
    kicker: 'Chapter 3 · Polaroid Keepsakes',
    heading: 'Our Personal Photo Gallery',
    subtitle:
      'Six treasured Polaroid frames filled with my favorite photos of you. Tap any frame to inspect it up close.',
    photos: [
      {
        id: 'photo-01',
        slotNumber: '01',
        src: assetUrl('assets/images/gallery/photo-01.jpg'),
        displayPath: 'assets/images/gallery/photo-01.jpg',
        title: 'Timeless Grace',
        caption: 'Even in black and white, your smile lights up the whole frame.',
        dateLabel: 'Favorite 01',
        tiltDeg: -1.6,
        isPlaceholder: false,
      },
      {
        id: 'photo-02',
        slotNumber: '02',
        src: assetUrl('assets/images/gallery/photo-02.jpg'),
        displayPath: 'assets/images/gallery/photo-02.jpg',
        title: 'Surrounded by Hearts',
        caption: 'A sweet reminder of how deeply loved you are every single day.',
        dateLabel: 'Favorite 02',
        tiltDeg: 1.4,
        isPlaceholder: false,
      },
      {
        id: 'photo-03',
        slotNumber: '03',
        src: assetUrl('assets/images/gallery/photo-03.jpg'),
        displayPath: 'assets/images/gallery/photo-03.jpg',
        title: 'Warmest Eyes',
        caption: 'One look and my whole day instantly feels softer and brighter.',
        dateLabel: 'Favorite 03',
        tiltDeg: -1.1,
        isPlaceholder: false,
      },
      {
        id: 'photo-04',
        slotNumber: '04',
        src: assetUrl('assets/images/gallery/photo-04.jpg'),
        displayPath: 'assets/images/gallery/photo-04.jpg',
        title: 'Movie Night Glow',
        caption: 'Pink lights, cozy seats, and my favorite person right beside me.',
        dateLabel: 'Favorite 04',
        tiltDeg: 1.5,
        isPlaceholder: false,
      },
      {
        id: 'photo-05',
        slotNumber: '05',
        src: assetUrl('assets/images/gallery/photo-05.jpg'),
        displayPath: 'assets/images/gallery/photo-05.jpg',
        title: 'Soft Sunlit Smile',
        caption: 'Warm light and the sweetest expression I never get tired of seeing.',
        dateLabel: 'Favorite 05',
        tiltDeg: -1.3,
        isPlaceholder: false,
      },
      {
        id: 'photo-06',
        slotNumber: '06',
        src: assetUrl('assets/images/gallery/photo-06.jpg'),
        displayPath: 'assets/images/gallery/photo-06.jpg',
        title: 'Blooming Beauty',
        caption: 'A pastel flower tucked in your hair — prettier than any bouquet.',
        dateLabel: 'Favorite 06',
        tiltDeg: 1.2,
        isPlaceholder: false,
      },
    ] as GalleryPhotoItem[],
  },

  // 8. Favorite Tulips & Flowers Section
  tulips: {
    kicker: 'Chapter 4 · Favorite Blooms',
    heading: 'Pink & White Tulips Just for You',
    subtitle: 'Because fresh flowers should never fade when they are meant for someone this special.',
    messages: [
      'Pink tulips symbolize tender affection, caring wishes, and quiet happiness — everything I wish for you today and always.',
      'Creamy white tulips stand for pure warmth and heartfelt devotion. Every bloom in this bouquet was picked with you in mind.',
    ],
    gardenHint: 'Tap "Plant Another Tulip" to grow extra pink and white blooms along your garden.',
  },

  // 9. Music Player & Playlist (Configurable local audio files — base-path aware for GitHub Pages)
  music: {
    kicker: 'Chapter 5 · Birthday Soundtrack',
    heading: 'Our Little Music Box',
    subtitle:
      'Press play to listen to soft birthday melodies, or drop your own local audio files into public/assets/audio/.',
    tracks: [
      {
        id: 'track-1',
        title: 'Rosewater Waltz',
        artist: 'Birthday Music Box',
        durationHint: '0:26',
        moodNote: 'A gentle 3/4 pastel waltz to open your celebration',
        audioSrc: assetUrl('assets/audio/rosewater-waltz.wav'),
        displayPath: 'assets/audio/rosewater-waltz.wav',
      },
      {
        id: 'track-2',
        title: 'Candlelight Wish',
        artist: 'Birthday Music Box',
        durationHint: '0:38',
        moodNote: 'Warm celesta chimes for quiet evening wishes',
        audioSrc: assetUrl('assets/audio/candlelight-wish.wav'),
        displayPath: 'assets/audio/candlelight-wish.wav',
      },
      {
        id: 'track-3',
        title: 'Tulip Morning',
        artist: 'Birthday Music Box',
        durationHint: '0:35',
        moodNote: 'Soft spring chimes inspired by pink and white tulips',
        audioSrc: assetUrl('assets/audio/tulip-morning.wav'),
        displayPath: 'assets/audio/tulip-morning.wav',
      },
      {
        id: 'track-4',
        title: 'Your Personal Song Slot',
        artist: 'Add your local MP3 in public/assets/audio/',
        durationHint: '--:--',
        moodNote: 'Place your custom audio file at public/assets/audio/our-special-song.mp3',
        audioSrc: assetUrl('assets/audio/our-special-song.mp3'),
        displayPath: 'assets/audio/our-special-song.mp3',
      },
    ] as PlaylistTrack[],
  },

  // 10. Interactive Love Letter
  letter: {
    kicker: 'Chapter 6 · Sealed With Love',
    heading: 'A Letter Waiting Inside',
    subtitle: 'Tap the wax heart seal on the envelope to open your personal birthday letter.',
    envelopeLabel: 'For You, On Your Birthday',
    salutation: 'Dearest Sweetheart,',
    paragraphs: [
      'Happy birthday! I wanted to make you something you could open slowly, smile over, and return to whenever you want a gentle reminder of how deeply you are appreciated.',
      'Thank you for every warm conversation, every little moment of laughter, and the quiet comfort of simply knowing you are in my life. You have a way of turning ordinary hours into memories I never want to forget.',
      'As this new chapter of your life begins, I hope your days are filled with soft mornings, blooming tulips, good music, and dreams that unfold even more beautifully than you imagined.',
      'No matter where the year takes us, you will always have my fullest support, my warmest hugs, and a whole heart cheering for you every single step of the way.',
    ],
    closing: 'With all my love, today and always,',
    signature: 'Forever Yours',
    postscript: 'P.S. One more cozy surprise is waiting on the next page.',
  },

  // 11. Virtual Hug Section
  hug: {
    kicker: 'Chapter 7 · Final Surprise',
    heading: 'A Big Warm Virtual Hug',
    subtitle: 'Whenever you miss me or just want a cozy squeeze, press the button below.',
    buttonLabel: 'Receive a Big Virtual Hug',
    huggingLabel: 'Sending the warmest squeeze...',
    message:
      'Wrapping you up in the longest, tightest, softest birthday hug. Thank you for being the most wonderful part of my world — happy birthday, sweetheart.',
    extraNotes: [
      'Hug delivered with extra warmth and a forehead kiss.',
      'Teddy bear and kitten approved: 100% cozy.',
      'Unlimited hugs unlocked for the rest of the year.',
      'Another tight squeeze sent straight to your heart.',
    ],
  },
} as const;
