#!/usr/bin/env node
/**
 * skylily-prompt v1.0.0
 * Interactive CLI prompts
 */

import * as readline from 'readline';

const c = { reset: '\x1b[0m', cyan: '\x1b[36m', green: '\x1b[32m', yellow: '\x1b[33m', magenta: '\x1b[35m', dim: '\x1b[2m' };

async function input(question: string, defaultVal?: string): Promise<string> {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  const def = defaultVal ? ` ${c.dim}(${defaultVal})${c.reset}` : '';
  
  return new Promise(resolve => {
    rl.question(`${c.cyan}?${c.reset} ${question}${def}: `, answer => {
      rl.close();
      resolve(answer || defaultVal || '');
    });
  });
}

async function confirm(question: string, defaultVal = false): Promise<boolean> {
  const hint = defaultVal ? 'Y/n' : 'y/N';
  const answer = await input(`${question} ${c.dim}(${hint})${c.reset}`);
  if (!answer) return defaultVal;
  return answer.toLowerCase().startsWith('y');
}

async function select(question: string, options: string[]): Promise<string> {
  console.log(`\n${c.cyan}?${c.reset} ${question}\n`);
  options.forEach((opt, i) => console.log(`  ${c.cyan}${i + 1}.${c.reset} ${opt}`));
  const answer = await input('\nChoice', '1');
  const idx = parseInt(answer) - 1;
  return options[idx] || options[0];
}

export { input, confirm, select };

// CLI
if (process.argv[1]?.includes('sky-prompt')) {
  const args = process.argv.slice(2);
  
  if (args.includes('--version') || args.includes('-V')) {
    console.log('sky-prompt v1.0.0');
    process.exit(0);
  }
  
  if (args.includes('--help') || args.includes('-h') || args.length === 0) {
    console.log(`\n${c.magenta}? sky-prompt${c.reset}\n\nUsage:\n  sky-prompt input "Name?"\n  sky-prompt confirm "Continue?"\n  sky-prompt select "Pick:" "Option 1" "Option 2"\n\nLibrary:\n  import { input, confirm, select } from 'skylily-prompt';\n`);
    process.exit(0);
  }
  
  (async () => {
    const cmd = args[0];
    if (cmd === 'input') {
      const result = await input(args[1] || 'Input');
      console.log(`\n${c.green}→${c.reset} ${result}`);
    } else if (cmd === 'confirm') {
      const result = await confirm(args[1] || 'Confirm?');
      console.log(`\n${c.green}→${c.reset} ${result}`);
    } else if (cmd === 'select') {
      const result = await select(args[1] || 'Select', args.slice(2));
      console.log(`\n${c.green}→${c.reset} ${result}`);
    }
  })();
}
