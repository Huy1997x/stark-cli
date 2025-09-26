import cfonts from 'cfonts';
import chalk from 'chalk';

export function printTitle(text) {
  cfonts.say(text, {
    font: 'simple',
    align: 'left',
    colors: ['#23ffed'],
    background: 'transparent',
    letterSpacing: 1,
    lineHeight: 1,
    space: true,
    maxLength: '0',
  });
}

export function printSubtitle(text) {
  cfonts.say(text, {
    font: 'console',
    align: 'left',
    colors: ['white'],
    background: 'transparent',
  });
}
export function printText(text) {
  cfonts.say(text, {
    font: 'console',
    align: 'left',
    colors: ['white'],
    background: 'transparent',
  });
}

// Ép chalk luôn bật màu
if (!process.env.FORCE_COLOR) {
  process.env.FORCE_COLOR = 3;
}
chalk.level = 3;

export const logger = {
  info: (msg) => console.log(`${chalk.cyan(msg)}`),

  success: (msg) =>
    console.log(`${chalk.green.bold('✅')} ${chalk.green(msg)}`),

  error: (msg) =>
    console.log(`${chalk.red.bold('❌ ERROR')}   ${chalk.red(msg)}`),

  warn: (msg) =>
    console.log(`${chalk.yellow.bold('⚠️ WARN')}    ${chalk.yellow(msg)}`),
};
