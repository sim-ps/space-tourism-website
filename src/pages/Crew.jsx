import Layout from '../components/Layout'
import PageHeading from '../components/PageHeading'
import TabList from '../components/TabList'

import crewImageA from '../assets/crew/image-douglas-hurley.webp'
import crewImageB from '../assets/crew/image-mark-shuttleworth.webp'
import crewImageC from '../assets/crew/image-victor-glover.webp'
import crewImageD from '../assets/crew/image-anousheh-ansari.webp'

import getData from '../hooks/getData'
import { useState } from 'react'
import clsx from 'clsx'
import SlideIn from '../components/SlideIn'

const crewImages = {
  'Douglas Hurley': crewImageA,
  'Mark Shuttleworth': crewImageB,
  'Victor Glover': crewImageC,
  'Anousheh Ansari': crewImageD,
}

function Crew() {
  const crews = getData('crew')
  const [selectedCrew, setSelectedCrew] = useState(crews[0])
  return (
    <Layout className="bg-crew-mobile md:bg-crew-tablet lg:bg-crew-desktop">
      <main className="grid grid-rows-[auto] lg:grid-cols-[1fr_1fr] gap-10 justify-items-center lg:justify-start p-6 md:p-12 text-center lg:text-start lg:mx-36">
        <PageHeading number="02">meet your crew</PageHeading>

        <section
          role="tabpanel"
          id={`panel-${selectedCrew.name}`}
          aria-labelledby={`tab-${selectedCrew.name}`}
          className="self-center lg:row-start-2 my-10 md:mx-22 lg:mx-0"
        >
          <SlideIn
            tag="h2"
            key={selectedCrew.role}
            className="font-serif uppercase text-preset-4-mobile md:text-preset-4-tablet lg:text-preset-4 text-white/50"
          >
            {selectedCrew.role}
          </SlideIn>

          <SlideIn
            tag="h3"
            key={selectedCrew.name}
            className="font-serif uppercase text-preset-3-mobile md:text-preset-3-tablet lg:text-preset-3 mb-4"
          >
            {selectedCrew.name}
          </SlideIn>

          <SlideIn
            tag="article"
            key={selectedCrew.bio}
            className="text-preset-9-mobile md:text-preset-6-mobile lg:text-preset-9 text-blue-300"
          >
            {selectedCrew.bio}
          </SlideIn>
        </section>

        <TabList
          className="lg:col-start-1 lg:row-start-3 flex items-center justify-center lg:justify-self-start self-center lg:gap-6"
          items={crews}
          selectedItem={selectedCrew}
          onSelect={setSelectedCrew}
          getLabel={(crew) => (
            <div className="p-3">
              <div
                className={clsx(
                  'h-2.5 w-2.5 lg:w-3 lg:h-3 rounded-full transition-colors duration-300',
                  selectedCrew.name === crew.name
                    ? 'bg-white'
                    : 'bg-white/20 hover:bg-white/50',
                )}
              ></div>
            </div>
          )}
          getId={(crew) => `tab-${crew.name}`}
          getControls={(crew) => `panel-${crew.name}`}
          getClassName={(crew, isActive) => clsx(isActive ? 'li-active' : '')}
        ></TabList>

        <div className="lg:row-span-2 lg:col-start-2 lg:row-start-2 relative h-96 md:h-145 lg:h-[734px]">
          <SlideIn
            key={crewImages[selectedCrew.name]}
            tag="img"
            className="w-full h-full object-cover"
            src={crewImages[selectedCrew.name]}
            alt={`${selectedCrew.name} — ${selectedCrew.role}`}
          />
          <div className="h-32 bottom-0 inset-x-0 absolute bg-gradient-to-t from-blue-900 to-transparent"></div>
        </div>
      </main>
    </Layout>
  )
}

export default Crew
