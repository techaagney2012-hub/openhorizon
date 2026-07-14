import * as fs from 'fs/promises';
import * as path from 'path';
import { glob } from 'glob';
import ignore from 'ignore';
import winston from 'winston';
import { createHash } from 'crypto';

const logger = winston.createLogger({
  level: 'info',
  transports: [new winston.transports.Console()],
});

export interface FileInfo {
  path: string;
  name: string;
  type: 'file' | 'directory';
  size?: number;
  modified?: Date;
  language?: string;
}

export class FileService {
  private static instance: FileService;
  private workspacePath: string = '/';
  private ig: any;

  private constructor() {}

  static getInstance(): FileService {
    if (!FileService.instance) {
      FileService.instance = new FileService();
    }
    return FileService.instance;
  }

  initialize(workspacePath: string): void {
    this.workspacePath = workspacePath;
    this.ig = ignore();
    this.loadIgnoreFiles();
    logger.info(`File service initialized with workspace: ${workspacePath}`);
  }

  private async loadIgnoreFiles(): Promise<void> {
    try {
      const gitignorePath = path.join(this.workspacePath, '.gitignore');
      const content = await fs.readFile(gitignorePath, 'utf-8');
      this.ig.add(content);
      logger.info('Loaded .gitignore patterns');
    } catch (error) {
      // No .gitignore file, continue without it
    }
  }

  async readDirectory(dirPath: string): Promise<FileInfo[]> {
    const fullPath = path.join(this.workspacePath, dirPath);
    
    try {
      const entries = await fs.readdir(fullPath, { withFileTypes: true });
      const files: FileInfo[] = [];

      for (const entry of entries) {
        if (this.ig.ignores(entry.name)) continue;

        const filePath = path.join(dirPath, entry.name);
        const stat = await fs.stat(path.join(fullPath, entry.name));

        files.push({
          path: filePath,
          name: entry.name,
          type: entry.isDirectory() ? 'directory' : 'file',
          size: entry.isFile() ? stat.size : undefined,
          modified: entry.isFile() ? stat.mtime : undefined,
          language: entry.isFile() ? this.getLanguageFromExtension(entry.name) : undefined,
        });
      }

      // Sort directories first, then files
      files.sort((a, b) => {
        if (a.type === b.type) return a.name.localeCompare(b.name);
        return a.type === 'directory' ? -1 : 1;
      });

      return files;
    } catch (error) {
      logger.error(`Error reading directory ${dirPath}:`, error);
      throw error;
    }
  }

  async readFile(filePath: string): Promise<string> {
    const fullPath = path.join(this.workspacePath, filePath);
    
    try {
      const content = await fs.readFile(fullPath, 'utf-8');
      return content;
    } catch (error) {
      logger.error(`Error reading file ${filePath}:`, error);
      throw error;
    }
  }

  async writeFile(filePath: string, content: string): Promise<void> {
    const fullPath = path.join(this.workspacePath, filePath);
    
    try {
      // Ensure directory exists
      await fs.mkdir(path.dirname(fullPath), { recursive: true });
      await fs.writeFile(fullPath, content, 'utf-8');
      logger.info(`File written: ${filePath}`);
    } catch (error) {
      logger.error(`Error writing file ${filePath}:`, error);
      throw error;
    }
  }

  async deleteFile(filePath: string): Promise<void> {
    const fullPath = path.join(this.workspacePath, filePath);
    
    try {
      await fs.unlink(fullPath);
      logger.info(`File deleted: ${filePath}`);
    } catch (error) {
      logger.error(`Error deleting file ${filePath}:`, error);
      throw error;
    }
  }

  async renameFile(oldPath: string, newPath: string): Promise<void> {
    const oldFullPath = path.join(this.workspacePath, oldPath);
    const newFullPath = path.join(this.workspacePath, newPath);
    
    try {
      await fs.rename(oldFullPath, newFullPath);
      logger.info(`File renamed: ${oldPath} -> ${newPath}`);
    } catch (error) {
      logger.error(`Error renaming file:`, error);
      throw error;
    }
  }

  async searchFiles(pattern: string, baseDir: string = ''): Promise<string[]> {
    const searchPath = path.join(this.workspacePath, baseDir);
    
    try {
      const files = await glob(pattern, {
        cwd: searchPath,
        nodir: true,
        ignore: ['**/node_modules/**', '**/.git/**', '**/__pycache__/**'],
      });
      return files;
    } catch (error) {
      logger.error(`Error searching files:`, error);
      throw error;
    }
  }

  async getContentHash(filePath: string): Promise<string> {
    const content = await this.readFile(filePath);
    return createHash('sha256').update(content).digest('hex');
  }

  getLanguageFromExtension(filename: string): string {
    const ext = filename.split('.').pop()?.toLowerCase();
    const languageMap: Record<string, string> = {
      js: 'javascript',
      jsx: 'javascript',
      ts: 'typescript',
      tsx: 'typescript',
      py: 'python',
      rb: 'ruby',
      java: 'java',
      c: 'c',
      cpp: 'cpp',
      h: 'c',
      hpp: 'cpp',
      rs: 'rust',
      go: 'go',
      php: 'php',
      cs: 'csharp',
      html: 'html',
      css: 'css',
      scss: 'scss',
      json: 'json',
      md: 'markdown',
      yaml: 'yaml',
      yml: 'yaml',
      xml: 'xml',
      sql: 'sql',
      sh: 'shell',
      bash: 'shell',
      lua: 'lua',
      r: 'r',
      m: 'matlab',
      kt: 'kotlin',
      swift: 'swift',
      dart: 'dart',
    };
    return languageMap[ext || ''] || 'plaintext';
  }

  async getWorkspaceTree(): Promise<FileInfo[]> {
    return this.readDirectory('');
  }
}
