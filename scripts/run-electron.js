#!/usr/bin/env node
/**
 * 启动 Electron，并清除 ELECTRON_RUN_AS_NODE。
 * 部分 IDE（如 Cursor）会注入该环境变量，导致 require('electron').app 为 undefined。
 */
const { spawn } = require('child_process');
const electron = require('electron');

const env = { ...process.env };
delete env.ELECTRON_RUN_AS_NODE;

const child = spawn(electron, ['.', ...process.argv.slice(2)], {
  stdio: 'inherit',
  env
});

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 1);
});
