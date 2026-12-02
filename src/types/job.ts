export type JobName = "confluenceUpdateNotifyJob" | "confluenceCreateNotifyJob";

export interface JobExecutionRule {
  name: string;
  description?: string;
  executableConditions: JobExecutableCondition[];
}

export interface JobExecutableCondition {
  allowedDays: number[]; // 0: 日曜, 1: 月曜 ... 6: 土曜
  startHour: number; // 例: 8
  endHour: number; // 例: 19（19:00）
}

export type JobDataFileName =
  | "confluence-update-notify-job.json"
  | "confluence-create-notify-job.json";

export type ClientKey = "update-notify" | "create-notify";

export type JobData = JobDataForUpdateJob;
export interface JobDataBase {
  timestamp: string;
}

export type JobDataForUpdateJob = JobDataBase;

// JobData型かどうかを判定するType Guard関数
// biome-ignore lint/suspicious/noExplicitAny: JSONパース結果の型が不定のため
export function isJobData(data: any): data is JobData {
  return typeof data === "object" && data !== null && typeof data.timestamp === "string";
}
