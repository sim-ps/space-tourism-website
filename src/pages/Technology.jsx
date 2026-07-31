import Layout from '../components/Layout'
import PageHeading from '../components/PageHeading'
import getData from '../hooks/getData'
import clsx from 'clsx'
import { useState } from 'react'
import SlideIn from '../components/SlideIn'
import TabList from '../components/TabList'

import vehicleImageMobile from '../assets/technology/image-launch-vehicle-mobile.jpg'
import vehicleImageDesktop from '../assets/technology/image-launch-vehicle-desktop.jpg'
import vehicleImageTablet from '../assets/technology/image-launch-vehicle-tablet.jpg'

import spaceportImageMobile from '../assets/technology/image-spaceport-mobile.jpg'
import spaceportImageDesktop from '../assets/technology/image-spaceport-desktop.jpg'
import spaceportImageTablet from '../assets/technology/image-spaceport-tablet.jpg'

import capsuleImageMobile from '../assets/technology/image-space-capsule-mobile.jpg'
import capsuleImageDesktop from '../assets/technology/image-space-capsule-desktop.jpg'
import capsuleImageTablet from '../assets/technology/image-space-capsule-tablet.jpg'
import { useRef } from 'react'

const technologyImages = {
  'Launch vehicle': {
    mobile: vehicleImageMobile,
    tablet: vehicleImageTablet,
    desktop: vehicleImageDesktop,
  },
  Spaceport: {
    mobile: spaceportImageMobile,
    tablet: spaceportImageTablet,
    desktop: spaceportImageDesktop,
  },
  'Space capsule': {
    mobile: capsuleImageMobile,
    tablet: capsuleImageTablet,
    desktop: capsuleImageDesktop,
  },
}

const Technology = () => {
  const technologies = getData('technology')
  const [selectedTechnology, setSelectedTechnology] = useState(technologies[0])
  const tabRefs = useRef([])

  return (
    <Layout className="bg-technology-mobile md:bg-technology-tablet lg:bg-technology-desktop">
      <main className="grid grid-rows-[auto] lg:grid-cols-[auto] justify-items-center text-center lg:text-start lg:ps-41 gap-6">
        <PageHeading className="p-6" number="03">
          Space Launch 101
        </PageHeading>
        <SlideIn
          tag="img"
          key={technologyImages[selectedTechnology.name]['desktop']}
          className="lg:col-start-2 lg:row-start-2 hidden lg:block"
          src={technologyImages[selectedTechnology.name]['desktop']}
          alt={`${selectedTechnology.name} technology`}
        ></SlideIn>

        <SlideIn
          tag="img"
          key={technologyImages[selectedTechnology.name]['tablet']}
          className="hidden md:block lg:hidden mt-22"
          src={technologyImages[selectedTechnology.name]['tablet']}
          alt={`${selectedTechnology.name} technology`}
        ></SlideIn>

        <SlideIn
          tag="img"
          key={technologyImages[selectedTechnology.name]['mobile']}
          className="md:hidden mt-22"
          src={technologyImages[selectedTechnology.name]['mobile']}
          alt={`${selectedTechnology.name} technology`}
        ></SlideIn>

        <section className="lg:col-start-1 lg:row-start-2 lg:flex gap-12">
          <TabList
            className="font-serif text-preset-4-mobile md:text-preset-4-tablet lg:text-preset-4 flex flex-row lg:flex-col justify-center gap-3 md:gap-4 lg:gap-8 px-6 py-10"
            items={technologies}
            selectedItem={selectedTechnology}
            onSelect={setSelectedTechnology}
            getLabel={(technology, index) => index + 1}
            getId={(technology) => `tab-${technology.name}`}
            getControls={(technology) => `panel-${technology.name}`}
            getClassName={(technology, isActive) =>
              clsx(
                isActive
                  ? 'text-blue-900 bg-white no-underline'
                  : 'text-white bg-transparent no-underline',
                'hover:border-white transition-all duration-500 w-10 md:w-14 lg:w-20 h-10 md:h-14 lg:h-20 border border-white/50 rounded-full',
              )
            }
          ></TabList>

          <div
            role="tabpanel"
            id={`panel-${selectedTechnology.name}`}
            aria-labelledby={`tab-${selectedTechnology.name}`}
            className="md:mx-22 lg:mx-0 self-center"
          >
            <h2 className="uppercase font-serif text-white/50 text-preset-4-mobile md:text-preset-4-tablet lg:text-preset-4 pb-2">
              The terminology...
            </h2>

            <SlideIn
              tag="h3"
              key={selectedTechnology.name}
              className="uppercase font-serif lg:text-preset-3 md:text-preset-3-tablet text-preset-3-mobile"
            >
              {selectedTechnology.name}
            </SlideIn>
            <SlideIn
              tag="article"
              key={selectedTechnology.description}
              className="lg:text-preset-9 md:text-preset-9-tablet text-preset-9-mobile text-blue-300 p-6 lg:p-0 text-pretty lg:w-122"
            >
              {selectedTechnology.description}
            </SlideIn>
          </div>
        </section>
      </main>
    </Layout>
  )
}

export default Technology
