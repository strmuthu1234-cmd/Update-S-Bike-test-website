import trainers from '@/data/trainers.json';

// Resolves a trainer/expert record by stable ID. Returns null (never throws)
// if the ID is missing, so a bad ID never crashes a page.
export function getTrainer(trainerId) {
  return trainers[trainerId] || null;
}
