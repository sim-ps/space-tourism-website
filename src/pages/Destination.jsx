import moonImage from '../assets/destination/image-moon.webp'
import marsImage from '../assets/destination/image-mars.webp'
import europaImage from '../assets/destination/image-europa.webp'
import titanImage from '../assets/destination/image-titan.webp'

import PageHeading from '../components/PageHeading'
import Layout from '../components/Layout'
import getData from '../hooks/getData'
import SlideIn from '../components/SlideIn'
import TabList from '../components/TabList'

import { useState } from 'react'
import clsx from 'clsx'

//lookup table for planet images
const planetsImages = {
  Moon: moonImage,
  Mars: marsImage,
  Europa: europaImage,
  Titan: titanImage,
}

const Destination = () => {
  const planets = getData('destinations')
  const [selectedPlanet, setSelectedPlanet] = useState(planets[0])

  return (
    <Layout className="bg-destination-mobile md:bg-destination-tablet lg:bg-destination-desktop">
      <main className="p-6 md:p-12 text-center lg:text-start lg:mx-40 grid grid-rows-[auto_1fr_auto] lg:grid-rows-none lg:grid-cols-2  justify-items-center gap-6">
        <PageHeading number="01">Pick your destination</PageHeading>
        <SlideIn
          tag="img"
          key={planetsImages[selectedPlanet.name]}
          src={planetsImages[selectedPlanet.name]}
          alt={selectedPlanet.name}
          className="md:w-75 md:h-75 w-[150px] h-[150px] lg:w-[480px] lg:h-[480px] m-10 md:my-20 lg:my-[150px]"
        />
        <section className="flex flex-col items-center lg:items-start md:mx-21.75 lg:mx-10 gap-6 lg:my-[150px]">
          <TabList
            className="flex gap-8 text-preset-8-mobile md:text-preset-8"
            items={planets}
            selectedItem={selectedPlanet}
            onSelect={setSelectedPlanet}
            getLabel={(planet) => planet.name}
            getId={(planet) => `tab-${planet.name}`}
            getControls={(planet) => `panel-${planet.name}`}
            getClassName={(planet, isActive) =>
              clsx(isActive ? 'li-active' : '')
            }
          />

          <div
            role="tabpanel"
            id={`panel-${selectedPlanet.name}`}
            aria-labelledby={`tab-${selectedPlanet.name}`}
            className="flex flex-col gap-6"
          >
            <SlideIn
              tag="h2"
              key={selectedPlanet.name}
              className="text-preset-2-mobile md:text-preset-2-tablet lg:text-preset-2 font-serif uppercase"
            >
              {selectedPlanet.name}
            </SlideIn>

            <SlideIn
              tag="article"
              key={selectedPlanet.description}
              className="text-preset-9-mobile md:text-preset-9-tablet lg:text-preset-9 text-blue-300"
            >
              {selectedPlanet.description}
            </SlideIn>

            <hr className="w-full text-white/50" />

            <section className="flex flex-col md:flex-row md:justify-evenly lg:justify-start gap-6 md:gap-12 md:w-full">
              <div className="uppercase">
                <h3 className="text-preset-7 text-blue-300">Avg. distance</h3>
                <SlideIn
                  tag="p"
                  key={selectedPlanet.distance}
                  className="text-preset-5 font-serif"
                >
                  {selectedPlanet.distance}
                </SlideIn>
              </div>

              <div className="uppercase">
                <h3 className="text-preset-7 text-blue-300">
                  Est. travel time
                </h3>
                <SlideIn
                  tag="p"
                  key={selectedPlanet.travel}

                  className="text-preset-5 font-serif"
                >
                  {selectedPlanet.travel}
                </SlideIn>
              </div>
            </section>
          </div>
        </section>
      </main>
    </Layout>
  )
}

export default Destination
