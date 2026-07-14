import * as pty from 'node-pty';
import { EventEmitter } from 'events';
import winston from 'winston';
import { config } from '../config';

const logger = winston.createLogger({
  level: 'info',
  transports: [new winston.transports.Console()],
});

export interface TerminalSession {
  id: string;
  shell: pty.IPty;
  cwd: string;
  createdAt: Date;
}

export class TerminalService extends EventEmitter {
  private static instance: TerminalService;
  private sessions: Map<string, TerminalSession> = new Map();
  private isInitialized: boolean = false;

  private constructor() {
    super();
  }

  static getInstance(): TerminalService {
    if (!TerminalService.instance) {
      TerminalService.instance = new TerminalService();
    }
    return TerminalService.instance;
  }

  initialize(): void {
    this.isInitialized = true;
    logger.info('Terminal service initialized');
  }

  createSession(id: string, cwd?: string): TerminalSession {
    const workingDir = cwd || config.workspacePath;
    const shell = process.platform === 'win32' ? 'powershell.exe' : 'bash';
    
    const ptyProcess = pty.spawn(shell, [], {
      name: 'xterm-color',
      cols: 80,
      rows: 30,
      cwd: workingDir,
      env: process.env as { [key: string]: string },
    });

    const session: TerminalSession = {
      id,
      shell: ptyProcess,
      cwd: workingDir,
      createdAt: new Date(),
    };

    this.sessions.set(id, session);

    // Handle output
    ptyProcess.onData((data) => {
      this.emit('output', { sessionId: id, data });
    });

    // Handle exit
    ptyProcess.onExit(({ exitCode }) => {
      this.emit('exit', { sessionId: id, exitCode });
      this.sessions.delete(id);
    });

    logger.info(`Terminal session created: ${id}`);
    return session;
  }

  getSession(id: string): TerminalSession | undefined {
    return this.sessions.get(id);
  }

  writeToSession(id: string, data: string): void {
    const session = this.sessions.get(id);
    if (session) {
      session.shell.write(data);
    } else {
      throw new Error(`Terminal session ${id} not found`);
    }
  }

  resizeSession(id: string, cols: number, rows: number): void {
    const session = this.sessions.get(id);
    if (session) {
      session.shell.resize(cols, rows);
    }
  }

  closeSession(id: string): void {
    const session = this.sessions.get(id);
    if (session) {
      session.shell.kill();
      this.sessions.delete(id);
      logger.info(`Terminal session closed: ${id}`);
    }
  }

  executeCommand(cwd: string, command: string): Promise<{ output: string; exitCode: number }> {
    return new Promise((resolve, reject) => {
      const shell = process.platform === 'win32' ? 'powershell.exe' : 'bash';
      let output = '';
      
      const args = process.platform === 'win32' 
        ? ['-Command', command] 
        : ['-c', command];

      const ptyProcess = pty.spawn(shell, args, {
        name: 'xterm-color',
        cols: 80,
        rows: 30,
        cwd,
        env: process.env as { [key: string]: string },
      });

      ptyProcess.onData((data) => {
        output += data;
      });

      ptyProcess.onExit(({ exitCode }) => {
        resolve({ output, exitCode: exitCode || 0 });
      });

      // Timeout after 60 seconds
      setTimeout(() => {
        ptyProcess.kill();
        reject(new Error('Command execution timeout'));
      }, 60000);
    });
  }

  getAllSessions(): TerminalSession[] {
    return Array.from(this.sessions.values());
  }

  shutdown(): void {
    for (const [id, session] of this.sessions) {
      session.shell.kill();
    }
    this.sessions.clear();
    logger.info('Terminal service shutdown complete');
  }
}
