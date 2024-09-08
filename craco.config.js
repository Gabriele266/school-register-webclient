/*
 * Copyright (c) 2021-2024. Cavallo StrateX
 *
 * Author: Gabriele Cavallo
 * Description:
 *
 */

// craco.config.js
module.exports = {
  style: {
    postcss: {
      plugins: [
        require('tailwindcss'),
        require('autoprefixer'),
      ],
    },
  },
};
