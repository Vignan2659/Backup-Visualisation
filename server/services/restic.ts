import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs';
import path from 'path';
import { config } from '../config';

const execAsync = promisify(exec);

class ResticService {
  private resticPath: string;
  private repository: string;
  private password: string;

  constructor() {
    this.resticPath = config.restic.binaryPath;
    this.repository = config.restic.repository;
    this.password = config.restic.password;
    
    console.log('ResticService initialized with repository:', this.repository);
  }

  private async executeCommand(command: string): Promise<{ stdout: string; stderr: string }> {
    // Always include the repository flag in the command
    const fullCommand = `${this.resticPath} -r "${this.repository}" ${command}`;
    const env = {
      ...process.env,
      RESTIC_PASSWORD: this.password,
    };

    console.log('Executing command:', fullCommand);
    
    try {
      const result = await execAsync(fullCommand, { env });
      console.log('Command output:', result.stdout);
      if (result.stderr) console.error('Command stderr:', result.stderr);
      return result;
    } catch (error: any) {
      console.error('Restic command failed:', error);
      const errorMessage = error.stderr || error.message;
      console.error('Error details:', errorMessage);
      throw new Error(`Restic command failed: ${errorMessage}`);
    }
  }

  async initRepository() {
    try {
      await this.executeCommand('init');
      return { success: true, message: 'Repository initialized successfully' };
    } catch (error: any) {
      if (error.message.includes('repository master key and config already initialized') || 
          error.message.includes('config file already exists')) {
        console.log('Repository already exists, continuing...');
        return { success: true, message: 'Repository already exists' };
      }
      console.error('Error initializing repository:', error);
      throw error;
    }
  }

  async createBackup(sourcePaths: string[], tags: string[] = []) {
    if (!sourcePaths || sourcePaths.length === 0) {
      throw new Error('No source paths provided for backup');
    }

    const tagArgs = tags.map(tag => `--tag ${tag}`).join(' ');
    const paths = sourcePaths.join(' ');
    
    const { stdout, stderr } = await this.executeCommand(`backup ${paths} ${tagArgs}`);
    
    return {
      success: !stderr,
      message: stderr || 'Backup completed successfully',
      output: stdout
    };
  }

  async listSnapshots() {
    const { stdout } = await this.executeCommand('snapshots --json');
    return JSON.parse(stdout);
  }

  async restoreSnapshot(snapshotId: string, targetPath: string) {
    if (!fs.existsSync(targetPath)) {
      await fs.promises.mkdir(targetPath, { recursive: true });
    }
    
    const { stdout, stderr } = await this.executeCommand(`restore ${snapshotId} --target ${targetPath}`);
    
    return {
      success: !stderr,
      message: stderr || `Restored to ${targetPath} successfully`,
      output: stdout
    };
  }

  async checkRepository() {
    const { stdout } = await this.executeCommand('check');
    return {
      success: true,
      message: 'Repository check completed',
      output: stdout
    };
  }

  async forgetOldSnapshots(keepDays: number = 30) {
    const { stdout, stderr } = await this.executeCommand(
      `forget --keep-daily ${keepDays} --prune`
    );
    
    return {
      success: !stderr,
      message: stderr || 'Old snapshots cleaned up successfully',
      output: stdout
    };
  }
}

export const resticService = new ResticService();
