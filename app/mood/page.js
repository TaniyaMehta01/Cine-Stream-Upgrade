import MoodMatcherClient from '@/components/MoodMatcherClient'

export const metadata = {
  title: 'Mood Matcher',
  description:
    'Describe your current mood and get tailored movie recommendations on Cine-Stream.',
}

export default function MoodMatcherPage() {
  return <MoodMatcherClient />
}
