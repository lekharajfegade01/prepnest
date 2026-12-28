// The saved things that move with you to another device.
export const SAVED = ['py-name', 'py-progress', 'py-lastday', 'py-unlock', 'py-activity', 'py-actions', 'py-goal', 'py-exam', 'py-projects']

// A backup file can be edited by hand, so test results are never taken from one.
export const BACKED_UP = SAVED.filter((key) => key !== 'py-exam')

// Sent after the account brings in newer data, so the screen can update.
export const SYNCED = 'prepnest-synced'
