import { ActivityItem } from "@/types/activity";
import { getStoreActivity } from "@/data/store";

export async function getActivity(limit: number = 10): Promise<ActivityItem[]> {
  const activities = getStoreActivity();
  return activities.slice(0, limit);
}
