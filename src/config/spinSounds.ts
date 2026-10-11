import { Sound } from '../types/index'

export const spinURI  = [
  require('../../assets/spinSounds/melody1.mp3'),
  require('../../assets/spinSounds/waterMelody.mp3'),
  require('../../assets/spinSounds/animal.mp3'),
  require('../../assets/spinSounds/chipMeme.mp3'),
  require('../../assets/spinSounds/melody3.mp3'),
  require('../../assets/spinSounds/melody4.mp3'),
  require('../../assets/spinSounds/wildBoar.mp3'),
  require('../../assets/spinSounds/ghost.mp3'),
  require('../../assets/spinSounds/melody5.mp3'),
  require('../../assets/spinSounds/electronicSpinner.mp3'),
  require('../../assets/spinSounds/melody2.mp3'),
  require('../../assets/spinSounds/melody6.mp3')
]

const spinURIs = {
  melody1: require('../../assets/spinSounds/melody1.mp3'),
  waterMelody: require('../../assets/spinSounds/waterMelody.mp3'),
  animal: require('../../assets/spinSounds/animal.mp3'),
  chipMeme: require('../../assets/spinSounds/chipMeme.mp3'),
  melody3: require('../../assets/spinSounds/melody3.mp3'),
  melody4: require('../../assets/spinSounds/melody4.mp3'),
  wildBoar: require('../../assets/spinSounds/wildBoar.mp3'),
  ghost: require('../../assets/spinSounds/ghost.mp3'),
  melody5: require('../../assets/spinSounds/melody5.mp3'),
  electronicSpinner: require('../../assets/spinSounds/electronicSpinner.mp3'),
  melody2: require('../../assets/spinSounds/melody2.mp3'),
  melody6: require('../../assets/spinSounds/melody6.mp3')
} as const

const SpinSoundDefinitions: Sound[] = [
    {
    id: '1',
    name: 'melody1',
    uri: spinURIs['melody1'],
    description: 'Upbeat Melody'
  },
  {
    id: '2',
    name: 'waterMelody',
    uri: spinURIs['waterMelody'],
    description: 'Water Melody'
  },
  {
    id: '3',
    name: 'animal',
    uri: spinURIs['animal'],
    description: 'Vibrating Melody'
  },
  {
    id: '4',
    name: 'chipMeme',
    uri: spinURIs['chipMeme'],
    description: 'Talk About It'
  },
  {
    id: '5',
    name: 'melody3',
    uri: spinURIs['melody3'],
    description: 'Relaxing Melody'
  },
  {
    id: '6',
    name: 'melody4',
    uri: spinURIs['melody4'],
    description: 'Tense Melody'
  },
  {
    id: '7',
    name: 'wildBoar',
    uri: spinURIs['wildBoar'],
    description: 'Umba-Boomba'
  },
  {
    id: '8',
    name: 'ghost',
    uri: spinURIs['ghost'],
    description: 'Silly Trombone'
  },
  {
    id: '9',
    name: 'melody5',
    uri: spinURIs['melody5'],
    description: 'Another Tense Melody'
  },
  {
    id: '10',
    name: 'electronicSpinner',
    uri: spinURIs['electronicSpinner'],
    description: 'Electronic Spinner'
  },
  {
    id: '11',
    name: 'melody2',
    uri: spinURIs['melody2'],
    description: 'Yet Another Tense Melody'
  },
  {
    id: '12',
    name: 'melody6',
    uri: spinURIs['melody6'],
    description: 'Space Melody'
  }
]

export default SpinSoundDefinitions