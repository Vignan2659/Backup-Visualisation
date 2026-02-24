import { Router } from 'express';
import { resticService } from '../services/restic';

export const backupRouter = Router();

// Initialize repository
backupRouter.post('/init', async (req, res) => {
  try {
    const result = await resticService.initRepository();
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Create backup
backupRouter.post('/create', async (req, res) => {
  try {
    const { paths, tags } = req.body;
    if (!paths || !Array.isArray(paths) || paths.length === 0) {
      return res.status(400).json({ error: 'At least one path is required' });
    }
    
    const result = await resticService.createBackup(paths, tags || []);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// List snapshots
backupRouter.get('/snapshots', async (req, res) => {
  try {
    const snapshots = await resticService.listSnapshots();
    res.json({ snapshots });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Restore snapshot
backupRouter.post('/restore/:snapshotId', async (req, res) => {
  try {
    const { snapshotId } = req.params;
    const { targetPath } = req.body;
    
    if (!targetPath) {
      return res.status(400).json({ error: 'Target path is required' });
    }
    
    const result = await resticService.restoreSnapshot(snapshotId, targetPath);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Check repository
backupRouter.get('/check', async (req, res) => {
  try {
    const result = await resticService.checkRepository();
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Clean up old snapshots
backupRouter.post('/cleanup', async (req, res) => {
  try {
    const { keepDays } = req.body;
    const result = await resticService.forgetOldSnapshots(keepDays || 30);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});
