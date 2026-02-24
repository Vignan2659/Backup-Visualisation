import { apiRequest } from '@/lib/queryClient';

export interface Snapshot {
  time: string;
  tree: string;
  paths: string[];
  hostname: string;
  username: string;
  id: string;
  short_id: string;
  tags: string[];
  summary?: {
    backup_start: string;
    backup_end: string;
    files_new: number;
    files_changed: number;
    files_unmodified: number;
    dirs_new: number;
    dirs_changed: number;
    dirs_unmodified: number;
    data_blobs: number;
    tree_blobs: number;
    data_added: number;
    data_added_packed: number;
    total_files_processed: number;
    total_bytes_processed: number;
  };
}

export const backupService = {
  // Initialize repository
  async initRepository() {
    const response = await apiRequest('POST', '/backup/init');
    return response.json();
  },

  // Create a new backup
  async createBackup(paths: string[], tags: string[] = []) {
    const response = await apiRequest('POST', '/backup/create', { paths, tags });
    return response.json();
  },

  // List all snapshots
  async listSnapshots(): Promise<Snapshot[]> {
    const response = await apiRequest('GET', '/backup/snapshots');
    const data = await response.json();
    return data.snapshots || [];
  },

  // Restore a snapshot
  async restoreSnapshot(snapshotId: string, targetPath: string) {
    const response = await apiRequest('POST', `/backup/restore/${snapshotId}`, { targetPath });
    return response.json();
  },

  // Check repository integrity
  async checkRepository() {
    const response = await apiRequest('GET', '/backup/check');
    return response.json();
  },

  // Clean up old snapshots
  async cleanupOldSnapshots(keepDays: number = 30) {
    const response = await apiRequest('POST', '/backup/cleanup', { keepDays });
    return response.json();
  },

  // Get repository status
  async getStatus() {
    try {
      const [snapshots, checkResult] = await Promise.all([
        this.listSnapshots(),
        this.checkRepository(),
      ]);

      return {
        initialized: true,
        snapshots: snapshots,
        lastBackup: snapshots.length > 0 ? snapshots[0].time : null,
        totalBackups: snapshots.length,
        repositoryStatus: checkResult,
      };
    } catch (error) {
      console.error('Error getting backup status:', error);
      return {
        initialized: false,
        error: 'Failed to connect to backup repository',
      };
    }
  },
};
