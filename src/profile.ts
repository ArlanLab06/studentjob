export type Profile = {
  name: string
  university: string
  major: string
  year: string
  skills: string
  experience: string
}

export const blankProfile: Profile = { name: '', university: '', major: '', year: '', skills: '', experience: '' }

export function listSkills(value: string) {
  return [...new Set(value.split(/[,;\n]/).map(skill => skill.trim()).filter(Boolean))]
}
