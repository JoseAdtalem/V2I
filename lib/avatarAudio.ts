import { VOICE_REVIEWER_JOURNEYS } from "./voiceReviewerJourneys";

const nodeAudioMap = new Map<string, string[]>();

for (const journey of VOICE_REVIEWER_JOURNEYS) {
  for (const step of journey.steps) {
    if (!step.conversationNodeId) continue;
    if (nodeAudioMap.has(step.conversationNodeId)) continue;
    const clips = [step.audioUrl, step.audioUrl2, step.audioUrl3].filter(
      (url): url is string => Boolean(url),
    );
    if (clips.length > 0) {
      nodeAudioMap.set(step.conversationNodeId, clips);
    }
  }
}

export function getAvatarAudioForNode(nodeId: string): string[] {
  return nodeAudioMap.get(nodeId) ?? [];
}
