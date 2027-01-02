// Copyright (c) 2026 crazycatlover98544

// Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

// The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

// You may also read these terms at the following website: https://opensource.org/license/mit

// Please note that the code from getW is derived from the function "get" in GarboMuffin's (https://scratch.mit.edu/users/GarboMuffin/) "Fetch" Scratch Extension. You can access it at the following URL: https://extensions.turbowarp.org/fetch.js
// The code from this part is licensed under MIT and MPL-2.0, as stated in the code.

// All other code is licensed under the MIT license.

// My GitHub account is located at https://github.com/crazycatlover98544
// My MistWarp account is located at https://mistwarp.org/users/crazycatlover98544

// Please note that this code is not written by an expert.
// I am much better with Python, and I am pretty new to JS.
// This code is meant to run SANDBOXED inside of a Scratch extension (eg. TurboWarp).
// As stated in the MIT License, I am not liable for anything that happens if you get this wrong.


class ProfanityFilter {
  getInfo() {
    return {
      id: 'profanityfilter',
      name: 'Profanity Filter',
      color1: '#c71585',
      color2: '#c71585',
      color3: '#c71585',
      blocks: [
        {
          opcode: 'filter_words',
          blockType: Scratch.BlockType.REPORTER,
          text: 'Filter profanity from [GIVEN_VAL] and replace it with [REPLACE_VAL]',
          arguments: {
            GIVEN_VAL: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: ''
            },
            REPLACE_VAL: {
              type: Scratch.ArgumentType.STRING,
              defaultValue: '*'
            }
          }
        }
      ]
    }
  }
  // All following code, until marked to stop, has been copied and modified from GarboMuffin's "Fetch" extension, which can be found at https://extensions.turbowarp.org/fetch.js, and is licensed under the MIT and MPL-2.0 license.
  getW(args) {
      return Scratch.fetch(args)
      .then((r) => r.json())
      .catch(() => '');
  };
  // End of modified code from https://extensions.turbowarp.org/fetch.js by GarboMuffin.
  // All code after this is not from the 'Fetch' extension by GarboMuffin.

  async filter_words(args) {
      const given_str = String(args.GIVEN_VAL);
      const replace_val = String(args.REPLACE_VAL);
      const result = await this.getW('https://www.purgomalum.com/service/json?text=' + given_str + '&fill_text=' + replace_val);
      return JSON.stringify(result);
  };
};

Scratch.extensions.register(new ProfanityFilter());
