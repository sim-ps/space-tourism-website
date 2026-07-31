import Layout from '../components/Layout'

import { NavLink } from 'react-router-dom'
import SlideIn from '../components/SlideIn'
const Home = () => {
  return (
    <Layout className="bg-home-mobile md:bg-home-tablet lg:bg-home-desktop">
      <main className="grid min-h-200 grid-rows-[1fr_1.5fr] lg:grid-rows-none lg:grid-cols-2 p-6 md:p-32 lg:p-32 gap-0 md:gap-16">
        <div className="text-center lg:text-start lg:place-self-end">
          <SlideIn
            tag="h1"
            className="font-condensed uppercase text-blue-300 text-preset-6-mobile lg:text-preset-6"
          >
            <span className="block">So, you want to travel to</span>
            <span className="mt-2 block font-serif text-preset-1-mobile lg:text-preset-1 text-white">
              space
            </span>
          </SlideIn>

          <SlideIn
            tag="p"
            className="text-blue-300 text-preset-9-mobile md:text-preset-9-tablet lg:text-preset-9"
          >
            Let’s face it; if you want to go to space, you might as well
            genuinely go to outer space and not hover kind of on the edge of it.
            Well sit back, and relax because we’ll give you a truly out of this
            world experience!
          </SlideIn>
        </div>

        <div className="place-self-center lg:place-self-end">
          <NavLink
            className="flex items-center justify-center bg-white transition-[outline] duration-300 hover:outline-88 outline-white/10 text-blue-900 rounded-full w-36 h-36 md:w-72 md:h-72 font-serif uppercase text-preset-4-mobile md:text-preset-4"
            to={'/destination'}
          >
            Explore
          </NavLink>
        </div>
      </main>
    </Layout>
  )
}

export default Home
