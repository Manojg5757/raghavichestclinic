const sharp = require('sharp')

sharp('public/logo.png')
  .resize(32, 32).toFile('public/favicon-32x32.png')

sharp('public/logo.png')
  .resize(16, 16).toFile('public/favicon-16x16.png')

sharp('public/logo.png')
  .resize(180, 180).toFile('public/apple-touch-icon.png')
