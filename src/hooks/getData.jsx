import data from '../data.json'

const getData = (category, field) => {
  const key = data[category]

  if (field) {
    return key.map((item) => item[field])
  }

  return key
}

export default getData
