import { Sound } from '../types/index'

export const resultURI  = [
  require('../../assets/resultSounds/result1.mp3'),
  require('../../assets/resultSounds/result2.mp3'),
  require('../../assets/resultSounds/result3.mp3'),
  require('../../assets/resultSounds/result4.mp3'),
  require('../../assets/resultSounds/result5.mp3'),
  require('../../assets/resultSounds/result6.mp3'),
  require('../../assets/resultSounds/result7.mp3'),
  require('../../assets/resultSounds/result8.mp3'),
  require('../../assets/resultSounds/result9.mp3'),
  require('../../assets/resultSounds/result10.mp3'),
  require('../../assets/resultSounds/result11.mp3'),
  require('../../assets/resultSounds/result12.mp3')
]

export const resultURIs = {
  result1: require('../../assets/resultSounds/result1.mp3'),
  result2: require('../../assets/resultSounds/result2.mp3'),
  result3: require('../../assets/resultSounds/result3.mp3'),
  result4: require('../../assets/resultSounds/result4.mp3'),
  result5: require('../../assets/resultSounds/result5.mp3'),
  result6: require('../../assets/resultSounds/result6.mp3'),
  result7: require('../../assets/resultSounds/result7.mp3'),
  result8: require('../../assets/resultSounds/result8.mp3'),
  result9: require('../../assets/resultSounds/result9.mp3'),
  result10: require('../../assets/resultSounds/result10.mp3'),
  result11: require('../../assets/resultSounds/result11.mp3'),
  result12: require('../../assets/resultSounds/result12.mp3')
} as const

const ResultSoundDefinitions: Sound[] = [
  {
    id: '1',
    name: 'result1',
    uri: resultURIs['result1'],
    description: 'Result Sound 1'
  },
  {
    id: '2',
    name: 'result2',
    uri: resultURIs['result2'],
    description: 'Result Sound 2'
  },
  {
    id: '3',
    name: 'result3',
    uri: resultURIs['result3'],
    description: 'Result Sound 3'
  },
  {
    id: '4',
    name: 'result4',
    uri: resultURIs['result4'],
    description: 'Result Sound 4'
  },
  {
    id: '5',
    name: 'result5',
    uri: resultURIs['result5'],
    description: 'Result Sound 5'
  },
  {
    id: '6',
    name: 'result6',
    uri: resultURIs['result6'],
    description: 'Result Sound 6'
  },
  {
    id: '7',
    name: 'result7',
    uri: resultURIs['result7'],
    description: 'Result Sound 7'
  },
  {
    id: '8',
    name: 'result8',
    uri: resultURIs['result8'],
    description: 'Result Sound 8'
  },
  {
    id: '9',
    name: 'result9',
    uri: resultURIs['result9'],
    description: 'MResult Sound 9'
  },
  {
    id: '10',
    name: 'result10',
    uri: resultURIs['result10'],
    description: 'Result Sound 10'
  },
  {
    id: '11',
    name: 'result11',
    uri: resultURIs['result11'],
    description: 'Result Sound 11'
  },
  {
    id: '12',
    name: 'result12',
    uri: resultURIs['result12'],
    description: 'Result Sound 12'
  }
]

export default ResultSoundDefinitions