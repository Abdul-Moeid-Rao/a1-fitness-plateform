export const exerciseImages: Record<string, string> = {
  chest: "/images/exercises/chest.jpg",
  back: "/images/exercises/back.jpg",
  legs: "/images/exercises/legs.jpg",
  shoulders: "/images/exercises/shoulders.jpg",
  arms: "/images/exercises/arms.jpg",
  core: "/images/exercises/core.jpg",
};

export const articleCovers: Record<string, string> = {
  "ultimate-guide-to-building-muscle": "/images/blog/muscle-building.jpg",
  "how-to-lose-fat-without-losing-muscle": "/images/blog/fat-loss.jpg",
  "5-common-squat-mistakes": "/images/blog/squat.jpg",
  "protein-timing-myth": "/images/blog/protein.jpg",
  "beginner-workout-plan": "/images/blog/beginner.jpg",
  "hydration-and-performance": "/images/blog/hydration.jpg",
};

export const defaultExerciseImage = "/images/features/exercises.jpg";
export const defaultArticleCover = "/images/features/articles.jpg";

export function exerciseImage(muscleGroup?: string | null): string {
  return (muscleGroup && exerciseImages[muscleGroup]) || defaultExerciseImage;
}

export function articleCover(slug: string, coverUrl?: string | null): string {
  return coverUrl || articleCovers[slug] || defaultArticleCover;
}
