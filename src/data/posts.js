import { BatteryCharging, SearchCheck, TriangleAlert } from 'lucide-react'

export const blogPage = {
  hero: {
    title: 'Know your car better',
    text: 'Practical advice on looking after your vehicle, from the Autowave team.',
  },
}

/** Newest first. Each section has a heading plus `text` and/or a `list`. */
export const posts = [
  {
    slug: 'what-to-do-when-your-car-breaks-down',
    category: 'On the road',
    icon: TriangleAlert,
    title: 'What to do when your car breaks down',
    excerpt: 'A calm, step-by-step plan for keeping yourself safe and getting moving again.',
    sections: [
      {
        heading: 'Get out of the way of traffic',
        text: 'If the car still rolls, ease it off the road and as far from moving traffic as you can. Switch on your hazard lights straight away, and keep your side lights on if it is dark.',
      },
      {
        heading: 'Keep everyone safe',
        text: 'On a fast road, it is usually safer to wait well away from the car and behind a barrier than to sit inside. Leave by the side facing away from traffic. If leaving is not safe, stay in with your seatbelt on. Place a warning triangle behind the car only if you can do so without walking into danger.',
      },
      {
        heading: 'Note what happened',
        text: 'A few details help a mechanic work out the problem faster:',
        list: [
          'Any warning lights on the dashboard',
          'Unusual sounds, smells or smoke',
          'Whether the engine turns over when you try to start it',
          'What the car was doing just before it stopped',
        ],
      },
      {
        heading: 'Know when to stop',
        text: 'Do not keep driving with a red oil or temperature warning, and never open a hot radiator cap. If you see smoke or smell fuel, move well away from the car and call the emergency services.',
      },
    ],
  },
  {
    slug: 'signs-your-car-battery-is-failing',
    category: 'Maintenance',
    icon: BatteryCharging,
    title: 'Five signs your car battery is failing',
    excerpt: 'Batteries often give a warning before they give up. Here is what to look and listen for.',
    sections: [
      {
        heading: 'The warning signs',
        list: [
          'The engine turns over slowly before it starts',
          'Headlights dim when the car is idling',
          'The battery warning light stays on',
          'There is white or green build-up around the terminals',
          'The battery case looks swollen or is leaking',
        ],
      },
      {
        heading: 'It may not be the battery',
        text: 'A faulty alternator can cause many of the same symptoms, because it is what recharges the battery as you drive. Ask for both to be tested before you pay for a replacement.',
      },
      {
        heading: 'Help it last longer',
        text: 'Heat shortens battery life, so park in the shade when you can. Very short trips may not give the battery time to recharge, so take a longer drive now and then. Switch off lights and accessories before you leave the car.',
      },
      {
        heading: 'Take care',
        text: 'Do not touch or try to jump-start a battery that is swollen, cracked or leaking. Leave it to a professional.',
      },
    ],
  },
  {
    slug: 'checks-before-buying-a-used-car',
    category: 'Buying',
    icon: SearchCheck,
    title: 'What to check before buying a used car',
    excerpt: 'Simple checks that can save you from an expensive surprise after you have paid.',
    sections: [
      {
        heading: 'Start with the papers',
        text: 'Check that the vehicle identification number (VIN) on the car matches the documents, and that the seller has the right to sell it. For an imported car, ask to see the customs papers and confirm them yourself.',
      },
      {
        heading: 'Look closely, in daylight',
        list: [
          'Uneven gaps between panels or mismatched paint, which can point to accident repairs',
          'Rust, damp carpets or a musty smell, which can point to flood damage',
          'Tyres worn more on one side, which can point to alignment or suspension problems',
          'Fresh oil or coolant under the car',
        ],
      },
      {
        heading: 'Start it cold and drive it',
        text: 'Ask the seller not to warm the engine up first, as a cold start shows problems a warm one can hide. On the drive, listen for knocks, check that it brakes in a straight line and make sure the gears change smoothly.',
      },
      {
        heading: 'Bring a mechanic',
        text: 'An independent inspection before you pay usually costs far less than the faults it can find. If a seller refuses one, be ready to walk away.',
      },
    ],
  },
]
