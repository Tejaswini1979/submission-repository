const logger = (...args) => {
  console.log(...args)
}

const error = (...args) => {
  console.error(...args)
}

module.exports = {
  logger,
  error
}
