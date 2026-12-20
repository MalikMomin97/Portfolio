/**
 * Optional assets resolved at build time. If the file does not exist the
 * glob returns an empty object and the value is `undefined`.
 */

const resumeFiles = import.meta.glob<string>('../assets/resume.pdf', {
  eager: true,
  query: '?url',
  import: 'default',
})

const photoFiles = import.meta.glob<string>(
  '../assets/profile.{jpg,jpeg,png,webp,avif}',
  { eager: true, query: '?url', import: 'default' },
)

export const resumeUrl: string | undefined = Object.values(resumeFiles)[0]
export const profilePhotoUrl: string | undefined = Object.values(photoFiles)[0]
