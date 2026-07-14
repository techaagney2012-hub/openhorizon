import { exec } from 'child_process';
import { promisify } from 'util';
import winston from 'winston';

const execAsync = promisify(exec);
const logger = winston.createLogger({
  level: 'info',
  transports: [new winston.transports.Console()],
});

export interface GitStatus {
  branch: string;
  modified: string[];
  added: string[];
  deleted: string[];
  untracked: string[];
  ahead: number;
  behind: number;
}

export interface Commit {
  hash: string;
  message: string;
  author: string;
  date: Date;
}

export class GitService {
  private static instance: GitService;
  private workspacePath: string = '';

  private constructor() {}

  static getInstance(): GitService {
    if (!GitService.instance) {
      GitService.instance = new GitService();
    }
    return GitService.instance;
  }

  initialize(workspacePath?: string): void {
    if (workspacePath) {
      this.workspacePath = workspacePath;
    }
  }

  setWorkspace(path: string): void {
    this.workspacePath = path;
  }

  async isGitRepo(): Promise<boolean> {
    try {
      await this.exec('git rev-parse --is-inside-work-tree');
      return true;
    } catch {
      return false;
    }
  }

  async getStatus(): Promise<GitStatus | null> {
    if (!(await this.isGitRepo())) return null;

    const [branchResult, statusResult] = await Promise.all([
      this.exec('git rev-parse --abbrev-ref HEAD'),
      this.exec('git status --porcelain'),
    ]);

    const modified: string[] = [];
    const added: string[] = [];
    const deleted: string[] = [];
    const untracked: string[] = [];

    statusResult.stdout.split('\n').forEach((line) => {
      if (!line.trim()) return;
      const status = line.slice(0, 2);
      const file = line.slice(3);
      
      if (status[0] === 'M') modified.push(file);
      if (status[0] === 'A') added.push(file);
      if (status[0] === 'D') deleted.push(file);
      if (status[0] === '?') untracked.push(file);
    });

    return {
      branch: branchResult.stdout.trim(),
      modified,
      added,
      deleted,
      untracked,
      ahead: 0,
      behind: 0,
    };
  }

  async commit(message: string): Promise<string> {
    const result = await this.exec(`git commit -m "${message}"`);
    return result.stdout;
  }

  async push(): Promise<string> {
    const result = await this.exec('git push');
    return result.stdout;
  }

  async pull(): Promise<string> {
    const result = await this.exec('git pull');
    return result.stdout;
  }

  async createBranch(name: string): Promise<void> {
    await this.exec(`git checkout -b ${name}`);
  }

  async checkout(branch: string): Promise<void> {
    await this.exec(`git checkout ${branch}`);
  }

  async getLog(limit: number = 10): Promise<Commit[]> {
    const result = await this.exec(`git log -${limit} --format="%H|%an|%ad|%s"`);
    return result.stdout.split('\n').filter(Boolean).map((line) => {
      const [hash, author, date, message] = line.split('|');
      return { hash, author, date: new Date(date), message };
    });
  }

  private async exec(command: string, cwd?: string): Promise<{ stdout: string; stderr: string }> {
    return execAsync(command, { cwd: cwd || this.workspacePath });
  }
}
