import { pageTitle } from '@/constants'
import { usePageTitle } from '@/hooks'
import YogaWebsite from './yoga'

const HomePage = () => {
  usePageTitle({ title: pageTitle.HOME_PAGE })
  return (
    <div className="h-full flex flex-col p-4">
      <YogaWebsite/>
    </div>
  )
}

export default HomePage
