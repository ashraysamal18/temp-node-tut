// CommonJS, every file is a module (by default) 
// Modules
const names = require('./4-names')
const sayHi = require('./5 names')
const data = require('./6-alternative-flavor')
require('./7-mind-grenade')
sayHi('susan')
sayHi(names.john)
sayHi(names.peter)