export const WARMUP_PUSH = [
  { id: 'wu_arm_circles', name: 'Warm-up: Arm circles', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Controlled forward and backward circles.' },
  { id: 'wu_easy_pushups', name: 'Warm-up: Easy push-ups', sets: 1, repsLabel: '10 reps', durationSec: 35, defaultRest: 15, note: 'Smooth chest and shoulder activation.' },
  { id: 'wu_bw_squats', name: 'Warm-up: Bodyweight squats', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Full depth, steady pace.' },
  { id: 'wu_dead_hang', name: 'Warm-up: Dead hang', sets: 2, repsLabel: '20 s', durationSec: 20, defaultRest: 20, note: 'Relax shoulders and grip the bar.' }
];

export const WARMUP_PULL = [
  { id: 'wu_arm_circles', name: 'Warm-up: Arm circles', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Loosen shoulders and upper back.' },
  { id: 'wu_scap_pulls', name: 'Warm-up: Scapular pulls', sets: 1, repsLabel: '8 reps', durationSec: 35, defaultRest: 15, note: 'Straight arms, pull shoulder blades down.' },
  { id: 'wu_bw_squats', name: 'Warm-up: Bodyweight squats', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Full depth, steady pace.' },
  { id: 'wu_dead_hang', name: 'Warm-up: Dead hang', sets: 2, repsLabel: '20 s', durationSec: 20, defaultRest: 20, note: 'Decompress spine and warm up grip.' }
];

export const WARMUP_LEGS = [
  { id: 'wu_glute_bridge', name: 'Warm-up: Glute bridges', sets: 1, repsLabel: '10 reps', durationSec: 40, defaultRest: 15, note: 'Pause and squeeze glutes at top.' },
  { id: 'wu_rev_lunges', name: 'Warm-up: Reverse lunges', sets: 1, repsLabel: '10 reps', durationSec: 45, defaultRest: 15, note: 'Alternating legs, controlled knee drop.' },
  { id: 'wu_bw_squats', name: 'Warm-up: Bodyweight squats', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Full depth, steady pace.' },
  { id: 'wu_dead_hang', name: 'Warm-up: Dead hang', sets: 2, repsLabel: '20 s', durationSec: 20, defaultRest: 20, note: 'Grip & spine prep.' }
];

export const AESTHETICS_PLANS = {
  1: {
    title: 'Push A + ab roller', shortTitle: 'Push A', subtitle: 'Chest, shoulders, triceps & ab roller', isRest: false,
    exercises: [
      ...WARMUP_PUSH,
      { id: 'flat_pushups', name: 'Flat push-ups, 3 s lowering', sets: 4, repsLabel: '8–12', durationSec: 50, defaultRest: 90, note: '3 s controlled lowering. Stop 1–2 reps short of failure.' },
      { id: 'arnold_press', name: 'Arnold press (5 kg)', sets: 3, repsLabel: '15–20', durationSec: 50, defaultRest: 90, note: 'Slow and controlled rotation.' },
      { id: 'lateral_raises_a', name: 'Lateral raises (5 kg)', sets: 4, repsLabel: '15–25', durationSec: 50, defaultRest: 90, note: 'Key for shoulder width. Pause at top.' },
      { id: 'diamond_pushups', name: 'Diamond push-ups', sets: 3, repsLabel: 'near failure', durationSec: 45, defaultRest: 90, note: 'Knees down if form breaks.' },
      { id: 'ab_roller_a', name: 'Ab roller, kneeling, short range', sets: 3, repsLabel: '6–8', durationSec: 40, defaultRest: 60, note: 'Ribs down, glutes tight. Stop if lower back sags.' }
    ]
  },
  2: {
    title: 'Pull A', shortTitle: 'Pull A', subtitle: '23 sets • Pull-up focus, rows & arms (~55–60 min)', isRest: false,
    exercises: [
      ...WARMUP_PULL,
      { id: 'neg_pullups', name: 'Negative pull-ups', sets: 4, repsLabel: '3', durationSec: 35, defaultRest: 120, note: 'Jump up, lower slowly over 5 s.' },
      { id: 'pullups_alt', name: 'Pull-ups / chin-ups, alternating', sets: 4, repsLabel: '1–2', durationSec: 25, defaultRest: 120, note: 'Strict form, stop 1 rep short of failure.' },
      { id: 'bp_bent_rows', name: 'Backpack bent-over rows', sets: 4, repsLabel: '12–20', durationSec: 50, defaultRest: 90, note: 'Heavy bag, 2 s squeeze at top.' },
      { id: 'one_arm_db_rows', name: 'One-arm dumbbell rows', sets: 3, repsLabel: '15–25 each', durationSec: 60, defaultRest: 90, note: '3 s lowering, full stretch.' },
      { id: 'reverse_flys', name: 'Reverse flys', sets: 3, repsLabel: '12–20', durationSec: 45, defaultRest: 90, note: 'Controlled rear-delt squeeze.' },
      { id: 'db_curls', name: 'Dumbbell curls', sets: 3, repsLabel: '12–20', durationSec: 45, defaultRest: 90, note: 'No swinging, near failure.' },
      { id: 'dead_hang_a', name: 'Dead hang', sets: 2, repsLabel: '30–40 s', durationSec: 35, defaultRest: 60, note: 'Aim for 30–40 s each hold.' }
    ]
  },
  3: {
    title: 'Legs A + core', shortTitle: 'Legs A', subtitle: 'Load backpack 15–20 kg • Unilateral legs & core', isRest: false,
    exercises: [
      ...WARMUP_LEGS,
      { id: 'bulgarian_split', name: 'Bulgarian split squats (backpack)', sets: 4, repsLabel: '10–15 each', durationSec: 70, defaultRest: 120, note: 'Rear foot on chair, 3 s down.' },
      { id: 'sl_rdl', name: 'Single-leg Romanian deadlift (backpack)', sets: 3, repsLabel: '10–15 each', durationSec: 65, defaultRest: 90, note: 'Flat back, feel hamstring stretch.' },
      { id: 'sl_calf_raises', name: 'Single-leg calf raises', sets: 4, repsLabel: '15–20 each', durationSec: 55, defaultRest: 90, note: 'Full stretch at bottom, pause at top.' },
      { id: 'hanging_knee_raises', name: 'Hanging knee raises', sets: 3, repsLabel: '8–12', durationSec: 40, defaultRest: 60, note: 'No swinging. Lying leg raises if grip tires.' },
      { id: 'plank', name: 'Plank', sets: 3, repsLabel: '40–60 s', durationSec: 50, defaultRest: 60, note: 'Squeeze glutes, ribs tucked down.' }
    ]
  },
  4: {
    title: 'Push B + ab roller', shortTitle: 'Push B', subtitle: 'Shoulders, chest, triceps & ab roller', isRest: false,
    exercises: [
      ...WARMUP_PUSH,
      { id: 'pike_pushups', name: 'Pike push-ups', sets: 4, repsLabel: '5–10', durationSec: 45, defaultRest: 90, note: 'Hips high, head toward floor.' },
      { id: 'slow_pushups', name: 'Slow push-ups', sets: 4, repsLabel: '6–10', durationSec: 50, defaultRest: 90, note: '3 s down. Add backpack once easy.' },
      { id: 'floor_flys', name: 'Floor flys (5 kg)', sets: 3, repsLabel: '15–20', durationSec: 50, defaultRest: 90, note: 'Control the stretch at the bottom.' },
      { id: 'lateral_raises_b', name: 'Lateral raises (5 kg)', sets: 3, repsLabel: '15–25', durationSec: 50, defaultRest: 90, note: 'Pause at top.' },
      { id: 'overhead_triceps', name: 'Overhead triceps extension (5 kg)', sets: 3, repsLabel: '12–20', durationSec: 45, defaultRest: 90, note: 'Elbows tucked, full stretch.' },
      { id: 'ab_roller_b', name: 'Ab roller', sets: 3, repsLabel: '6–8', durationSec: 40, defaultRest: 60, note: 'Ribs down, glutes tight.' }
    ]
  },
  5: {
    title: 'Pull B', shortTitle: 'Pull B', subtitle: 'Chin-ups, back, traps & biceps', isRest: false,
    exercises: [
      ...WARMUP_PULL,
      { id: 'chinups_b', name: 'Chin-ups (or 3–5 s negatives)', sets: 4, repsLabel: '1–2 or 4×3', durationSec: 35, defaultRest: 120, note: 'Stop 1 rep short of failure.' },
      { id: 'one_arm_bp_row', name: 'One-arm backpack row', sets: 3, repsLabel: '12–20 each', durationSec: 60, defaultRest: 90, note: 'Heavy bag, 2 s squeeze at top.' },
      { id: 'floor_y_raises', name: 'Floor Y-raises', sets: 3, repsLabel: '12–15', durationSec: 45, defaultRest: 90, note: 'Bodyweight, slow and controlled.' },
      { id: 'db_shrugs', name: 'Dumbbell shrugs', sets: 3, repsLabel: '20–25', durationSec: 45, defaultRest: 90, note: 'Pause at the top.' },
      { id: 'hammer_curls', name: 'Hammer curls', sets: 3, repsLabel: '15–20', durationSec: 45, defaultRest: 90, note: 'Strict form, no swinging.' },
      { id: 'dead_hang_b', name: 'Dead hang', sets: 2, repsLabel: '30–40 s', durationSec: 35, defaultRest: 60, note: 'Aim for 30–40 s.' }
    ]
  },
  6: {
    title: 'Legs B + ab roller', shortTitle: 'Legs B', subtitle: 'Load backpack 15–20 kg • Squats, hinge & glutes', isRest: false,
    exercises: [
      ...WARMUP_LEGS,
      { id: 'bp_squats', name: 'Backpack squats', sets: 4, repsLabel: '15–25', durationSec: 60, defaultRest: 120, note: '3 s down, full depth.' },
      { id: 'bp_rdl_two', name: 'Backpack Romanian deadlift, two legs', sets: 3, repsLabel: '12–15', durationSec: 55, defaultRest: 90, note: 'Hinge hips back, flat spine.' },
      { id: 'rev_lunges', name: 'Reverse lunges (backpack)', sets: 3, repsLabel: '12–15 each', durationSec: 65, defaultRest: 90, note: 'Controlled descent.' },
      { id: 'sl_glute_bridge', name: 'Single-leg glute bridge', sets: 3, repsLabel: '12–20 each', durationSec: 55, defaultRest: 90, note: 'Pause at top.' },
      { id: 'ab_roller_sat', name: 'Ab roller', sets: 3, repsLabel: '6–8', durationSec: 40, defaultRest: 60, note: 'Skip Saturday ab roller if lower back aches.' }
    ]
  },
  0: { title: 'Rest Day', shortTitle: 'Rest', subtitle: 'Walk 8,000+ steps, stretch, and hit 100–120 g protein', isRest: true, exercises: [] }
};

export const AB_ROLLER_STAGES = [
  { stage: 1, name: 'Kneeling short range', desc: 'Short range (30–45 cm). 3 × 6–10.', moveUp: '3 × 10 clean, no lower-back sag' },
  { stage: 2, name: 'Kneeling full range', desc: 'Full range, nose near floor. 3 × 8–12.', moveUp: '3 × 12 clean' },
  { stage: 3, name: 'Wall / lowering rollouts', desc: 'Standing lowering with kneeling return. 3 × 5–8.', moveUp: '3 × 8 clean' },
  { stage: 4, name: 'Standing rollouts', desc: 'Standing rollouts. 3 × 3–5, then add reps.', moveUp: 'Goal stage' }
];

export const SUB_PLANS = {
  hybrid: {
    1: { title: 'Upper Push (Strength)', subtitle: 'Jacked & Lean • 45–60 min', isRest: false, exercises: WARMUP_PUSH.concat([{ id: 'hy_p1', name: 'Barbell Floor Press / Push-ups', sets: 4, repsLabel: '6–8', durationSec: 45, defaultRest: 90, note: 'Heavy strength focus.' }]) },
    2: { title: 'Speed Session (VO2 Max)', subtitle: 'Intervals', isRest: false, exercises: [{ id: 'hy_s1', name: '400m Repeats', sets: 6, repsLabel: '400m', durationSec: 90, defaultRest: 90, note: 'Controlled hard pace.' }] },
    3: { title: 'Upper Pull (Posterior)', subtitle: 'Back & Biceps', isRest: false, exercises: WARMUP_PULL.concat([{ id: 'hy_pu1', name: 'Weighted Pull-ups', sets: 4, repsLabel: '6–8', durationSec: 45, defaultRest: 120, note: 'Full extension.' }]) },
    4: { title: 'Easy Run (Zone 2)', subtitle: 'Conversational pace', isRest: false, exercises: [{ id: 'hy_z2', name: 'Zone 2 Run', sets: 1, repsLabel: '40 min', durationSec: 2400, defaultRest: 60, note: '3:2 nasal breathing.' }] },
    5: { title: 'Lower Body (Load)', subtitle: 'Squat & Hinge', isRest: false, exercises: WARMUP_LEGS.concat([{ id: 'hy_l1', name: 'Back Squat / RDL', sets: 3, repsLabel: '5–8', durationSec: 50, defaultRest: 120, note: 'Braced core.' }]) },
    6: { title: 'Long Run / Ruck', subtitle: 'Aerobic durability', isRest: false, exercises: [{ id: 'hy_g1', name: 'Long Endurance Session', sets: 1, repsLabel: '60 min', durationSec: 3600, defaultRest: 60, note: 'Steady pace.' }] },
    0: { title: 'Pre-hab & Rest', subtitle: 'Recovery', isRest: true, exercises: [] }
  },
  running: {
    1: { title: 'Zone 2 Aerobic Base', subtitle: '3:2 Breathing', isRest: false, exercises: [{ id: 'rn_1', name: 'Steady Base Run', sets: 1, repsLabel: '40 min', durationSec: 2400, defaultRest: 60, note: 'Keep effort conversational.' }] },
    2: { title: 'VO2 Max: Norwegian 4×4', subtitle: '90–95% Max HR', isRest: false, exercises: [{ id: 'rn_2', name: 'Hard Interval Block', sets: 4, repsLabel: '4 min', durationSec: 240, defaultRest: 240, note: '4 min easy jog recovery.' }] },
    3: { title: 'Speed Drills & Plyos', subtitle: 'Turnover & stiffness', isRest: false, exercises: [{ id: 'rn_3', name: 'Pogos & Skaters', sets: 3, repsLabel: '30 s', durationSec: 30, defaultRest: 45, note: 'Fast ground contact.' }] },
    4: { title: 'Threshold Run', subtitle: 'Tempo blocks', isRest: false, exercises: [{ id: 'rn_4', name: 'Threshold Block', sets: 3, repsLabel: '8 min', durationSec: 480, defaultRest: 120, note: 'Comfortably hard.' }] },
    5: { title: 'Speed Strength & Isos', subtitle: 'Tendon resilience', isRest: false, exercises: [{ id: 'rn_5', name: 'Copenhagen & Tibialis', sets: 3, repsLabel: '30 s', durationSec: 30, defaultRest: 45, note: 'Joint protection.' }] },
    6: { title: 'Long Run w/ Finish', subtitle: 'Endurance', isRest: false, exercises: [{ id: 'rn_6', name: 'Long Run', sets: 1, repsLabel: '65 min', durationSec: 3900, defaultRest: 60, note: 'Finish strong.' }] },
    0: { title: 'Rest & CO2 Breathing', subtitle: 'Recovery', isRest: true, exercises: [] }
  },
  calisthenics: {
    1: { title: 'Straight-Arm Push', subtitle: 'Planche ladder', isRest: false, exercises: [{ id: 'cal_1', name: 'Planche Lean', sets: 4, repsLabel: '20 s', durationSec: 20, defaultRest: 90, note: 'Protract scapulae.' }] },
    2: { title: 'Pull & Compression', subtitle: 'L-sit & pull-ups', isRest: false, exercises: [{ id: 'cal_2', name: 'Hollow-Body Pull-ups', sets: 4, repsLabel: '8–10', durationSec: 40, defaultRest: 120, note: 'Zero kipping.' }] },
    3: { title: 'Legs & Knees', subtitle: 'Pistols & Nordics', isRest: false, exercises: [{ id: 'cal_3', name: 'Reverse Pistol Squats', sets: 3, repsLabel: '6 / leg', durationSec: 50, defaultRest: 90, note: 'Controlled descent.' }] },
    4: { title: 'Hand-Balancing', subtitle: 'Handstand holds', isRest: false, exercises: [{ id: 'cal_4', name: 'Wall Handstand Hold', sets: 4, repsLabel: '30 s', durationSec: 30, defaultRest: 75, note: 'Stack ribs over pelvis.' }] },
    5: { title: 'Arms & Conditioning', subtitle: 'Chin-ups & dips', isRest: false, exercises: [{ id: 'cal_5', name: 'Strict Chin-ups', sets: 4, repsLabel: '6–10', durationSec: 40, defaultRest: 120, note: 'Full lockout.' }] },
    6: { title: 'Skill Flow', subtitle: 'Balance & kicks', isRest: false, exercises: [{ id: 'cal_6', name: 'Handstand Balance', sets: 4, repsLabel: '30 s', durationSec: 30, defaultRest: 45, note: 'Fingertip control.' }] },
    0: { title: 'Rest & Wrist Care', subtitle: 'Recovery', isRest: true, exercises: [] }
  },
  fight: {
    1: { title: 'Footwork & Rhythm', subtitle: 'Pivots & shifts', isRest: false, exercises: [{ id: 'fg_1', name: 'Shadowboxing Rounds', sets: 3, repsLabel: '2 min', durationSec: 120, defaultRest: 60, note: 'Hands up, light feet.' }] },
    2: { title: 'Defense & Reflexes', subtitle: 'Slips & rolls', isRest: false, exercises: [{ id: 'fg_2', name: 'Roll + Hook Drill', sets: 2, repsLabel: '75 s', durationSec: 75, defaultRest: 45, note: 'Eyes forward.' }] },
    3: { title: 'Fight Mobility', subtitle: 'Hip & spine flow', isRest: false, exercises: [{ id: 'fg_3', name: 'Couch Stretch', sets: 2, repsLabel: '45 s', durationSec: 45, defaultRest: 15, note: 'Tall torso.' }] },
    4: { title: 'Kicks & Rotation', subtitle: 'Russian kicks', isRest: false, exercises: [{ id: 'fg_4', name: 'Basic Russian Kicks', sets: 3, repsLabel: '30 s', durationSec: 30, defaultRest: 30, note: 'Snap hips cleanly.' }] },
    5: { title: 'Upper Plyos', subtitle: 'Explosive power', isRest: false, exercises: [{ id: 'fg_5', name: 'Explosive Push-ups', sets: 4, repsLabel: '6–8', durationSec: 30, defaultRest: 90, note: 'Max speed.' }] },
    6: { title: 'Combat Conditioning', subtitle: 'Tabata rounds', isRest: false, exercises: [{ id: 'fg_6', name: 'Tabata Shadowboxing', sets: 8, repsLabel: '20 s', durationSec: 20, defaultRest: 10, note: 'All-out pace.' }] },
    0: { title: 'Active Recovery', subtitle: 'Light stretch', isRest: true, exercises: [] }
  },
  stretch: {
    1: { title: 'Full-Body Decompression', subtitle: 'Spine & posterior chain', isRest: false, exercises: [{ id: 'st_1', name: 'Forward Fold', sets: 2, repsLabel: '45 s', durationSec: 45, defaultRest: 15, note: 'Slow nasal exhale.' }] },
    2: { title: 'Hip Flexors', subtitle: 'Lunges & flow', isRest: false, exercises: [{ id: 'st_2', name: 'Runner Lunges', sets: 2, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Sink hips gently.' }] },
    3: { title: 'Hamstrings', subtitle: 'Wide fold', isRest: false, exercises: [{ id: 'st_3', name: 'Wide Leg Fold', sets: 2, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Hinge at hips.' }] },
    4: { title: 'Chest & Shoulders', subtitle: 'Backbends', isRest: false, exercises: [{ id: 'st_4', name: 'Reverse Plank', sets: 2, repsLabel: '35 s', durationSec: 35, defaultRest: 20, note: 'Open shoulders.' }] },
    5: { title: 'Lower-Back Reset', subtitle: 'Hip release', isRest: false, exercises: [{ id: 'st_5', name: 'Happy Baby Pose', sets: 2, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Breathe calmly.' }] },
    6: { title: 'Complete 12-Pose Flow', subtitle: 'Maintenance', isRest: false, exercises: [{ id: 'st_6', name: 'Downward Dog', sets: 2, repsLabel: '45 s', durationSec: 45, defaultRest: 15, note: 'Lengthen back.' }] },
    0: { title: 'Gentle Breathing', subtitle: 'Recovery', isRest: true, exercises: [] }
  }
};

export const DIET_DAILY_TEMPLATES = {
  1: ['Warm Lemon Water', 'Real Protein (100–120 g target)', 'Real Carbs: Rice / Oats', 'Hydration: 3L+ Water'],
  2: ['Warm Lemon Water', 'Real Protein: Eggs / Paneer / Dal', 'Brain Food: Walnuts & Berries', 'Hydration: 3L+ Water'],
  3: ['Warm Lemon Water', 'Hormone Support & Fruit', 'Cucumber & Avocado', 'Hydration: 3L+ Water'],
  4: ['Warm Lemon Water', 'Real Protein (100–120 g target)', 'Skin Cleanse: Apple & Beetroot', 'Hydration: 3L+ Water'],
  5: ['Warm Lemon Water', 'Kidney Cleanse: Lemon & Celery', 'Banana + Honey Pre-Workout', 'Hydration: 3L+ Water'],
  6: ['Warm Lemon Water', 'Blood Cleanse: Pomegranate', 'Sweet Potatoes / Rice', 'Hydration: 3L+ Water'],
  0: ['Warm Lemon Water', 'Digestive Cleanse', 'Rest & Protein Target', 'Hydration: 3L+ Water']
};

export const CALISTHENICS_MILESTONES = [
  { id: 'cm1', label: '10s L-Sit' },
  { id: 'cm2', label: '10 Clean Hanging Leg Raises' },
  { id: 'cm3', label: 'Effortless Elbow Lever' },
  { id: 'cm4', label: '10s Tuck Planche' }
];

export const PLANCHE_LEVELS = ['Lvl 1: Half Pseudo', 'Lvl 2: Full Pseudo', 'Lvl 3: Toe Taps', 'Lvl 4: Bent Knees', 'Lvl 5: Straddle', 'Lvl 6: 90° Hold'];

export const DEFAULT_RESOURCES = [
  { id: 'res1', title: 'Hybrid Weekly Structure', category: 'Hybrid', url: 'https://www.instagram.com/reel/DShTj7_ieNm/' },
  { id: 'res2', title: 'Run Knowledge & Form', category: 'Running', url: 'https://www.instagram.com/reel/DdH5mdeuoZy/' },
  { id: 'res3', title: 'Fight Mobility & Fluidity', category: 'Fight', url: 'https://www.instagram.com/reel/DeZVyM50-77/' },
  { id: 'res4', title: 'Back Pain & Decompression', category: 'Stretch', url: 'https://www.instagram.com/reel/DBCRvpyx9xr/' }
];
