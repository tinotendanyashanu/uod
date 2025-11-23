type DigestJob = {
  type: 'document-digest';
  projectId: string;
  documentId: string;
};

export async function enqueueDigestJob(job: DigestJob) {
  // In production we would enqueue this via a real queue (e.g., QStash, Upstash, or a cron worker)
  console.log('Enqueue digest job', job);
}
