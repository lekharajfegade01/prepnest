// Small helpers for the step-by-step projects (data: languages/*/projects.js).
export const stepsDone = (saved, project) => project.steps.filter((_, i) => saved[project.id]?.done?.[i]).length
export const projectDone = (saved, project) => stepsDone(saved, project) === project.steps.length

// The topics to finish before a project opens: up to the end of its "after" stage, or all.
export const topicsBefore = (project, list) =>
  project.after ? list.slice(0, list.map((topic) => topic.stage).lastIndexOf(project.after) + 1) : list

// Are the expected lines in the output, in this order? Spaces around table columns do not matter.
const linesOf = (text) =>
  text.split('\n').map((line) => line.split('|').map((cell) => cell.trim()).join('|').trim()).filter(Boolean)

export function outputHas(output, expect) {
  const got = linesOf(output)
  let at = 0
  return linesOf(expect).every((line) => {
    at = got.indexOf(line, at) + 1
    return at > 0
  })
}
