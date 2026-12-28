export const WARMUP_PUSH = [
  { id: 'wu_arm_circles', name: 'Warm-up: Arm circles', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Beginner: smooth circles. Controlled forward and backward.' },
  { id: 'wu_easy_pushups', name: 'Warm-up: Easy push-ups', sets: 1, repsLabel: '10 reps', durationSec: 35, defaultRest: 15, note: 'Beginner: incline or knee push-ups. Chest & shoulder activation.' },
  { id: 'wu_bw_squats', name: 'Warm-up: Bodyweight squats', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Beginner: box squat if balance is tight.' },
  { id: 'wu_dead_hang', name: 'Warm-up: Dead hang', sets: 2, repsLabel: '20 s', durationSec: 20, defaultRest: 20, note: 'Beginner: feet-assisted hang if grip fatigues early.' }
];

export const WARMUP_PULL = [
  { id: 'wu_arm_circles', name: 'Warm-up: Arm circles', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Loosen shoulders and upper back.' },
  { id: 'wu_scap_pulls', name: 'Warm-up: Scapular pulls', sets: 1, repsLabel: '8 reps', durationSec: 35, defaultRest: 15, note: 'Beginner: band-assisted or feet-supported.' },
  { id: 'wu_bw_squats', name: 'Warm-up: Bodyweight squats', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Full depth, steady pace.' },
  { id: 'wu_dead_hang', name: 'Warm-up: Dead hang', sets: 2, repsLabel: '20 s', durationSec: 20, defaultRest: 20, note: 'Decompress spine and warm up grip.' }
];

export const WARMUP_LEGS = [
  { id: 'wu_glute_bridge', name: 'Warm-up: Glute bridges', sets: 1, repsLabel: '10 reps', durationSec: 40, defaultRest: 15, note: 'Pause and squeeze glutes at top.' },
  { id: 'wu_rev_lunges', name: 'Warm-up: Reverse lunges', sets: 1, repsLabel: '10 reps', durationSec: 45, defaultRest: 15, note: 'Beginner: hold a wall/chair for balance.' },
  { id: 'wu_bw_squats', name: 'Warm-up: Bodyweight squats', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Full depth, steady pace.' },
  { id: 'wu_dead_hang', name: 'Warm-up: Dead hang', sets: 2, repsLabel: '20 s', durationSec: 20, defaultRest: 20, note: 'Grip & spine prep.' }
];

export const AESTHETICS_PLANS = {
  1: {
    title: 'Push A + ab roller', shortTitle: 'Push A', subtitle: 'Chest, shoulders, triceps & ab roller', isRest: false,
    exercises: [
      ...WARMUP_PUSH,
      { id: 'flat_pushups', name: 'Flat push-ups, 3 s lowering', sets: 4, repsLabel: '8–12', durationSec: 50, defaultRest: 90, note: 'Beginner: incline/knee push-ups. Stop 1–2 reps short of failure.' },
      { id: 'arnold_press', name: 'Arnold press (5 kg)', sets: 3, repsLabel: '15–20', durationSec: 50, defaultRest: 90, note: 'Slow and controlled rotation.' },
      { id: 'lateral_raises_a', name: 'Lateral raises (5 kg)', sets: 4, repsLabel: '15–25', durationSec: 50, defaultRest: 90, note: 'Key for shoulder width. Pause at top.' },
      { id: 'diamond_pushups', name: 'Diamond push-ups', sets: 3, repsLabel: 'near failure', durationSec: 45, defaultRest: 90, note: 'Knees down if form breaks.' },
      { id: 'ab_roller_a', name: 'Ab roller, kneeling, short range', sets: 3, repsLabel: '6–8', durationSec: 40, defaultRest: 60, note: 'Beginner: wall/plank rollouts. Ribs down, glutes tight.' }
    ]
  },
  2: {
    title: 'Pull A', shortTitle: 'Pull A', subtitle: '23 sets • Pull-up focus, rows & arms (~55–60 min)', isRest: false,
    exercises: [
      ...WARMUP_PULL,
      { id: 'neg_pullups', name: 'Negative pull-ups', sets: 4, repsLabel: '3', durationSec: 35, defaultRest: 120, note: 'Beginner: 3 s lowering or inverted rows.' },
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
      { id: 'bulgarian_split', name: 'Bulgarian split squats (backpack)', sets: 4, repsLabel: '10–15 each', durationSec: 70, defaultRest: 120, note: 'Beginner: bodyweight split squats. 3 s down.' },
      { id: 'sl_rdl', name: 'Single-leg Romanian deadlift (backpack)', sets: 3, repsLabel: '10–15 each', durationSec: 65, defaultRest: 90, note: 'Flat back, feel hamstring stretch.' },
      { id: 'sl_calf_raises', name: 'Single-leg calf raises', sets: 4, repsLabel: '15–20 each', durationSec: 55, defaultRest: 90, note: 'Full stretch at bottom, pause at top.' },
      { id: 'hanging_knee_raises', name: 'Hanging knee raises', sets: 3, repsLabel: '8–12', durationSec: 40, defaultRest: 60, note: 'Beginner: lying leg raises if grip tires.' },
      { id: 'plank', name: 'Plank', sets: 3, repsLabel: '40–60 s', durationSec: 50, defaultRest: 60, note: 'Squeeze glutes, ribs tucked down.' }
    ]
  },
  4: {
    title: 'Push B + ab roller', shortTitle: 'Push B', subtitle: 'Shoulders, chest, triceps & ab roller', isRest: false,
    exercises: [
      ...WARMUP_PUSH,
      { id: 'pike_pushups', name: 'Pike push-ups', sets: 4, repsLabel: '5–10', durationSec: 45, defaultRest: 90, note: 'Beginner: dolphin planks or elevated pike.' },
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

// Full multi-exercise weekly plans (beginner-compatible progressions + original protocols)
export const SUB_PLANS = {
  hybrid: {
    1: {
      title: 'Upper Push (Strength)', subtitle: 'Jacked & Lean • 45–60 min • Beginner-friendly scaling', isRest: false,
      exercises: [
        { id: 'hy_m_wu1', name: 'Warm-up: Arm circles & shoulder rolls', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Beginner: smooth circles. Prep rotator cuff.' },
        { id: 'hy_m_wu2', name: 'Warm-up: Scapular push-ups', sets: 1, repsLabel: '12 reps', durationSec: 35, defaultRest: 20, note: 'Beginner: incline/wall scapular press.' },
        { id: 'hy_m1', name: 'Floor Press / Push-ups', sets: 4, repsLabel: '6–10', durationSec: 45, defaultRest: 90, note: 'Beginner: knee/incline push-ups, 2–3 RIR.' },
        { id: 'hy_m2', name: 'Overhead Military Press', sets: 3, repsLabel: '8–12', durationSec: 45, defaultRest: 90, note: 'Beginner: seated DB or light bell press.' },
        { id: 'hy_m3', name: 'Incline DB / Elevated Press', sets: 3, repsLabel: '10–12', durationSec: 45, defaultRest: 90, note: 'Controlled stretch at bottom.' },
        { id: 'hy_m4', name: 'Dips or Close-Grip Push-ups', sets: 3, repsLabel: '8–15', durationSec: 45, defaultRest: 90, note: 'Beginner: bench dips with bent knees.' },
        { id: 'hy_m5', name: 'Lateral Raises', sets: 3, repsLabel: '15–20', durationSec: 45, defaultRest: 60, note: 'Pause at top for shoulder width.' }
      ]
    },
    2: {
      title: 'Speed Session (VO2 Max)', subtitle: 'Mission Alpha / Bravo / Charlie • Scaled intervals', isRest: false,
      exercises: [
        { id: 'hy_t_wu1', name: 'Warm-up: Easy Jog / Brisk Walk', sets: 1, repsLabel: '5 min', durationSec: 300, defaultRest: 30, note: 'Beginner: brisk walk + 30 s light jogs.' },
        { id: 'hy_t_wu2', name: 'Warm-up: A-Skips & High Knees', sets: 2, repsLabel: '30 s', durationSec: 30, defaultRest: 20, note: 'Beginner: march skips if coordination is new.' },
        { id: 'hy_t1', name: 'Alpha: 400m Intervals (or 200m beginner)', sets: 6, repsLabel: '400m / 200m', durationSec: 90, defaultRest: 90, note: 'Keep 1–2 reps in reserve; rest until breathing settles.' }
      ]
    },
    3: {
      title: 'Upper Pull (Posterior)', subtitle: 'Back, Grip & Biceps • Beginner-scaled', isRest: false,
      exercises: [
        { id: 'hy_w_wu1', name: 'Warm-up: Dead Hang', sets: 2, repsLabel: '20–25 s', durationSec: 25, defaultRest: 20, note: 'Beginner: feet-assisted hang.' },
        { id: 'hy_w1', name: 'Pull-ups / Banded or Negative Pull-ups', sets: 4, repsLabel: '5–8', durationSec: 45, defaultRest: 120, note: 'Beginner: 3–5 s negatives or lat pulldowns.' },
        { id: 'hy_w2', name: 'Bent-Over / Chest-Supported Rows', sets: 3, repsLabel: '8–12', durationSec: 45, defaultRest: 90, note: 'Squeeze shoulder blades for 1–2 s.' },
        { id: 'hy_w3', name: 'Face Pulls / Band Pull-Aparts', sets: 3, repsLabel: '15–20', durationSec: 45, defaultRest: 60, note: 'Posture & rear-delt health.' },
        { id: 'hy_w4', name: 'Hammer Curls', sets: 3, repsLabel: '10–15', durationSec: 45, defaultRest: 60, note: 'No swinging.' },
        { id: 'hy_w5', name: 'Reverse Flys', sets: 3, repsLabel: '15–20', durationSec: 45, defaultRest: 60, note: 'Light weight, high control.' }
      ]
    },
    4: {
      title: 'Easy Run (Zone 2)', subtitle: 'Conversational aerobic base • 3:2 breathing', isRest: false,
      exercises: [
        { id: 'hy_th_wu', name: 'Warm-up: Ankle Bounces & Leg Swings', sets: 1, repsLabel: '2 min', durationSec: 120, defaultRest: 20, note: 'Gentle tendon wake-up.' },
        { id: 'hy_th1', name: 'Zone 2 Run / Walk-Jog', sets: 1, repsLabel: '30–40 min', durationSec: 2400, defaultRest: 60, note: 'Beginner: 3 min walk / 2 min jog if needed.' }
      ]
    },
    5: {
      title: 'Lower Body (Load)', subtitle: 'Squats, Hinge & Unilateral Stability', isRest: false,
      exercises: [
        { id: 'hy_f_wu', name: 'Warm-up: Bodyweight Squats & Bridges', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 20, note: 'Open hips and ankles.' },
        { id: 'hy_f1', name: 'Squat / Goblet or Backpack Squat', sets: 3, repsLabel: '6–10', durationSec: 50, defaultRest: 120, note: 'Beginner: box/goblet squat with flat back.' },
        { id: 'hy_f2', name: 'Romanian Deadlift (RDL)', sets: 3, repsLabel: '8–12', durationSec: 50, defaultRest: 90, note: 'Soft knees, push hips back.' },
        { id: 'hy_f3', name: 'Reverse / Walking Lunges', sets: 2, repsLabel: '10 / side', durationSec: 60, defaultRest: 90, note: 'Beginner: bodyweight split squats.' },
        { id: 'hy_f4', name: 'Calf Raises', sets: 3, repsLabel: '15–20', durationSec: 45, defaultRest: 60, note: 'Full bottom stretch.' }
      ]
    },
    6: {
      title: 'The Grind (Long Run / Ruck)', subtitle: 'Aerobic durability • 45–90 min', isRest: false,
      exercises: [
        { id: 'hy_s_wu', name: 'Warm-up: Brisk Walk & Mobility', sets: 1, repsLabel: '5 min', durationSec: 300, defaultRest: 20, note: 'Ease into rhythm.' },
        { id: 'hy_s1', name: 'Zone 2 Long Run or Light Ruck', sets: 1, repsLabel: '60 min', durationSec: 3600, defaultRest: 60, note: 'Beginner: start with 5–10 kg pack or 30–40 min easy run.' }
      ]
    },
    0: { title: 'Pre-hab, Mobility & Rest', subtitle: 'Full recovery, stretching & hydration', isRest: true, exercises: [] }
  },
  running: {
    1: {
      title: 'Zone 2 Aerobic Base', subtitle: '30–60 min • 3:2 Breathing Pattern • Beginner-safe', isRest: false,
      exercises: [
        { id: 'rn_m_wu1', name: 'Warm-up: Ankling', sets: 2, repsLabel: '30 s', durationSec: 30, defaultRest: 15, note: 'Beginner: small ankle rocks. Build foot stiffness.' },
        { id: 'rn_m_wu2', name: 'Warm-up: Dribbles', sets: 2, repsLabel: '30 s', durationSec: 30, defaultRest: 15, note: 'Light, quick cadence under hips.' },
        { id: 'rn_m_main', name: 'Zone 2 Steady Run (or Run/Walk)', sets: 1, repsLabel: '30–40 min', durationSec: 2400, defaultRest: 60, note: 'Beginner: talk test OK. Use walk intervals if HR spikes.' }
      ]
    },
    2: {
      title: 'VO2 Max: Norwegian 4×4', subtitle: '90–95% Max HR • Scaled intervals for beginners', isRest: false,
      exercises: [
        { id: 'rn_t_wu', name: 'Warm-up: Easy Jog & Strides', sets: 1, repsLabel: '5 min', durationSec: 300, defaultRest: 30, note: 'Gradually elevate heart rate.' },
        { id: 'rn_t_main', name: '4×4 Intervals (Beginner: 4×2 min)', sets: 4, repsLabel: '4 min hard', durationSec: 240, defaultRest: 240, note: 'Hard effort with full recovery jog/walk between rounds.' }
      ]
    },
    3: {
      title: 'Speed Drills & Plyometrics', subtitle: 'Explosive turnover, stiffness & agility', isRest: false,
      exercises: [
        { id: 'rn_w1', name: 'Low Wall Sprints', sets: 3, repsLabel: '15 s', durationSec: 15, defaultRest: 30, note: 'Beginner: 10 s crisp knee drive.' },
        { id: 'rn_w2', name: 'High Knee Wall Sprints', sets: 3, repsLabel: '15 s', durationSec: 15, defaultRest: 30, note: 'Tall posture, braced core.' },
        { id: 'rn_w3', name: 'Fast Leg Cycle', sets: 2, repsLabel: '20 s / leg', durationSec: 40, defaultRest: 30, note: 'Snap foot down beneath hips.' },
        { id: 'rn_w4', name: 'Pogos', sets: 3, repsLabel: '10 reps', durationSec: 20, defaultRest: 45, note: 'Beginner: small hops, soft landing.' },
        { id: 'rn_w5', name: 'Drop Jumps', sets: 2, repsLabel: '5 reps', durationSec: 25, defaultRest: 60, note: 'Beginner: low curb/step or squat jumps.' },
        { id: 'rn_w6', name: 'Skater Jumps', sets: 3, repsLabel: '6 / side', durationSec: 30, defaultRest: 45, note: 'Lateral power & balance.' }
      ]
    },
    4: {
      title: 'Threshold / Tempo Run', subtitle: 'Comfortably hard • Lactate clearance', isRest: false,
      exercises: [
        { id: 'rn_th_wu', name: 'Warm-up: Easy Jog', sets: 1, repsLabel: '5 min', durationSec: 300, defaultRest: 30, note: 'Prepare legs for tempo.' },
        { id: 'rn_th_main', name: 'Threshold Blocks (Beginner: 3×5 min)', sets: 3, repsLabel: '8 min', durationSec: 480, defaultRest: 120, note: 'Controlled effort, sustainable across all sets.' }
      ]
    },
    5: {
      title: 'Speed Strength & Isometrics', subtitle: 'Tendon resilience & hamstring power', isRest: false,
      exercises: [
        { id: 'rn_f1', name: 'Sprinter Iso Hold', sets: 3, repsLabel: '5 s / side', durationSec: 20, defaultRest: 30, note: 'Maximal drive against wall/post.' },
        { id: 'rn_f2', name: 'Bent Knee Calf Hold', sets: 3, repsLabel: '45–60 s / leg', durationSec: 60, defaultRest: 30, note: 'Beginner: 30 s two-leg hold if needed.' },
        { id: 'rn_f3', name: 'Copenhagen Plank', sets: 3, repsLabel: '20–30 s / side', durationSec: 30, defaultRest: 30, note: 'Beginner: knee on bench.' },
        { id: 'rn_f4', name: 'Tibialis Raises', sets: 3, repsLabel: '16 reps', durationSec: 35, defaultRest: 45, note: 'Shin & ankle protection.' },
        { id: 'rn_f5', name: 'Nordic Hamstring Lowers', sets: 3, repsLabel: '5 reps', durationSec: 35, defaultRest: 90, note: 'Beginner: use hands to catch & push back.' }
      ]
    },
    6: {
      title: 'Long Run w/ Tempo Finish', subtitle: 'Aerobic endurance • Progressive finish', isRest: false,
      exercises: [
        { id: 'rn_sat_wu', name: 'Warm-up: Dynamic Leg Swings', sets: 1, repsLabel: '3 min', durationSec: 180, defaultRest: 20, note: 'Front-to-back and side-to-side.' },
        { id: 'rn_sat_main', name: 'Long Run (Zone 2 + optional finish)', sets: 1, repsLabel: '45–65 min', durationSec: 3900, defaultRest: 60, note: 'Beginner: keep entire run easy; skip tempo finish.' }
      ]
    },
    0: { title: 'Rest & CO2 Breathing', subtitle: 'Nasal recovery & gentle walking', isRest: true, exercises: [] }
  },
  calisthenics: {
    1: {
      title: 'Straight-Arm Push & Planche', subtitle: '90° Hold Ladder & Shoulder Conditioning', isRest: false,
      exercises: [
        { id: 'cal_m_wu1', name: 'Warm-up: Wrist Circles & Pulse Rocks', sets: 1, repsLabel: '90 s', durationSec: 90, defaultRest: 15, note: 'Essential wrist prep for all beginners.' },
        { id: 'cal_m1', name: 'Planche Lean / Current Ladder Hold', sets: 4, repsLabel: '15–20 s', durationSec: 20, defaultRest: 90, note: 'Beginner: plank lean with protraction.' },
        { id: 'cal_m2', name: 'Tuck Planche Hold', sets: 4, repsLabel: '10 s', durationSec: 15, defaultRest: 90, note: 'Beginner: support feet on low stool.' },
        { id: 'cal_m3', name: 'Chest Dips', sets: 3, repsLabel: '6–10 clean', durationSec: 40, defaultRest: 90, note: 'Beginner: parallel bar support holds.' },
        { id: 'cal_m4', name: 'Pseudo Planche Push-ups', sets: 3, repsLabel: '6–10', durationSec: 40, defaultRest: 90, note: 'Beginner: knee/incline lean push-ups.' }
      ]
    },
    2: {
      title: 'Pull & Core Compression', subtitle: 'Hollow-body pull-ups, L-sit & leg raises', isRest: false,
      exercises: [
        { id: 'cal_t_wu', name: 'Warm-up: Scapular Pulls', sets: 2, repsLabel: '10 reps', durationSec: 30, defaultRest: 20, note: 'Engage lats before pulling.' },
        { id: 'cal_t1', name: 'Hollow-Body Pull-ups', sets: 4, repsLabel: '3–10', durationSec: 40, defaultRest: 120, note: 'Beginner: negatives or banded pull-ups.' },
        { id: 'cal_t2', name: 'Hanging Clean Leg Raises', sets: 3, repsLabel: '8–12', durationSec: 40, defaultRest: 90, note: 'Beginner: hanging knee tucks.' },
        { id: 'cal_t3', name: 'L-Sit Hold (Floor or Parallettes)', sets: 4, repsLabel: '10–15 s', durationSec: 15, defaultRest: 60, note: 'Beginner: one-foot-supported tuck hold.' },
        { id: 'cal_t4', name: 'Seated Pike Compression Lifts', sets: 3, repsLabel: '10–12', durationSec: 35, defaultRest: 60, note: 'Hands beside knees, lift smoothly.' }
      ]
    },
    3: {
      title: 'Legs, Knees & Ankles', subtitle: 'Pistols, Reverse Nordics & Tibialis', isRest: false,
      exercises: [
        { id: 'cal_w1', name: 'Reverse Pistol Squats', sets: 3, repsLabel: '5–8 / leg', durationSec: 50, defaultRest: 90, note: 'Beginner: assisted box pistol squats.' },
        { id: 'cal_w2', name: 'Reverse Nordics', sets: 3, repsLabel: '5–8 reps', durationSec: 40, defaultRest: 90, note: 'Beginner: partial lean with hip hinge.' },
        { id: 'cal_w3', name: 'Bulgarian Isometric Hold', sets: 3, repsLabel: '20–30 s / leg', durationSec: 30, defaultRest: 45, note: 'Build quad endurance safely.' },
        { id: 'cal_w4', name: 'Tibialis Raises', sets: 3, repsLabel: '16 reps', durationSec: 35, defaultRest: 45, note: 'Back against wall, crisp dorsiflexion.' },
        { id: 'cal_w5', name: 'Soleus Calf Raises', sets: 3, repsLabel: '10–15 reps', durationSec: 35, defaultRest: 45, note: 'Bent-knee calf strength.' }
      ]
    },
    4: {
      title: 'Hand-Balancing & Vertical Press', subtitle: 'Handstand, Pike Float & Elbow Lever', isRest: false,
      exercises: [
        { id: 'cal_th_wu', name: 'Warm-up: Wrist Conditioning', sets: 1, repsLabel: '90 s', durationSec: 90, defaultRest: 15, note: 'Fingers, palms & dorsal stretch.' },
        { id: 'cal_th1', name: 'Chest-to-Wall Handstand Holds', sets: 4, repsLabel: '20–30 s', durationSec: 30, defaultRest: 75, note: 'Beginner: pike hold on box/couch.' },
        { id: 'cal_th2', name: 'Pike Float Attempts', sets: 4, repsLabel: '15 s', durationSec: 15, defaultRest: 75, note: 'Beginner: shift weight forward & back.' },
        { id: 'cal_th3', name: 'Elbow Lever Balance', sets: 4, repsLabel: '15 s', durationSec: 15, defaultRest: 60, note: 'Beginner: frog stand progression.' }
      ]
    },
    5: {
      title: 'Arms & Conditioning', subtitle: 'Chin-ups, curls & extensions', isRest: false,
      exercises: [
        { id: 'cal_f1', name: 'Strict Chin-ups', sets: 4, repsLabel: '4–10', durationSec: 40, defaultRest: 120, note: 'Beginner: negatives or assisted reps.' },
        { id: 'cal_f2', name: 'Close-Grip Push-ups / Bench', sets: 3, repsLabel: '10–15', durationSec: 40, defaultRest: 90, note: 'Elbows tucked.' },
        { id: 'cal_f3', name: 'Bodyweight Triceps Extensions', sets: 3, repsLabel: '10–12', durationSec: 40, defaultRest: 60, note: 'Full overhead stretch.' },
        { id: 'cal_f4', name: 'Hammer Curls', sets: 3, repsLabel: '12–15', durationSec: 40, defaultRest: 60, note: 'Controlled tempo.' }
      ]
    },
    6: {
      title: 'Skill Flow & Russian Kicks', subtitle: 'Dynamic control & agility', isRest: false,
      exercises: [
        { id: 'cal_s1', name: 'Basic Russian Kicks', sets: 3, repsLabel: '30 s', durationSec: 30, defaultRest: 30, note: 'Stay low, crisp extension.' },
        { id: 'cal_s2', name: 'Air Kicks', sets: 3, repsLabel: '25 s', durationSec: 25, defaultRest: 30, note: 'Explosive height.' },
        { id: 'cal_s3', name: 'Handstand Balance Practice', sets: 4, repsLabel: '30 s', durationSec: 30, defaultRest: 45, note: 'Fingertip balance corrections.' }
      ]
    },
    0: { title: 'Rest & Wrist/Shoulder Care', subtitle: 'Light decompression & recovery', isRest: true, exercises: [] }
  },
  fight: {
    1: {
      title: 'Footwork & Rhythm', subtitle: 'Bounce, pivots & side shifts • Beginner-friendly', isRest: false,
      exercises: [
        { id: 'fg_m1', name: 'Warm-up: Jump Rope', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Beginner: light bounce without rope.' },
        { id: 'fg_m2', name: 'Warm-up: Shadowboxing', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 30, note: 'Loose shoulders, smooth rhythm.' },
        { id: 'fg_m3', name: 'Boxers Bounces', sets: 3, repsLabel: '30 s', durationSec: 30, defaultRest: 15, note: 'Stay springy and balanced.' },
        { id: 'fg_m4', name: 'Pivot Switches', sets: 3, repsLabel: '30 s', durationSec: 30, defaultRest: 15, note: 'Sharp 90° angle changes.' },
        { id: 'fg_m5', name: 'Side Shifts', sets: 3, repsLabel: '30 s', durationSec: 30, defaultRest: 60, note: 'Keep guard high, feet never cross.' }
      ]
    },
    2: {
      title: 'Defense & Reflexes', subtitle: 'Slips, rolls & counters', isRest: false,
      exercises: [
        { id: 'fg_t1', name: 'Warm-up: Loose Arms & Neck', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Relax upper body.' },
        { id: 'fg_t2', name: 'Knee Touches (Defensive Reflex)', sets: 2, repsLabel: '30–50 reps', durationSec: 60, defaultRest: 45, note: 'Drop level fast, protect chin.' },
        { id: 'fg_t3', name: 'Roll + Hook Drill', sets: 2, repsLabel: '30–50 reps', durationSec: 75, defaultRest: 45, note: 'Eyes forward on roll.' },
        { id: 'fg_t4', name: 'Defensive Shadowboxing', sets: 3, repsLabel: '2 min', durationSec: 120, defaultRest: 60, note: 'Slip, pull, parry, counter.' }
      ]
    },
    3: {
      title: 'Fight Mobility & Fluidity', subtitle: 'Hip rotation, spine fluidity & flow', isRest: false,
      exercises: [
        { id: 'fg_w1', name: 'Hip Internal Rotation (90/90)', sets: 2, repsLabel: '45 s', durationSec: 45, defaultRest: 15, note: 'Controlled transitions.' },
        { id: 'fg_w2', name: 'Couch Stretch', sets: 2, repsLabel: '45 s / side', durationSec: 45, defaultRest: 15, note: 'Squeeze glute, tall torso.' },
        { id: 'fg_w3', name: "World's Greatest Stretch", sets: 2, repsLabel: '45 s', durationSec: 45, defaultRest: 15, note: 'Deep thoracic rotation.' },
        { id: 'fg_w4', name: 'Bretzel & Shinbox Flow', sets: 2, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Smooth hip transitions.' },
        { id: 'fg_w5', name: 'Single-Leg Squat & Rotate', sets: 2, repsLabel: '40 s', durationSec: 40, defaultRest: 20, note: 'Fluid balance.' },
        { id: 'fg_w6', name: 'X-Pattern Full Body Rotations', sets: 2, repsLabel: '45 s', durationSec: 45, defaultRest: 30, note: 'Connect hips to shoulders.' }
      ]
    },
    4: {
      title: 'Kicks & Rotational Power', subtitle: '5 Russian Kicks Variations & Hip Snap', isRest: false,
      exercises: [
        { id: 'fg_th1', name: 'Warm-up: Dynamic Leg Swings', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Open hamstrings & hips.' },
        { id: 'fg_th2', name: 'Basic Russian Kicks', sets: 3, repsLabel: '30 s', durationSec: 30, defaultRest: 30, note: 'Snap hips cleanly.' },
        { id: 'fg_th3', name: 'Air Kicks', sets: 3, repsLabel: '25 s', durationSec: 25, defaultRest: 30, note: 'Explosive lift.' },
        { id: 'fg_th4', name: 'Russian Kick Taps', sets: 3, repsLabel: '30 s', durationSec: 30, defaultRest: 30, note: 'Speed & precision.' },
        { id: 'fg_th5', name: 'Monkey Swings', sets: 3, repsLabel: '30 s', durationSec: 30, defaultRest: 30, note: 'Fluid ground-to-air.' },
        { id: 'fg_th6', name: 'Go Up and Down Kicks', sets: 3, repsLabel: '30 s', durationSec: 30, defaultRest: 45, note: 'High-low level change.' }
      ]
    },
    5: {
      title: 'Upper Plyos & Explosiveness', subtitle: 'Punch snap & ballistic power', isRest: false,
      exercises: [
        { id: 'fg_f1', name: 'Warm-up: Shadowboxing Speed', sets: 1, repsLabel: '90 s', durationSec: 90, defaultRest: 20, note: 'Fast crisp jabs & crosses.' },
        { id: 'fg_f2', name: 'Explosive Push-ups', sets: 4, repsLabel: '5–8', durationSec: 30, defaultRest: 90, note: 'Beginner: fast knee/incline push-ups.' },
        { id: 'fg_f3', name: 'Rotational Core Slams / Med Ball', sets: 3, repsLabel: '30 s', durationSec: 30, defaultRest: 60, note: 'Explosive hip drive.' },
        { id: 'fg_f4', name: 'Lateral Skaters', sets: 3, repsLabel: '30 s', durationSec: 30, defaultRest: 45, note: 'Stick each landing.' }
      ]
    },
    6: {
      title: 'Combat Conditioning', subtitle: 'High-output rounds & CO2 resilience', isRest: false,
      exercises: [
        { id: 'fg_s1', name: 'Tabata Shadowboxing (20s/10s)', sets: 8, repsLabel: '20 s all-out', durationSec: 20, defaultRest: 10, note: 'Beginner: 70–80% pace for first 4 rounds.' },
        { id: 'fg_s2', name: 'Fight Rounds', sets: 3, repsLabel: '2–3 min', durationSec: 180, defaultRest: 60, note: 'Combine footwork, defense & kicks.' }
      ]
    },
    0: { title: 'Active Recovery', subtitle: 'Light shadowboxing & deep stretching', isRest: true, exercises: [] }
  },
  stretch: {
    1: {
      title: 'Full-Body Decompression', subtitle: 'Posterior chain & spine mobility', isRest: false,
      exercises: [
        { id: 'st_m1', name: 'Supine Flexion & Extension', sets: 2, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Slow nasal breathing.' },
        { id: 'st_m2', name: 'Forward Fold', sets: 2, repsLabel: '45 s', durationSec: 45, defaultRest: 15, note: 'Beginner: bend knees softly.' },
        { id: 'st_m3', name: 'Downward Dog', sets: 2, repsLabel: '45 s', durationSec: 45, defaultRest: 15, note: 'Press heels gently toward floor.' },
        { id: 'st_m4', name: 'Happy Baby Pose', sets: 2, repsLabel: '45 s', durationSec: 45, defaultRest: 15, note: 'Open hips, lower back flat.' }
      ]
    },
    2: {
      title: 'Hip Flexors & Lunges', subtitle: 'Runner lunges & warrior flow', isRest: false,
      exercises: [
        { id: 'st_t1', name: 'Runner Lunges (Left)', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Sink hips gently.' },
        { id: 'st_t2', name: 'Runner Lunges (Right)', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Sink hips gently.' },
        { id: 'st_t3', name: 'Crescent Lunges', sets: 2, repsLabel: '45 s / side', durationSec: 45, defaultRest: 15, note: 'Reach tall through fingertips.' },
        { id: 'st_t4', name: 'Warrior II', sets: 2, repsLabel: '45 s / side', durationSec: 45, defaultRest: 15, note: 'Strong stance, open chest.' }
      ]
    },
    3: {
      title: 'Hamstrings & Inner Thighs', subtitle: 'Wide-leg fold & head-to-knee', isRest: false,
      exercises: [
        { id: 'st_w1', name: 'Wide Leg Forward Fold', sets: 2, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Hinge at hips.' },
        { id: 'st_w2', name: 'Head to Knee (Left)', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Lengthen spine on inhale.' },
        { id: 'st_w3', name: 'Head to Knee (Right)', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Lengthen spine on inhale.' },
        { id: 'st_w4', name: 'Triangle Pose', sets: 2, repsLabel: '45 s / side', durationSec: 45, defaultRest: 15, note: 'Stack shoulders cleanly.' }
      ]
    },
    4: {
      title: 'Chest, Shoulders & Backbends', subtitle: 'Reverse plank, Camel & Reverse Warrior', isRest: false,
      exercises: [
        { id: 'st_th1', name: 'Reverse Warrior', sets: 2, repsLabel: '45 s / side', durationSec: 45, defaultRest: 15, note: 'Open side ribs.' },
        { id: 'st_th2', name: 'Reverse Plank', sets: 2, repsLabel: '35 s', durationSec: 35, defaultRest: 20, note: 'Beginner: tabletop reverse bridge.' },
        { id: 'st_th3', name: 'Camel Pose', sets: 2, repsLabel: '40 s', durationSec: 40, defaultRest: 20, note: 'Beginner: hands on lower back.' },
        { id: 'st_th4', name: 'Supine Spine Decompression', sets: 2, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Gentle knees-to-chest.' }
      ]
    },
    5: {
      title: 'Lower-Back & Hip Reset', subtitle: 'Couch stretch, Happy Baby & Fold', isRest: false,
      exercises: [
        { id: 'st_f1', name: 'Couch Stretch (Left)', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Release tight quads.' },
        { id: 'st_f2', name: 'Couch Stretch (Right)', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Release tight quads.' },
        { id: 'st_f3', name: 'Happy Baby Pose', sets: 2, repsLabel: '60 s', durationSec: 60, defaultRest: 15, note: 'Breathe into lower back.' },
        { id: 'st_f4', name: 'Forward Fold', sets: 2, repsLabel: '45 s', durationSec: 45, defaultRest: 15, note: 'Soft knees if tight.' }
      ]
    },
    6: {
      title: 'Complete 12-Pose Flow', subtitle: 'Full-body flexibility maintenance', isRest: false,
      exercises: [
        { id: 'st_s1', name: 'Forward Fold', sets: 1, repsLabel: '45 s', durationSec: 45, defaultRest: 10, note: 'Smooth exhale.' },
        { id: 'st_s2', name: 'Downward Dog', sets: 1, repsLabel: '45 s', durationSec: 45, defaultRest: 10, note: 'Lengthen back.' },
        { id: 'st_s3', name: 'Runner Lunges', sets: 2, repsLabel: '40 s / side', durationSec: 40, defaultRest: 10, note: 'Open hips.' },
        { id: 'st_s4', name: 'Warrior II & Reverse Warrior', sets: 2, repsLabel: '40 s / side', durationSec: 40, defaultRest: 10, note: 'Flow smoothly.' },
        { id: 'st_s5', name: 'Wide Leg Forward Fold', sets: 1, repsLabel: '45 s', durationSec: 45, defaultRest: 10, note: 'Deep release.' },
        { id: 'st_s6', name: 'Camel Pose', sets: 1, repsLabel: '35 s', durationSec: 35, defaultRest: 15, note: 'Open front body.' },
        { id: 'st_s7', name: 'Happy Baby Pose', sets: 1, repsLabel: '60 s', durationSec: 60, defaultRest: 10, note: 'Finish calm.' }
      ]
    },
    0: { title: 'Gentle Breathing & Spine Care', subtitle: '10 min supine flexion & extension', isRest: true, exercises: [] }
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
  { id: 'cm1', label: '10s L-Sit (Hip Compression)' },
  { id: 'cm2', label: '10 Clean Hanging Leg Raises' },
  { id: 'cm3', label: 'Effortless Elbow Lever' },
  { id: 'cm4', label: '10s Tuck Planche' },
  { id: 'cm5', label: '10 Chest Dips' },
  { id: 'cm6', label: '10 Hollow-Body Pull-ups' },
  { id: 'cm7', label: 'Pike Float (Vertical Press)' },
  { id: 'cm8', label: 'Freestanding Handstand' }
];

export const PLANCHE_LEVELS = ['Lvl 1: Half Pseudo', 'Lvl 2: Full Pseudo', 'Lvl 3: Toe Taps', 'Lvl 4: Bent Knees', 'Lvl 5: Straddle', 'Lvl 6: 90° Hold'];

export const DEFAULT_RESOURCES = [
  { id: 'res1', title: 'Hybrid Weekly Structure', category: 'Hybrid', url: 'https://www.instagram.com/reel/DShTj7_ieNm/' },
  { id: 'res2', title: 'Run Knowledge & Form', category: 'Running', url: 'https://www.instagram.com/reel/DdH5mdeuoZy/' },
  { id: 'res3', title: 'Get Faster & 12-Step Plyos', category: 'Running', url: 'https://www.instagram.com/reel/DZkBZ-8vHuV/' },
  { id: 'res4', title: 'Calisthenics Full Body', category: 'Calisthenics', url: 'https://www.instagram.com/reel/DAPavTnPrbV/' },
  { id: 'res5', title: 'Fight Mobility & Fluidity', category: 'Fight', url: 'https://www.instagram.com/reel/DeZVyM50-77/' },
  { id: 'res6', title: 'Boxing Footwork Circuit', category: 'Fight', url: 'https://www.instagram.com/reel/C_a-PB-paLt/' },
  { id: 'res7', title: 'Back Pain & Decompression', category: 'Stretch', url: 'https://www.instagram.com/reel/DBCRvpyx9xr/' },
  { id: 'res8', title: 'Food Combos & Nutrients', category: 'Diet', url: 'https://www.instagram.com/p/DVQz67RCUGT/' }
];
