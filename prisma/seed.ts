import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const exercises = [
  // ── Chest ──
  { slug: "barbell-bench-press", name: "Barbell Bench Press", muscleGroup: "chest", equipment: "barbell", difficulty: "intermediate", instructions: "Lie on a flat bench, grip the bar slightly wider than shoulder-width. Lower the bar to your mid-chest, then press it back up to full extension. Keep your feet flat on the floor and your shoulder blades pinched together throughout the movement." },
  { slug: "incline-dumbbell-press", name: "Incline Dumbbell Press", muscleGroup: "chest", equipment: "dumbbell", difficulty: "intermediate", instructions: "Set a bench to 30-45 degrees. Hold a dumbbell in each hand at shoulder level. Press the weights up until your arms are fully extended, then lower slowly. Focus on squeezing your upper chest at the top." },
  { slug: "push-up", name: "Push-Up", muscleGroup: "chest", equipment: "bodyweight", difficulty: "beginner", instructions: "Start in a plank position with hands slightly wider than shoulders. Lower your body until your chest nearly touches the floor, keeping your core tight and body in a straight line. Push back up to the starting position." },
  { slug: "cable-fly", name: "Cable Fly", muscleGroup: "chest", equipment: "cable", difficulty: "intermediate", instructions: "Set both pulleys at shoulder height. Grab a handle in each hand and step forward. With a slight bend in your elbows, bring your hands together in front of your chest in a wide arc. Slowly return to the start." },
  { slug: "dumbbell-pullover", name: "Dumbbell Pullover", muscleGroup: "chest", equipment: "dumbbell", difficulty: "intermediate", instructions: "Lie perpendicular on a bench with only your upper back supported. Hold a dumbbell with both hands above your chest. Lower it behind your head in an arc until you feel a stretch, then pull back over your chest." },
  { slug: "decline-bench-press", name: "Decline Bench Press", muscleGroup: "chest", equipment: "barbell", difficulty: "intermediate", instructions: "Lie on a decline bench with your feet secured. Grip the barbell slightly wider than shoulder-width. Lower to your lower chest, then press up. This targets the lower portion of your pectorals." },
  { slug: "chest-dip", name: "Chest Dip", muscleGroup: "chest", equipment: "bodyweight", difficulty: "intermediate", instructions: "Grip parallel bars and lean your torso forward about 30 degrees. Lower your body until your shoulders are below your elbows, then press back up. The forward lean emphasizes chest over triceps." },
  { slug: "machine-chest-press", name: "Machine Chest Press", muscleGroup: "chest", equipment: "machine", difficulty: "beginner", instructions: "Sit in the machine with your back flat against the pad. Grip the handles at chest level and press forward until your arms are extended. Slowly return to the starting position with control." },
  { slug: "svend-press", name: "Svend Press", muscleGroup: "chest", equipment: "bodyweight", difficulty: "beginner", instructions: "Press two weight plates together between your palms at chest height. Push the plates straight out in front of you while maintaining inward pressure. Slowly bring them back to your chest." },

  // ── Back ──
  { slug: "deadlift", name: "Deadlift", muscleGroup: "back", equipment: "barbell", difficulty: "advanced", instructions: "Stand with feet hip-width apart, bar over mid-foot. Hinge at the hips and grip the bar just outside your legs. Keep your back flat, drive through your heels, and stand up straight. Lower with control by pushing your hips back." },
  { slug: "pull-up", name: "Pull-Up", muscleGroup: "back", equipment: "bodyweight", difficulty: "intermediate", instructions: "Hang from a bar with an overhand grip, hands slightly wider than shoulders. Pull your body up until your chin clears the bar, squeezing your lats. Lower with control to full arm extension." },
  { slug: "bent-over-row", name: "Bent-Over Barbell Row", muscleGroup: "back", equipment: "barbell", difficulty: "intermediate", instructions: "Hinge at the hips with a flat back, holding a barbell with an overhand grip. Pull the bar to your lower chest, squeezing your shoulder blades together. Lower slowly and repeat." },
  { slug: "lat-pulldown", name: "Lat Pulldown", muscleGroup: "back", equipment: "cable", difficulty: "beginner", instructions: "Sit at the pulldown machine and grab the bar with a wide overhand grip. Pull the bar down to your upper chest, squeezing your lats. Slowly let the bar rise back to the starting position." },
  { slug: "seated-cable-row", name: "Seated Cable Row", muscleGroup: "back", equipment: "cable", difficulty: "beginner", instructions: "Sit at the cable row station with your feet on the platform. Grab the handle and pull it to your midsection, squeezing your shoulder blades together. Keep your torso upright throughout." },
  { slug: "single-arm-dumbbell-row", name: "Single-Arm Dumbbell Row", muscleGroup: "back", equipment: "dumbbell", difficulty: "beginner", instructions: "Place one knee and hand on a bench for support. Hold a dumbbell in your free hand, arm extended. Pull the dumbbell to your hip, keeping your elbow close to your body. Lower with control." },
  { slug: "t-bar-row", name: "T-Bar Row", muscleGroup: "back", equipment: "barbell", difficulty: "intermediate", instructions: "Straddle a T-bar row station or wedge a barbell in a corner. Bend at the hips with a flat back. Pull the weight to your chest, squeezing your back muscles at the top." },
  { slug: "face-pull", name: "Face Pull", muscleGroup: "back", equipment: "cable", difficulty: "beginner", instructions: "Set a rope attachment at upper-chest height on a cable machine. Pull the rope toward your face, separating your hands as you pull. Focus on external rotation and squeezing your rear delts and upper back." },
  { slug: "chin-up", name: "Chin-Up", muscleGroup: "back", equipment: "bodyweight", difficulty: "intermediate", instructions: "Hang from a bar with an underhand (supinated) grip, hands shoulder-width apart. Pull yourself up until your chin clears the bar. This variation emphasizes the biceps more than pull-ups." },

  // ── Legs ──
  { slug: "barbell-squat", name: "Barbell Back Squat", muscleGroup: "legs", equipment: "barbell", difficulty: "intermediate", instructions: "Place the bar on your upper traps, feet shoulder-width apart. Sit back and down until your thighs are parallel to the floor (or lower). Drive through your heels to stand back up, keeping your chest up and knees tracking over your toes." },
  { slug: "leg-press", name: "Leg Press", muscleGroup: "legs", equipment: "machine", difficulty: "beginner", instructions: "Sit in the leg press machine with your feet shoulder-width apart on the platform. Lower the weight until your knees are at 90 degrees, then press back up without locking your knees." },
  { slug: "romanian-deadlift", name: "Romanian Deadlift", muscleGroup: "legs", equipment: "barbell", difficulty: "intermediate", instructions: "Hold a barbell at hip level with an overhand grip. Push your hips back and lower the bar along your thighs until you feel a stretch in your hamstrings. Keep your back flat. Drive your hips forward to return to standing." },
  { slug: "walking-lunge", name: "Walking Lunge", muscleGroup: "legs", equipment: "bodyweight", difficulty: "beginner", instructions: "Step forward with one leg and lower your body until both knees are at 90 degrees. Push off your front foot and step forward with the other leg. Keep your torso upright throughout." },
  { slug: "bulgarian-split-squat", name: "Bulgarian Split Squat", muscleGroup: "legs", equipment: "dumbbell", difficulty: "intermediate", instructions: "Place your rear foot on a bench behind you. Hold dumbbells at your sides. Lower your body until your front thigh is parallel to the floor. Push through your front heel to return to the start." },
  { slug: "leg-curl", name: "Leg Curl", muscleGroup: "legs", equipment: "machine", difficulty: "beginner", instructions: "Lie face down on the leg curl machine with the pad behind your ankles. Curl your legs toward your glutes, squeezing your hamstrings. Lower slowly with control." },
  { slug: "leg-extension", name: "Leg Extension", muscleGroup: "legs", equipment: "machine", difficulty: "beginner", instructions: "Sit in the leg extension machine with the pad on your shins. Extend your legs until they are straight, squeezing your quads at the top. Lower slowly." },
  { slug: "goblet-squat", name: "Goblet Squat", muscleGroup: "legs", equipment: "dumbbell", difficulty: "beginner", instructions: "Hold a dumbbell vertically at your chest with both hands. Squat down until your thighs are parallel to the floor, keeping your chest up and elbows inside your knees. Push through your heels to stand." },
  { slug: "hip-thrust", name: "Barbell Hip Thrust", muscleGroup: "legs", equipment: "barbell", difficulty: "intermediate", instructions: "Sit with your upper back against a bench, barbell across your hips. Drive through your heels to lift your hips until your body forms a straight line from shoulders to knees. Squeeze your glutes at the top." },
  { slug: "calf-raise", name: "Standing Calf Raise", muscleGroup: "legs", equipment: "machine", difficulty: "beginner", instructions: "Stand on the calf raise platform with the balls of your feet on the edge. Rise up onto your toes as high as possible, then lower slowly below the platform level for a full stretch." },

  // ── Shoulders ──
  { slug: "overhead-press", name: "Barbell Overhead Press", muscleGroup: "shoulders", equipment: "barbell", difficulty: "intermediate", instructions: "Stand with feet shoulder-width apart, barbell at shoulder height. Press the bar overhead until your arms are fully extended. Keep your core tight and avoid arching your lower back. Lower with control." },
  { slug: "lateral-raise", name: "Dumbbell Lateral Raise", muscleGroup: "shoulders", equipment: "dumbbell", difficulty: "beginner", instructions: "Stand with dumbbells at your sides, palms facing in. Raise your arms out to the sides until they are parallel to the floor, keeping a slight bend in your elbows. Lower slowly." },
  { slug: "front-raise", name: "Dumbbell Front Raise", muscleGroup: "shoulders", equipment: "dumbbell", difficulty: "beginner", instructions: "Hold dumbbells in front of your thighs, palms facing you. Raise one or both arms forward to shoulder height, keeping a slight bend in your elbows. Lower with control." },
  { slug: "rear-delt-fly", name: "Rear Delt Fly", muscleGroup: "shoulders", equipment: "dumbbell", difficulty: "beginner", instructions: "Bend at the hips with a flat back, dumbbells hanging below you. Raise your arms out to the sides, squeezing your rear delts. Keep a slight bend in your elbows throughout." },
  { slug: "arnold-press", name: "Arnold Press", muscleGroup: "shoulders", equipment: "dumbbell", difficulty: "intermediate", instructions: "Start with dumbbells at shoulder height, palms facing you. As you press up, rotate your palms to face forward. Reverse the motion on the way down. This hits all three deltoid heads." },
  { slug: "upright-row", name: "Barbell Upright Row", muscleGroup: "shoulders", equipment: "barbell", difficulty: "intermediate", instructions: "Hold a barbell with an overhand grip, hands closer than shoulder-width. Pull the bar up to chin height, leading with your elbows. Lower slowly. Keep the bar close to your body." },
  { slug: "shrugs", name: "Barbell Shrugs", muscleGroup: "shoulders", equipment: "barbell", difficulty: "beginner", instructions: "Hold a barbell at arm's length with an overhand grip. Shrug your shoulders straight up toward your ears, squeezing your traps at the top. Lower slowly." },
  { slug: "pike-push-up", name: "Pike Push-Up", muscleGroup: "shoulders", equipment: "bodyweight", difficulty: "intermediate", instructions: "Start in a downward dog position. Bend your elbows to lower your head toward the floor, then press back up. This bodyweight exercise targets the shoulders similarly to an overhead press." },

  // ── Arms ──
  { slug: "barbell-curl", name: "Barbell Bicep Curl", muscleGroup: "arms", equipment: "barbell", difficulty: "beginner", instructions: "Stand with a barbell at arm's length, underhand grip. Curl the bar to shoulder height, keeping your elbows pinned to your sides. Lower slowly with control." },
  { slug: "hammer-curl", name: "Hammer Curl", muscleGroup: "arms", equipment: "dumbbell", difficulty: "beginner", instructions: "Hold dumbbells at your sides with a neutral (palms-facing-each-other) grip. Curl the weights up to shoulder height, keeping your elbows stationary. Lower slowly." },
  { slug: "tricep-pushdown", name: "Tricep Pushdown", muscleGroup: "arms", equipment: "cable", difficulty: "beginner", instructions: "Stand at a cable machine with a rope or bar attachment at chest height. Push the weight down until your arms are fully extended, keeping your elbows pinned to your sides. Return slowly." },
  { slug: "skull-crusher", name: "Skull Crusher", muscleGroup: "arms", equipment: "barbell", difficulty: "intermediate", instructions: "Lie on a bench holding an EZ bar above your chest. Bend only at the elbows to lower the bar toward your forehead, then extend back up. Keep your upper arms stationary." },
  { slug: "concentration-curl", name: "Concentration Curl", muscleGroup: "arms", equipment: "dumbbell", difficulty: "beginner", instructions: "Sit on a bench with your elbow braced against your inner thigh. Curl a dumbbell up to your shoulder, squeezing your bicep at the top. Lower slowly." },
  { slug: "overhead-tricep-extension", name: "Overhead Tricep Extension", muscleGroup: "arms", equipment: "dumbbell", difficulty: "beginner", instructions: "Hold a dumbbell overhead with both hands. Lower it behind your head by bending your elbows, then extend back up. Keep your upper arms close to your ears." },
  { slug: "preacher-curl", name: "Preacher Curl", muscleGroup: "arms", equipment: "barbell", difficulty: "intermediate", instructions: "Sit at a preacher curl bench with your arms on the pad. Curl the bar up, squeezing your biceps at the top. Lower slowly to full extension." },
  { slug: "diamond-push-up", name: "Diamond Push-Up", muscleGroup: "arms", equipment: "bodyweight", difficulty: "intermediate", instructions: "Place your hands close together under your chest, forming a diamond shape with your thumbs and index fingers. Perform a push-up, keeping your elbows close to your body. This targets the triceps." },

  // ── Core ──
  { slug: "plank", name: "Plank", muscleGroup: "core", equipment: "bodyweight", difficulty: "beginner", instructions: "Hold a push-up position with your forearms on the ground. Keep your body in a straight line from head to heels, engaging your core. Hold for the prescribed time." },
  { slug: "crunch", name: "Crunch", muscleGroup: "core", equipment: "bodyweight", difficulty: "beginner", instructions: "Lie on your back with knees bent and feet flat. Place your hands behind your head. Curl your upper body toward your knees, squeezing your abs. Lower slowly." },
  { slug: "russian-twist", name: "Russian Twist", muscleGroup: "core", equipment: "bodyweight", difficulty: "beginner", instructions: "Sit on the floor with knees bent, lean back slightly. Twist your torso to one side, then the other. Hold a weight for added resistance. Keep your core engaged throughout." },
  { slug: "hanging-leg-raise", name: "Hanging Leg Raise", muscleGroup: "core", equipment: "bodyweight", difficulty: "advanced", instructions: "Hang from a pull-up bar. Raise your legs until they are parallel to the floor (or higher), keeping them straight. Lower slowly with control. Avoid swinging." },
  { slug: "cable-crunch", name: "Cable Crunch", muscleGroup: "core", equipment: "cable", difficulty: "intermediate", instructions: "Kneel in front of a cable machine with a rope attachment behind your head. Crunch your torso down, bringing your elbows toward your knees. Squeeze your abs at the bottom." },
  { slug: "mountain-climbers", name: "Mountain Climbers", muscleGroup: "core", equipment: "bodyweight", difficulty: "beginner", instructions: "Start in a push-up position. Alternate driving your knees toward your chest in a running motion. Keep your hips level and core tight throughout." },
  { slug: "ab-wheel-rollout", name: "Ab Wheel Rollout", muscleGroup: "core", equipment: "bodyweight", difficulty: "advanced", instructions: "Kneel on the floor holding an ab wheel. Roll the wheel forward, extending your body as far as you can while keeping your core engaged. Pull back to the starting position." },
  { slug: "side-plank", name: "Side Plank", muscleGroup: "core", equipment: "bodyweight", difficulty: "beginner", instructions: "Lie on your side with your forearm on the ground. Lift your hips so your body forms a straight line. Hold, then switch sides. Keep your core and obliques engaged." },
  { slug: "bicycle-crunch", name: "Bicycle Crunch", muscleGroup: "core", equipment: "bodyweight", difficulty: "beginner", instructions: "Lie on your back with hands behind your head. Alternate bringing your elbow to the opposite knee in a pedaling motion. Keep your shoulder blades off the ground." },
  { slug: "dead-bug", name: "Dead Bug", muscleGroup: "core", equipment: "bodyweight", difficulty: "beginner", instructions: "Lie on your back with arms extended toward the ceiling and knees bent at 90 degrees. Slowly lower your opposite arm and leg toward the floor. Return and switch sides." },
];

async function main() {
  console.log("Seeding exercises...");

  for (const ex of exercises) {
    const withImage = {
      ...ex,
      imageUrl: `/images/exercises/${ex.muscleGroup}.jpg`,
    };
    await prisma.exercise.upsert({
      where: { slug: ex.slug },
      update: withImage,
      create: withImage,
    });
  }

  console.log(`Seeded ${exercises.length} exercises.`);

  // Seed admin user + articles
  const admin = await prisma.user.upsert({
    where: { email: "admin@pulsefit.com" },
    update: {},
    create: {
      email: "admin@pulsefit.com",
      name: "PulseFit Admin",
      role: "ADMIN",
      emailVerified: true,
    },
  });

  const articles = [
    {
      slug: "ultimate-guide-to-building-muscle",
      title: "The Ultimate Guide to Building Muscle",
      excerpt: "Everything you need to know about hypertrophy, from training volume to protein intake.",
      coverUrl: "/images/blog/muscle-building.jpg",
      content: "Building muscle requires a combination of progressive overload, adequate nutrition, and recovery.\n\n**Progressive Overload**\n\nThe foundation of muscle growth is progressively challenging your muscles. This means gradually increasing the weight, reps, or sets over time. Aim to add 2.5kg to your lifts every 1-2 weeks.\n\n**Nutrition**\n\nYou need a caloric surplus of 250-500 calories above your TDEE to build muscle efficiently. Prioritize protein at 1.6-2.2g per kg of body weight. Spread your intake across 4-5 meals.\n\n**Recovery**\n\nMuscles grow during rest, not during training. Aim for 7-9 hours of sleep per night and allow 48 hours between training the same muscle group.\n\n**Training Split**\n\nA push/pull/legs split or upper/lower split works well for most people. Train each muscle group 2x per week for optimal growth.",
      published: true,
      authorId: admin.id,
    },
    {
      slug: "how-to-lose-fat-without-losing-muscle",
      title: "How to Lose Fat Without Losing Muscle",
      excerpt: "The science-backed approach to cutting while preserving your hard-earned gains.",
      coverUrl: "/images/blog/fat-loss.jpg",
      content: "Losing fat while preserving muscle is the holy grail of body composition. Here's how to do it right.\n\n**Moderate Deficit**\n\nDon't crash diet. A deficit of 300-500 calories below your TDEE is optimal. Larger deficits lead to muscle loss.\n\n**High Protein**\n\nIncrease your protein to 2.0-2.4g per kg of body weight during a cut. This is the single most important factor for muscle preservation.\n\n**Keep Lifting Heavy**\n\nDon't switch to light weights and high reps. Maintain your training intensity to signal your body to keep the muscle.\n\n**Prioritize Sleep**\n\nPoor sleep increases cortisol and decreases testosterone, both of which promote muscle loss during a deficit.",
      published: true,
      authorId: admin.id,
    },
    {
      slug: "5-common-squat-mistakes",
      title: "5 Common Squat Mistakes (And How to Fix Them)",
      excerpt: "Avoid these errors to squat deeper, heavier, and pain-free.",
      coverUrl: "/images/blog/squat.jpg",
      content: "The squat is the king of exercises, but only if done correctly. Here are the 5 most common mistakes.\n\n**1. Knees Caving In**\n\nPush your knees out throughout the movement. Strengthen your glutes and hip abductors with band work.\n\n**2. Not Going Deep Enough**\n\nAim for at least parallel (hip crease below knee). Work on ankle and hip mobility if you can't reach depth.\n\n**3. Rounding the Lower Back**\n\nBrace your core before descending. If your back rounds at the bottom, reduce the weight and work on core strength.\n\n**4. Heels Rising**\n\nThis usually indicates poor ankle mobility. Stretch your calves and try heel-elevated squat shoes.\n\n**5. Looking Up**\n\nKeep your neck neutral by looking at a point on the floor about 2 meters in front of you.",
      published: true,
      authorId: admin.id,
    },
    {
      slug: "protein-timing-myth",
      title: "The Protein Timing Myth: What Science Actually Says",
      excerpt: "Is the anabolic window real? Here's what the research shows about protein timing.",
      coverUrl: "/images/blog/protein.jpg",
      content: "For years, gym-goers have rushed to drink a protein shake within 30 minutes of their workout. But is the 'anabolic window' real?\n\n**The Research**\n\nA 2013 meta-analysis by Schoenfeld et al. found that total daily protein intake matters far more than timing. The anabolic window is more like a barn door — it stays open for 4-6 hours around your workout.\n\n**What Actually Matters**\n\n1. Total daily protein: 1.6-2.2g/kg\n2. Protein distribution: 3-5 meals with 20-40g each\n3. Pre-sleep protein: 30-40g casein before bed can enhance overnight recovery\n\n**Bottom Line**\n\nDon't stress about chugging a shake in the locker room. Focus on hitting your daily protein target consistently.",
      published: true,
      authorId: admin.id,
    },
    {
      slug: "beginner-workout-plan",
      title: "The Perfect Beginner Workout Plan (First 12 Weeks)",
      excerpt: "A simple, effective 3-day program for anyone starting their fitness journey.",
      coverUrl: "/images/blog/beginner.jpg",
      content: "Starting your fitness journey can be overwhelming. This simple 3-day full-body plan will build a solid foundation.\n\n**Day 1 & 3 & 5 (Mon/Wed/Fri)**\n\n1. Goblet Squat — 3 sets of 10\n2. Push-Ups — 3 sets of 8-12\n3. Single-Arm Dumbbell Row — 3 sets of 10 each\n4. Dumbbell Lateral Raise — 3 sets of 12\n5. Plank — 3 sets of 30 seconds\n\n**Progression**\n\nWeek 1-4: Learn the movements, use light weight\nWeek 5-8: Increase weight by 2.5kg when you hit 12 reps\nWeek 9-12: Add a 4th set to each exercise\n\n**Tips**\n\n- Rest 60-90 seconds between sets\n- Focus on form over weight\n- Stay consistent — 12 weeks is enough to see real change",
      published: true,
      authorId: admin.id,
    },
    {
      slug: "hydration-and-performance",
      title: "How Hydration Affects Your Workout Performance",
      excerpt: "Even mild dehydration can significantly impair strength and endurance. Here's what you need to know.",
      coverUrl: "/images/blog/hydration.jpg",
      content: "Water makes up about 60% of your body weight and plays a critical role in every bodily function, including exercise performance.\n\n**The Impact of Dehydration**\n\nJust 2% dehydration can reduce strength by 10% and endurance by 20%. It also impairs focus, coordination, and recovery.\n\n**How Much Do You Need?**\n\nA general guideline is 35ml per kg of body weight per day, plus an additional 500-1000ml for every hour of exercise. Use our Water Intake Calculator for a personalized recommendation.\n\n**Signs You're Dehydrated**\n\n- Dark yellow urine\n- Headache during exercise\n- Unusual fatigue\n- Muscle cramps\n\n**Tips**\n\n- Start your workout hydrated\n- Sip water throughout your session\n- Add electrolytes for sessions over 60 minutes",
      published: true,
      authorId: admin.id,
    },
  ];

  for (const article of articles) {
    await prisma.article.upsert({
      where: { slug: article.slug },
      update: article,
      create: article,
    });
  }

  console.log(`Seeded ${articles.length} articles.`);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
