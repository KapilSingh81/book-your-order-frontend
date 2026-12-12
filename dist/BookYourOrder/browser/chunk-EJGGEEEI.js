import {
  NotificationService
} from "./chunk-55K2STA3.js";
import {
  MenuService
} from "./chunk-2AZBANIH.js";
import {
  Component,
  Input,
  computed,
  inject,
  input,
  setClassMetadata,
  signal,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2
} from "./chunk-5QXLLTL3.js";
import {
  __commonJS,
  __spreadValues,
  __toESM
} from "./chunk-FDMHZOCR.js";

// node_modules/qrcode/lib/can-promise.js
var require_can_promise = __commonJS({
  "node_modules/qrcode/lib/can-promise.js"(exports, module) {
    "use strict";
    module.exports = function() {
      return typeof Promise === "function" && Promise.prototype && Promise.prototype.then;
    };
  }
});

// node_modules/qrcode/lib/core/utils.js
var require_utils = __commonJS({
  "node_modules/qrcode/lib/core/utils.js"(exports) {
    "use strict";
    var toSJISFunction;
    var CODEWORDS_COUNT = [
      0,
      // Not used
      26,
      44,
      70,
      100,
      134,
      172,
      196,
      242,
      292,
      346,
      404,
      466,
      532,
      581,
      655,
      733,
      815,
      901,
      991,
      1085,
      1156,
      1258,
      1364,
      1474,
      1588,
      1706,
      1828,
      1921,
      2051,
      2185,
      2323,
      2465,
      2611,
      2761,
      2876,
      3034,
      3196,
      3362,
      3532,
      3706
    ];
    exports.getSymbolSize = function getSymbolSize(version) {
      if (!version) throw new Error('"version" cannot be null or undefined');
      if (version < 1 || version > 40) throw new Error('"version" should be in range from 1 to 40');
      return version * 4 + 17;
    };
    exports.getSymbolTotalCodewords = function getSymbolTotalCodewords(version) {
      return CODEWORDS_COUNT[version];
    };
    exports.getBCHDigit = function(data) {
      let digit = 0;
      while (data !== 0) {
        digit++;
        data >>>= 1;
      }
      return digit;
    };
    exports.setToSJISFunction = function setToSJISFunction(f) {
      if (typeof f !== "function") {
        throw new Error('"toSJISFunc" is not a valid function.');
      }
      toSJISFunction = f;
    };
    exports.isKanjiModeEnabled = function() {
      return typeof toSJISFunction !== "undefined";
    };
    exports.toSJIS = function toSJIS(kanji) {
      return toSJISFunction(kanji);
    };
  }
});

// node_modules/qrcode/lib/core/error-correction-level.js
var require_error_correction_level = __commonJS({
  "node_modules/qrcode/lib/core/error-correction-level.js"(exports) {
    "use strict";
    exports.L = { bit: 1 };
    exports.M = { bit: 0 };
    exports.Q = { bit: 3 };
    exports.H = { bit: 2 };
    function fromString(string) {
      if (typeof string !== "string") {
        throw new Error("Param is not a string");
      }
      const lcStr = string.toLowerCase();
      switch (lcStr) {
        case "l":
        case "low":
          return exports.L;
        case "m":
        case "medium":
          return exports.M;
        case "q":
        case "quartile":
          return exports.Q;
        case "h":
        case "high":
          return exports.H;
        default:
          throw new Error("Unknown EC Level: " + string);
      }
    }
    exports.isValid = function isValid(level) {
      return level && typeof level.bit !== "undefined" && level.bit >= 0 && level.bit < 4;
    };
    exports.from = function from(value, defaultValue) {
      if (exports.isValid(value)) {
        return value;
      }
      try {
        return fromString(value);
      } catch (e) {
        return defaultValue;
      }
    };
  }
});

// node_modules/qrcode/lib/core/bit-buffer.js
var require_bit_buffer = __commonJS({
  "node_modules/qrcode/lib/core/bit-buffer.js"(exports, module) {
    "use strict";
    function BitBuffer() {
      this.buffer = [];
      this.length = 0;
    }
    BitBuffer.prototype = {
      get: function(index) {
        const bufIndex = Math.floor(index / 8);
        return (this.buffer[bufIndex] >>> 7 - index % 8 & 1) === 1;
      },
      put: function(num, length) {
        for (let i = 0; i < length; i++) {
          this.putBit((num >>> length - i - 1 & 1) === 1);
        }
      },
      getLengthInBits: function() {
        return this.length;
      },
      putBit: function(bit) {
        const bufIndex = Math.floor(this.length / 8);
        if (this.buffer.length <= bufIndex) {
          this.buffer.push(0);
        }
        if (bit) {
          this.buffer[bufIndex] |= 128 >>> this.length % 8;
        }
        this.length++;
      }
    };
    module.exports = BitBuffer;
  }
});

// node_modules/qrcode/lib/core/bit-matrix.js
var require_bit_matrix = __commonJS({
  "node_modules/qrcode/lib/core/bit-matrix.js"(exports, module) {
    "use strict";
    function BitMatrix(size) {
      if (!size || size < 1) {
        throw new Error("BitMatrix size must be defined and greater than 0");
      }
      this.size = size;
      this.data = new Uint8Array(size * size);
      this.reservedBit = new Uint8Array(size * size);
    }
    BitMatrix.prototype.set = function(row, col, value, reserved) {
      const index = row * this.size + col;
      this.data[index] = value;
      if (reserved) this.reservedBit[index] = true;
    };
    BitMatrix.prototype.get = function(row, col) {
      return this.data[row * this.size + col];
    };
    BitMatrix.prototype.xor = function(row, col, value) {
      this.data[row * this.size + col] ^= value;
    };
    BitMatrix.prototype.isReserved = function(row, col) {
      return this.reservedBit[row * this.size + col];
    };
    module.exports = BitMatrix;
  }
});

// node_modules/qrcode/lib/core/alignment-pattern.js
var require_alignment_pattern = __commonJS({
  "node_modules/qrcode/lib/core/alignment-pattern.js"(exports) {
    "use strict";
    var getSymbolSize = require_utils().getSymbolSize;
    exports.getRowColCoords = function getRowColCoords(version) {
      if (version === 1) return [];
      const posCount = Math.floor(version / 7) + 2;
      const size = getSymbolSize(version);
      const intervals = size === 145 ? 26 : Math.ceil((size - 13) / (2 * posCount - 2)) * 2;
      const positions = [size - 7];
      for (let i = 1; i < posCount - 1; i++) {
        positions[i] = positions[i - 1] - intervals;
      }
      positions.push(6);
      return positions.reverse();
    };
    exports.getPositions = function getPositions(version) {
      const coords = [];
      const pos = exports.getRowColCoords(version);
      const posLength = pos.length;
      for (let i = 0; i < posLength; i++) {
        for (let j = 0; j < posLength; j++) {
          if (i === 0 && j === 0 || // top-left
          i === 0 && j === posLength - 1 || // bottom-left
          i === posLength - 1 && j === 0) {
            continue;
          }
          coords.push([pos[i], pos[j]]);
        }
      }
      return coords;
    };
  }
});

// node_modules/qrcode/lib/core/finder-pattern.js
var require_finder_pattern = __commonJS({
  "node_modules/qrcode/lib/core/finder-pattern.js"(exports) {
    "use strict";
    var getSymbolSize = require_utils().getSymbolSize;
    var FINDER_PATTERN_SIZE = 7;
    exports.getPositions = function getPositions(version) {
      const size = getSymbolSize(version);
      return [
        // top-left
        [0, 0],
        // top-right
        [size - FINDER_PATTERN_SIZE, 0],
        // bottom-left
        [0, size - FINDER_PATTERN_SIZE]
      ];
    };
  }
});

// node_modules/qrcode/lib/core/mask-pattern.js
var require_mask_pattern = __commonJS({
  "node_modules/qrcode/lib/core/mask-pattern.js"(exports) {
    "use strict";
    exports.Patterns = {
      PATTERN000: 0,
      PATTERN001: 1,
      PATTERN010: 2,
      PATTERN011: 3,
      PATTERN100: 4,
      PATTERN101: 5,
      PATTERN110: 6,
      PATTERN111: 7
    };
    var PenaltyScores = {
      N1: 3,
      N2: 3,
      N3: 40,
      N4: 10
    };
    exports.isValid = function isValid(mask) {
      return mask != null && mask !== "" && !isNaN(mask) && mask >= 0 && mask <= 7;
    };
    exports.from = function from(value) {
      return exports.isValid(value) ? parseInt(value, 10) : void 0;
    };
    exports.getPenaltyN1 = function getPenaltyN1(data) {
      const size = data.size;
      let points = 0;
      let sameCountCol = 0;
      let sameCountRow = 0;
      let lastCol = null;
      let lastRow = null;
      for (let row = 0; row < size; row++) {
        sameCountCol = sameCountRow = 0;
        lastCol = lastRow = null;
        for (let col = 0; col < size; col++) {
          let module2 = data.get(row, col);
          if (module2 === lastCol) {
            sameCountCol++;
          } else {
            if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
            lastCol = module2;
            sameCountCol = 1;
          }
          module2 = data.get(col, row);
          if (module2 === lastRow) {
            sameCountRow++;
          } else {
            if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
            lastRow = module2;
            sameCountRow = 1;
          }
        }
        if (sameCountCol >= 5) points += PenaltyScores.N1 + (sameCountCol - 5);
        if (sameCountRow >= 5) points += PenaltyScores.N1 + (sameCountRow - 5);
      }
      return points;
    };
    exports.getPenaltyN2 = function getPenaltyN2(data) {
      const size = data.size;
      let points = 0;
      for (let row = 0; row < size - 1; row++) {
        for (let col = 0; col < size - 1; col++) {
          const last = data.get(row, col) + data.get(row, col + 1) + data.get(row + 1, col) + data.get(row + 1, col + 1);
          if (last === 4 || last === 0) points++;
        }
      }
      return points * PenaltyScores.N2;
    };
    exports.getPenaltyN3 = function getPenaltyN3(data) {
      const size = data.size;
      let points = 0;
      let bitsCol = 0;
      let bitsRow = 0;
      for (let row = 0; row < size; row++) {
        bitsCol = bitsRow = 0;
        for (let col = 0; col < size; col++) {
          bitsCol = bitsCol << 1 & 2047 | data.get(row, col);
          if (col >= 10 && (bitsCol === 1488 || bitsCol === 93)) points++;
          bitsRow = bitsRow << 1 & 2047 | data.get(col, row);
          if (col >= 10 && (bitsRow === 1488 || bitsRow === 93)) points++;
        }
      }
      return points * PenaltyScores.N3;
    };
    exports.getPenaltyN4 = function getPenaltyN4(data) {
      let darkCount = 0;
      const modulesCount = data.data.length;
      for (let i = 0; i < modulesCount; i++) darkCount += data.data[i];
      const k = Math.abs(Math.ceil(darkCount * 100 / modulesCount / 5) - 10);
      return k * PenaltyScores.N4;
    };
    function getMaskAt(maskPattern, i, j) {
      switch (maskPattern) {
        case exports.Patterns.PATTERN000:
          return (i + j) % 2 === 0;
        case exports.Patterns.PATTERN001:
          return i % 2 === 0;
        case exports.Patterns.PATTERN010:
          return j % 3 === 0;
        case exports.Patterns.PATTERN011:
          return (i + j) % 3 === 0;
        case exports.Patterns.PATTERN100:
          return (Math.floor(i / 2) + Math.floor(j / 3)) % 2 === 0;
        case exports.Patterns.PATTERN101:
          return i * j % 2 + i * j % 3 === 0;
        case exports.Patterns.PATTERN110:
          return (i * j % 2 + i * j % 3) % 2 === 0;
        case exports.Patterns.PATTERN111:
          return (i * j % 3 + (i + j) % 2) % 2 === 0;
        default:
          throw new Error("bad maskPattern:" + maskPattern);
      }
    }
    exports.applyMask = function applyMask(pattern, data) {
      const size = data.size;
      for (let col = 0; col < size; col++) {
        for (let row = 0; row < size; row++) {
          if (data.isReserved(row, col)) continue;
          data.xor(row, col, getMaskAt(pattern, row, col));
        }
      }
    };
    exports.getBestMask = function getBestMask(data, setupFormatFunc) {
      const numPatterns = Object.keys(exports.Patterns).length;
      let bestPattern = 0;
      let lowerPenalty = Infinity;
      for (let p = 0; p < numPatterns; p++) {
        setupFormatFunc(p);
        exports.applyMask(p, data);
        const penalty = exports.getPenaltyN1(data) + exports.getPenaltyN2(data) + exports.getPenaltyN3(data) + exports.getPenaltyN4(data);
        exports.applyMask(p, data);
        if (penalty < lowerPenalty) {
          lowerPenalty = penalty;
          bestPattern = p;
        }
      }
      return bestPattern;
    };
  }
});

// node_modules/qrcode/lib/core/error-correction-code.js
var require_error_correction_code = __commonJS({
  "node_modules/qrcode/lib/core/error-correction-code.js"(exports) {
    "use strict";
    var ECLevel = require_error_correction_level();
    var EC_BLOCKS_TABLE = [
      // L  M  Q  H
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      1,
      2,
      2,
      1,
      2,
      2,
      4,
      1,
      2,
      4,
      4,
      2,
      4,
      4,
      4,
      2,
      4,
      6,
      5,
      2,
      4,
      6,
      6,
      2,
      5,
      8,
      8,
      4,
      5,
      8,
      8,
      4,
      5,
      8,
      11,
      4,
      8,
      10,
      11,
      4,
      9,
      12,
      16,
      4,
      9,
      16,
      16,
      6,
      10,
      12,
      18,
      6,
      10,
      17,
      16,
      6,
      11,
      16,
      19,
      6,
      13,
      18,
      21,
      7,
      14,
      21,
      25,
      8,
      16,
      20,
      25,
      8,
      17,
      23,
      25,
      9,
      17,
      23,
      34,
      9,
      18,
      25,
      30,
      10,
      20,
      27,
      32,
      12,
      21,
      29,
      35,
      12,
      23,
      34,
      37,
      12,
      25,
      34,
      40,
      13,
      26,
      35,
      42,
      14,
      28,
      38,
      45,
      15,
      29,
      40,
      48,
      16,
      31,
      43,
      51,
      17,
      33,
      45,
      54,
      18,
      35,
      48,
      57,
      19,
      37,
      51,
      60,
      19,
      38,
      53,
      63,
      20,
      40,
      56,
      66,
      21,
      43,
      59,
      70,
      22,
      45,
      62,
      74,
      24,
      47,
      65,
      77,
      25,
      49,
      68,
      81
    ];
    var EC_CODEWORDS_TABLE = [
      // L  M  Q  H
      7,
      10,
      13,
      17,
      10,
      16,
      22,
      28,
      15,
      26,
      36,
      44,
      20,
      36,
      52,
      64,
      26,
      48,
      72,
      88,
      36,
      64,
      96,
      112,
      40,
      72,
      108,
      130,
      48,
      88,
      132,
      156,
      60,
      110,
      160,
      192,
      72,
      130,
      192,
      224,
      80,
      150,
      224,
      264,
      96,
      176,
      260,
      308,
      104,
      198,
      288,
      352,
      120,
      216,
      320,
      384,
      132,
      240,
      360,
      432,
      144,
      280,
      408,
      480,
      168,
      308,
      448,
      532,
      180,
      338,
      504,
      588,
      196,
      364,
      546,
      650,
      224,
      416,
      600,
      700,
      224,
      442,
      644,
      750,
      252,
      476,
      690,
      816,
      270,
      504,
      750,
      900,
      300,
      560,
      810,
      960,
      312,
      588,
      870,
      1050,
      336,
      644,
      952,
      1110,
      360,
      700,
      1020,
      1200,
      390,
      728,
      1050,
      1260,
      420,
      784,
      1140,
      1350,
      450,
      812,
      1200,
      1440,
      480,
      868,
      1290,
      1530,
      510,
      924,
      1350,
      1620,
      540,
      980,
      1440,
      1710,
      570,
      1036,
      1530,
      1800,
      570,
      1064,
      1590,
      1890,
      600,
      1120,
      1680,
      1980,
      630,
      1204,
      1770,
      2100,
      660,
      1260,
      1860,
      2220,
      720,
      1316,
      1950,
      2310,
      750,
      1372,
      2040,
      2430
    ];
    exports.getBlocksCount = function getBlocksCount(version, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case ECLevel.L:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 0];
        case ECLevel.M:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 1];
        case ECLevel.Q:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 2];
        case ECLevel.H:
          return EC_BLOCKS_TABLE[(version - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
    exports.getTotalCodewordsCount = function getTotalCodewordsCount(version, errorCorrectionLevel) {
      switch (errorCorrectionLevel) {
        case ECLevel.L:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 0];
        case ECLevel.M:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 1];
        case ECLevel.Q:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 2];
        case ECLevel.H:
          return EC_CODEWORDS_TABLE[(version - 1) * 4 + 3];
        default:
          return void 0;
      }
    };
  }
});

// node_modules/qrcode/lib/core/galois-field.js
var require_galois_field = __commonJS({
  "node_modules/qrcode/lib/core/galois-field.js"(exports) {
    "use strict";
    var EXP_TABLE = new Uint8Array(512);
    var LOG_TABLE = new Uint8Array(256);
    (function initTables() {
      let x = 1;
      for (let i = 0; i < 255; i++) {
        EXP_TABLE[i] = x;
        LOG_TABLE[x] = i;
        x <<= 1;
        if (x & 256) {
          x ^= 285;
        }
      }
      for (let i = 255; i < 512; i++) {
        EXP_TABLE[i] = EXP_TABLE[i - 255];
      }
    })();
    exports.log = function log(n) {
      if (n < 1) throw new Error("log(" + n + ")");
      return LOG_TABLE[n];
    };
    exports.exp = function exp(n) {
      return EXP_TABLE[n];
    };
    exports.mul = function mul(x, y) {
      if (x === 0 || y === 0) return 0;
      return EXP_TABLE[LOG_TABLE[x] + LOG_TABLE[y]];
    };
  }
});

// node_modules/qrcode/lib/core/polynomial.js
var require_polynomial = __commonJS({
  "node_modules/qrcode/lib/core/polynomial.js"(exports) {
    "use strict";
    var GF = require_galois_field();
    exports.mul = function mul(p1, p2) {
      const coeff = new Uint8Array(p1.length + p2.length - 1);
      for (let i = 0; i < p1.length; i++) {
        for (let j = 0; j < p2.length; j++) {
          coeff[i + j] ^= GF.mul(p1[i], p2[j]);
        }
      }
      return coeff;
    };
    exports.mod = function mod(divident, divisor) {
      let result = new Uint8Array(divident);
      while (result.length - divisor.length >= 0) {
        const coeff = result[0];
        for (let i = 0; i < divisor.length; i++) {
          result[i] ^= GF.mul(divisor[i], coeff);
        }
        let offset = 0;
        while (offset < result.length && result[offset] === 0) offset++;
        result = result.slice(offset);
      }
      return result;
    };
    exports.generateECPolynomial = function generateECPolynomial(degree) {
      let poly = new Uint8Array([1]);
      for (let i = 0; i < degree; i++) {
        poly = exports.mul(poly, new Uint8Array([1, GF.exp(i)]));
      }
      return poly;
    };
  }
});

// node_modules/qrcode/lib/core/reed-solomon-encoder.js
var require_reed_solomon_encoder = __commonJS({
  "node_modules/qrcode/lib/core/reed-solomon-encoder.js"(exports, module) {
    "use strict";
    var Polynomial = require_polynomial();
    function ReedSolomonEncoder(degree) {
      this.genPoly = void 0;
      this.degree = degree;
      if (this.degree) this.initialize(this.degree);
    }
    ReedSolomonEncoder.prototype.initialize = function initialize(degree) {
      this.degree = degree;
      this.genPoly = Polynomial.generateECPolynomial(this.degree);
    };
    ReedSolomonEncoder.prototype.encode = function encode(data) {
      if (!this.genPoly) {
        throw new Error("Encoder not initialized");
      }
      const paddedData = new Uint8Array(data.length + this.degree);
      paddedData.set(data);
      const remainder = Polynomial.mod(paddedData, this.genPoly);
      const start = this.degree - remainder.length;
      if (start > 0) {
        const buff = new Uint8Array(this.degree);
        buff.set(remainder, start);
        return buff;
      }
      return remainder;
    };
    module.exports = ReedSolomonEncoder;
  }
});

// node_modules/qrcode/lib/core/version-check.js
var require_version_check = __commonJS({
  "node_modules/qrcode/lib/core/version-check.js"(exports) {
    "use strict";
    exports.isValid = function isValid(version) {
      return !isNaN(version) && version >= 1 && version <= 40;
    };
  }
});

// node_modules/qrcode/lib/core/regex.js
var require_regex = __commonJS({
  "node_modules/qrcode/lib/core/regex.js"(exports) {
    "use strict";
    var numeric = "[0-9]+";
    var alphanumeric = "[A-Z $%*+\\-./:]+";
    var kanji = "(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";
    kanji = kanji.replace(/u/g, "\\u");
    var byte = "(?:(?![A-Z0-9 $%*+\\-./:]|" + kanji + ")(?:.|[\r\n]))+";
    exports.KANJI = new RegExp(kanji, "g");
    exports.BYTE_KANJI = new RegExp("[^A-Z0-9 $%*+\\-./:]+", "g");
    exports.BYTE = new RegExp(byte, "g");
    exports.NUMERIC = new RegExp(numeric, "g");
    exports.ALPHANUMERIC = new RegExp(alphanumeric, "g");
    var TEST_KANJI = new RegExp("^" + kanji + "$");
    var TEST_NUMERIC = new RegExp("^" + numeric + "$");
    var TEST_ALPHANUMERIC = new RegExp("^[A-Z0-9 $%*+\\-./:]+$");
    exports.testKanji = function testKanji(str) {
      return TEST_KANJI.test(str);
    };
    exports.testNumeric = function testNumeric(str) {
      return TEST_NUMERIC.test(str);
    };
    exports.testAlphanumeric = function testAlphanumeric(str) {
      return TEST_ALPHANUMERIC.test(str);
    };
  }
});

// node_modules/qrcode/lib/core/mode.js
var require_mode = __commonJS({
  "node_modules/qrcode/lib/core/mode.js"(exports) {
    "use strict";
    var VersionCheck = require_version_check();
    var Regex = require_regex();
    exports.NUMERIC = {
      id: "Numeric",
      bit: 1 << 0,
      ccBits: [10, 12, 14]
    };
    exports.ALPHANUMERIC = {
      id: "Alphanumeric",
      bit: 1 << 1,
      ccBits: [9, 11, 13]
    };
    exports.BYTE = {
      id: "Byte",
      bit: 1 << 2,
      ccBits: [8, 16, 16]
    };
    exports.KANJI = {
      id: "Kanji",
      bit: 1 << 3,
      ccBits: [8, 10, 12]
    };
    exports.MIXED = {
      bit: -1
    };
    exports.getCharCountIndicator = function getCharCountIndicator(mode, version) {
      if (!mode.ccBits) throw new Error("Invalid mode: " + mode);
      if (!VersionCheck.isValid(version)) {
        throw new Error("Invalid version: " + version);
      }
      if (version >= 1 && version < 10) return mode.ccBits[0];
      else if (version < 27) return mode.ccBits[1];
      return mode.ccBits[2];
    };
    exports.getBestModeForData = function getBestModeForData(dataStr) {
      if (Regex.testNumeric(dataStr)) return exports.NUMERIC;
      else if (Regex.testAlphanumeric(dataStr)) return exports.ALPHANUMERIC;
      else if (Regex.testKanji(dataStr)) return exports.KANJI;
      else return exports.BYTE;
    };
    exports.toString = function toString(mode) {
      if (mode && mode.id) return mode.id;
      throw new Error("Invalid mode");
    };
    exports.isValid = function isValid(mode) {
      return mode && mode.bit && mode.ccBits;
    };
    function fromString(string) {
      if (typeof string !== "string") {
        throw new Error("Param is not a string");
      }
      const lcStr = string.toLowerCase();
      switch (lcStr) {
        case "numeric":
          return exports.NUMERIC;
        case "alphanumeric":
          return exports.ALPHANUMERIC;
        case "kanji":
          return exports.KANJI;
        case "byte":
          return exports.BYTE;
        default:
          throw new Error("Unknown mode: " + string);
      }
    }
    exports.from = function from(value, defaultValue) {
      if (exports.isValid(value)) {
        return value;
      }
      try {
        return fromString(value);
      } catch (e) {
        return defaultValue;
      }
    };
  }
});

// node_modules/qrcode/lib/core/version.js
var require_version = __commonJS({
  "node_modules/qrcode/lib/core/version.js"(exports) {
    "use strict";
    var Utils = require_utils();
    var ECCode = require_error_correction_code();
    var ECLevel = require_error_correction_level();
    var Mode = require_mode();
    var VersionCheck = require_version_check();
    var G18 = 1 << 12 | 1 << 11 | 1 << 10 | 1 << 9 | 1 << 8 | 1 << 5 | 1 << 2 | 1 << 0;
    var G18_BCH = Utils.getBCHDigit(G18);
    function getBestVersionForDataLength(mode, length, errorCorrectionLevel) {
      for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
        if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, mode)) {
          return currentVersion;
        }
      }
      return void 0;
    }
    function getReservedBitsCount(mode, version) {
      return Mode.getCharCountIndicator(mode, version) + 4;
    }
    function getTotalBitsFromDataArray(segments, version) {
      let totalBits = 0;
      segments.forEach(function(data) {
        const reservedBits = getReservedBitsCount(data.mode, version);
        totalBits += reservedBits + data.getBitsLength();
      });
      return totalBits;
    }
    function getBestVersionForMixedData(segments, errorCorrectionLevel) {
      for (let currentVersion = 1; currentVersion <= 40; currentVersion++) {
        const length = getTotalBitsFromDataArray(segments, currentVersion);
        if (length <= exports.getCapacity(currentVersion, errorCorrectionLevel, Mode.MIXED)) {
          return currentVersion;
        }
      }
      return void 0;
    }
    exports.from = function from(value, defaultValue) {
      if (VersionCheck.isValid(value)) {
        return parseInt(value, 10);
      }
      return defaultValue;
    };
    exports.getCapacity = function getCapacity(version, errorCorrectionLevel, mode) {
      if (!VersionCheck.isValid(version)) {
        throw new Error("Invalid QR Code version");
      }
      if (typeof mode === "undefined") mode = Mode.BYTE;
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
      if (mode === Mode.MIXED) return dataTotalCodewordsBits;
      const usableBits = dataTotalCodewordsBits - getReservedBitsCount(mode, version);
      switch (mode) {
        case Mode.NUMERIC:
          return Math.floor(usableBits / 10 * 3);
        case Mode.ALPHANUMERIC:
          return Math.floor(usableBits / 11 * 2);
        case Mode.KANJI:
          return Math.floor(usableBits / 13);
        case Mode.BYTE:
        default:
          return Math.floor(usableBits / 8);
      }
    };
    exports.getBestVersionForData = function getBestVersionForData(data, errorCorrectionLevel) {
      let seg;
      const ecl = ECLevel.from(errorCorrectionLevel, ECLevel.M);
      if (Array.isArray(data)) {
        if (data.length > 1) {
          return getBestVersionForMixedData(data, ecl);
        }
        if (data.length === 0) {
          return 1;
        }
        seg = data[0];
      } else {
        seg = data;
      }
      return getBestVersionForDataLength(seg.mode, seg.getLength(), ecl);
    };
    exports.getEncodedBits = function getEncodedBits(version) {
      if (!VersionCheck.isValid(version) || version < 7) {
        throw new Error("Invalid QR Code version");
      }
      let d = version << 12;
      while (Utils.getBCHDigit(d) - G18_BCH >= 0) {
        d ^= G18 << Utils.getBCHDigit(d) - G18_BCH;
      }
      return version << 12 | d;
    };
  }
});

// node_modules/qrcode/lib/core/format-info.js
var require_format_info = __commonJS({
  "node_modules/qrcode/lib/core/format-info.js"(exports) {
    "use strict";
    var Utils = require_utils();
    var G15 = 1 << 10 | 1 << 8 | 1 << 5 | 1 << 4 | 1 << 2 | 1 << 1 | 1 << 0;
    var G15_MASK = 1 << 14 | 1 << 12 | 1 << 10 | 1 << 4 | 1 << 1;
    var G15_BCH = Utils.getBCHDigit(G15);
    exports.getEncodedBits = function getEncodedBits(errorCorrectionLevel, mask) {
      const data = errorCorrectionLevel.bit << 3 | mask;
      let d = data << 10;
      while (Utils.getBCHDigit(d) - G15_BCH >= 0) {
        d ^= G15 << Utils.getBCHDigit(d) - G15_BCH;
      }
      return (data << 10 | d) ^ G15_MASK;
    };
  }
});

// node_modules/qrcode/lib/core/numeric-data.js
var require_numeric_data = __commonJS({
  "node_modules/qrcode/lib/core/numeric-data.js"(exports, module) {
    "use strict";
    var Mode = require_mode();
    function NumericData(data) {
      this.mode = Mode.NUMERIC;
      this.data = data.toString();
    }
    NumericData.getBitsLength = function getBitsLength(length) {
      return 10 * Math.floor(length / 3) + (length % 3 ? length % 3 * 3 + 1 : 0);
    };
    NumericData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    NumericData.prototype.getBitsLength = function getBitsLength() {
      return NumericData.getBitsLength(this.data.length);
    };
    NumericData.prototype.write = function write(bitBuffer) {
      let i, group, value;
      for (i = 0; i + 3 <= this.data.length; i += 3) {
        group = this.data.substr(i, 3);
        value = parseInt(group, 10);
        bitBuffer.put(value, 10);
      }
      const remainingNum = this.data.length - i;
      if (remainingNum > 0) {
        group = this.data.substr(i);
        value = parseInt(group, 10);
        bitBuffer.put(value, remainingNum * 3 + 1);
      }
    };
    module.exports = NumericData;
  }
});

// node_modules/qrcode/lib/core/alphanumeric-data.js
var require_alphanumeric_data = __commonJS({
  "node_modules/qrcode/lib/core/alphanumeric-data.js"(exports, module) {
    "use strict";
    var Mode = require_mode();
    var ALPHA_NUM_CHARS = [
      "0",
      "1",
      "2",
      "3",
      "4",
      "5",
      "6",
      "7",
      "8",
      "9",
      "A",
      "B",
      "C",
      "D",
      "E",
      "F",
      "G",
      "H",
      "I",
      "J",
      "K",
      "L",
      "M",
      "N",
      "O",
      "P",
      "Q",
      "R",
      "S",
      "T",
      "U",
      "V",
      "W",
      "X",
      "Y",
      "Z",
      " ",
      "$",
      "%",
      "*",
      "+",
      "-",
      ".",
      "/",
      ":"
    ];
    function AlphanumericData(data) {
      this.mode = Mode.ALPHANUMERIC;
      this.data = data;
    }
    AlphanumericData.getBitsLength = function getBitsLength(length) {
      return 11 * Math.floor(length / 2) + 6 * (length % 2);
    };
    AlphanumericData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    AlphanumericData.prototype.getBitsLength = function getBitsLength() {
      return AlphanumericData.getBitsLength(this.data.length);
    };
    AlphanumericData.prototype.write = function write(bitBuffer) {
      let i;
      for (i = 0; i + 2 <= this.data.length; i += 2) {
        let value = ALPHA_NUM_CHARS.indexOf(this.data[i]) * 45;
        value += ALPHA_NUM_CHARS.indexOf(this.data[i + 1]);
        bitBuffer.put(value, 11);
      }
      if (this.data.length % 2) {
        bitBuffer.put(ALPHA_NUM_CHARS.indexOf(this.data[i]), 6);
      }
    };
    module.exports = AlphanumericData;
  }
});

// node_modules/qrcode/lib/core/byte-data.js
var require_byte_data = __commonJS({
  "node_modules/qrcode/lib/core/byte-data.js"(exports, module) {
    "use strict";
    var Mode = require_mode();
    function ByteData(data) {
      this.mode = Mode.BYTE;
      if (typeof data === "string") {
        this.data = new TextEncoder().encode(data);
      } else {
        this.data = new Uint8Array(data);
      }
    }
    ByteData.getBitsLength = function getBitsLength(length) {
      return length * 8;
    };
    ByteData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    ByteData.prototype.getBitsLength = function getBitsLength() {
      return ByteData.getBitsLength(this.data.length);
    };
    ByteData.prototype.write = function(bitBuffer) {
      for (let i = 0, l = this.data.length; i < l; i++) {
        bitBuffer.put(this.data[i], 8);
      }
    };
    module.exports = ByteData;
  }
});

// node_modules/qrcode/lib/core/kanji-data.js
var require_kanji_data = __commonJS({
  "node_modules/qrcode/lib/core/kanji-data.js"(exports, module) {
    "use strict";
    var Mode = require_mode();
    var Utils = require_utils();
    function KanjiData(data) {
      this.mode = Mode.KANJI;
      this.data = data;
    }
    KanjiData.getBitsLength = function getBitsLength(length) {
      return length * 13;
    };
    KanjiData.prototype.getLength = function getLength() {
      return this.data.length;
    };
    KanjiData.prototype.getBitsLength = function getBitsLength() {
      return KanjiData.getBitsLength(this.data.length);
    };
    KanjiData.prototype.write = function(bitBuffer) {
      let i;
      for (i = 0; i < this.data.length; i++) {
        let value = Utils.toSJIS(this.data[i]);
        if (value >= 33088 && value <= 40956) {
          value -= 33088;
        } else if (value >= 57408 && value <= 60351) {
          value -= 49472;
        } else {
          throw new Error(
            "Invalid SJIS character: " + this.data[i] + "\nMake sure your charset is UTF-8"
          );
        }
        value = (value >>> 8 & 255) * 192 + (value & 255);
        bitBuffer.put(value, 13);
      }
    };
    module.exports = KanjiData;
  }
});

// node_modules/dijkstrajs/dijkstra.js
var require_dijkstra = __commonJS({
  "node_modules/dijkstrajs/dijkstra.js"(exports, module) {
    "use strict";
    var dijkstra = {
      single_source_shortest_paths: function(graph, s, d) {
        var predecessors = {};
        var costs = {};
        costs[s] = 0;
        var open = dijkstra.PriorityQueue.make();
        open.push(s, 0);
        var closest, u, v, cost_of_s_to_u, adjacent_nodes, cost_of_e, cost_of_s_to_u_plus_cost_of_e, cost_of_s_to_v, first_visit;
        while (!open.empty()) {
          closest = open.pop();
          u = closest.value;
          cost_of_s_to_u = closest.cost;
          adjacent_nodes = graph[u] || {};
          for (v in adjacent_nodes) {
            if (adjacent_nodes.hasOwnProperty(v)) {
              cost_of_e = adjacent_nodes[v];
              cost_of_s_to_u_plus_cost_of_e = cost_of_s_to_u + cost_of_e;
              cost_of_s_to_v = costs[v];
              first_visit = typeof costs[v] === "undefined";
              if (first_visit || cost_of_s_to_v > cost_of_s_to_u_plus_cost_of_e) {
                costs[v] = cost_of_s_to_u_plus_cost_of_e;
                open.push(v, cost_of_s_to_u_plus_cost_of_e);
                predecessors[v] = u;
              }
            }
          }
        }
        if (typeof d !== "undefined" && typeof costs[d] === "undefined") {
          var msg = ["Could not find a path from ", s, " to ", d, "."].join("");
          throw new Error(msg);
        }
        return predecessors;
      },
      extract_shortest_path_from_predecessor_list: function(predecessors, d) {
        var nodes = [];
        var u = d;
        var predecessor;
        while (u) {
          nodes.push(u);
          predecessor = predecessors[u];
          u = predecessors[u];
        }
        nodes.reverse();
        return nodes;
      },
      find_path: function(graph, s, d) {
        var predecessors = dijkstra.single_source_shortest_paths(graph, s, d);
        return dijkstra.extract_shortest_path_from_predecessor_list(
          predecessors,
          d
        );
      },
      /**
       * A very naive priority queue implementation.
       */
      PriorityQueue: {
        make: function(opts) {
          var T = dijkstra.PriorityQueue, t = {}, key;
          opts = opts || {};
          for (key in T) {
            if (T.hasOwnProperty(key)) {
              t[key] = T[key];
            }
          }
          t.queue = [];
          t.sorter = opts.sorter || T.default_sorter;
          return t;
        },
        default_sorter: function(a, b) {
          return a.cost - b.cost;
        },
        /**
         * Add a new item to the queue and ensure the highest priority element
         * is at the front of the queue.
         */
        push: function(value, cost) {
          var item = { value, cost };
          this.queue.push(item);
          this.queue.sort(this.sorter);
        },
        /**
         * Return the highest priority element in the queue.
         */
        pop: function() {
          return this.queue.shift();
        },
        empty: function() {
          return this.queue.length === 0;
        }
      }
    };
    if (typeof module !== "undefined") {
      module.exports = dijkstra;
    }
  }
});

// node_modules/qrcode/lib/core/segments.js
var require_segments = __commonJS({
  "node_modules/qrcode/lib/core/segments.js"(exports) {
    "use strict";
    var Mode = require_mode();
    var NumericData = require_numeric_data();
    var AlphanumericData = require_alphanumeric_data();
    var ByteData = require_byte_data();
    var KanjiData = require_kanji_data();
    var Regex = require_regex();
    var Utils = require_utils();
    var dijkstra = require_dijkstra();
    function getStringByteLength(str) {
      return unescape(encodeURIComponent(str)).length;
    }
    function getSegments(regex, mode, str) {
      const segments = [];
      let result;
      while ((result = regex.exec(str)) !== null) {
        segments.push({
          data: result[0],
          index: result.index,
          mode,
          length: result[0].length
        });
      }
      return segments;
    }
    function getSegmentsFromString(dataStr) {
      const numSegs = getSegments(Regex.NUMERIC, Mode.NUMERIC, dataStr);
      const alphaNumSegs = getSegments(Regex.ALPHANUMERIC, Mode.ALPHANUMERIC, dataStr);
      let byteSegs;
      let kanjiSegs;
      if (Utils.isKanjiModeEnabled()) {
        byteSegs = getSegments(Regex.BYTE, Mode.BYTE, dataStr);
        kanjiSegs = getSegments(Regex.KANJI, Mode.KANJI, dataStr);
      } else {
        byteSegs = getSegments(Regex.BYTE_KANJI, Mode.BYTE, dataStr);
        kanjiSegs = [];
      }
      const segs = numSegs.concat(alphaNumSegs, byteSegs, kanjiSegs);
      return segs.sort(function(s1, s2) {
        return s1.index - s2.index;
      }).map(function(obj) {
        return {
          data: obj.data,
          mode: obj.mode,
          length: obj.length
        };
      });
    }
    function getSegmentBitsLength(length, mode) {
      switch (mode) {
        case Mode.NUMERIC:
          return NumericData.getBitsLength(length);
        case Mode.ALPHANUMERIC:
          return AlphanumericData.getBitsLength(length);
        case Mode.KANJI:
          return KanjiData.getBitsLength(length);
        case Mode.BYTE:
          return ByteData.getBitsLength(length);
      }
    }
    function mergeSegments(segs) {
      return segs.reduce(function(acc, curr) {
        const prevSeg = acc.length - 1 >= 0 ? acc[acc.length - 1] : null;
        if (prevSeg && prevSeg.mode === curr.mode) {
          acc[acc.length - 1].data += curr.data;
          return acc;
        }
        acc.push(curr);
        return acc;
      }, []);
    }
    function buildNodes(segs) {
      const nodes = [];
      for (let i = 0; i < segs.length; i++) {
        const seg = segs[i];
        switch (seg.mode) {
          case Mode.NUMERIC:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.ALPHANUMERIC, length: seg.length },
              { data: seg.data, mode: Mode.BYTE, length: seg.length }
            ]);
            break;
          case Mode.ALPHANUMERIC:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.BYTE, length: seg.length }
            ]);
            break;
          case Mode.KANJI:
            nodes.push([
              seg,
              { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
            ]);
            break;
          case Mode.BYTE:
            nodes.push([
              { data: seg.data, mode: Mode.BYTE, length: getStringByteLength(seg.data) }
            ]);
        }
      }
      return nodes;
    }
    function buildGraph(nodes, version) {
      const table = {};
      const graph = { start: {} };
      let prevNodeIds = ["start"];
      for (let i = 0; i < nodes.length; i++) {
        const nodeGroup = nodes[i];
        const currentNodeIds = [];
        for (let j = 0; j < nodeGroup.length; j++) {
          const node = nodeGroup[j];
          const key = "" + i + j;
          currentNodeIds.push(key);
          table[key] = { node, lastCount: 0 };
          graph[key] = {};
          for (let n = 0; n < prevNodeIds.length; n++) {
            const prevNodeId = prevNodeIds[n];
            if (table[prevNodeId] && table[prevNodeId].node.mode === node.mode) {
              graph[prevNodeId][key] = getSegmentBitsLength(table[prevNodeId].lastCount + node.length, node.mode) - getSegmentBitsLength(table[prevNodeId].lastCount, node.mode);
              table[prevNodeId].lastCount += node.length;
            } else {
              if (table[prevNodeId]) table[prevNodeId].lastCount = node.length;
              graph[prevNodeId][key] = getSegmentBitsLength(node.length, node.mode) + 4 + Mode.getCharCountIndicator(node.mode, version);
            }
          }
        }
        prevNodeIds = currentNodeIds;
      }
      for (let n = 0; n < prevNodeIds.length; n++) {
        graph[prevNodeIds[n]].end = 0;
      }
      return { map: graph, table };
    }
    function buildSingleSegment(data, modesHint) {
      let mode;
      const bestMode = Mode.getBestModeForData(data);
      mode = Mode.from(modesHint, bestMode);
      if (mode !== Mode.BYTE && mode.bit < bestMode.bit) {
        throw new Error('"' + data + '" cannot be encoded with mode ' + Mode.toString(mode) + ".\n Suggested mode is: " + Mode.toString(bestMode));
      }
      if (mode === Mode.KANJI && !Utils.isKanjiModeEnabled()) {
        mode = Mode.BYTE;
      }
      switch (mode) {
        case Mode.NUMERIC:
          return new NumericData(data);
        case Mode.ALPHANUMERIC:
          return new AlphanumericData(data);
        case Mode.KANJI:
          return new KanjiData(data);
        case Mode.BYTE:
          return new ByteData(data);
      }
    }
    exports.fromArray = function fromArray(array) {
      return array.reduce(function(acc, seg) {
        if (typeof seg === "string") {
          acc.push(buildSingleSegment(seg, null));
        } else if (seg.data) {
          acc.push(buildSingleSegment(seg.data, seg.mode));
        }
        return acc;
      }, []);
    };
    exports.fromString = function fromString(data, version) {
      const segs = getSegmentsFromString(data, Utils.isKanjiModeEnabled());
      const nodes = buildNodes(segs);
      const graph = buildGraph(nodes, version);
      const path = dijkstra.find_path(graph.map, "start", "end");
      const optimizedSegs = [];
      for (let i = 1; i < path.length - 1; i++) {
        optimizedSegs.push(graph.table[path[i]].node);
      }
      return exports.fromArray(mergeSegments(optimizedSegs));
    };
    exports.rawSplit = function rawSplit(data) {
      return exports.fromArray(
        getSegmentsFromString(data, Utils.isKanjiModeEnabled())
      );
    };
  }
});

// node_modules/qrcode/lib/core/qrcode.js
var require_qrcode = __commonJS({
  "node_modules/qrcode/lib/core/qrcode.js"(exports) {
    "use strict";
    var Utils = require_utils();
    var ECLevel = require_error_correction_level();
    var BitBuffer = require_bit_buffer();
    var BitMatrix = require_bit_matrix();
    var AlignmentPattern = require_alignment_pattern();
    var FinderPattern = require_finder_pattern();
    var MaskPattern = require_mask_pattern();
    var ECCode = require_error_correction_code();
    var ReedSolomonEncoder = require_reed_solomon_encoder();
    var Version = require_version();
    var FormatInfo = require_format_info();
    var Mode = require_mode();
    var Segments = require_segments();
    function setupFinderPattern(matrix, version) {
      const size = matrix.size;
      const pos = FinderPattern.getPositions(version);
      for (let i = 0; i < pos.length; i++) {
        const row = pos[i][0];
        const col = pos[i][1];
        for (let r = -1; r <= 7; r++) {
          if (row + r <= -1 || size <= row + r) continue;
          for (let c = -1; c <= 7; c++) {
            if (col + c <= -1 || size <= col + c) continue;
            if (r >= 0 && r <= 6 && (c === 0 || c === 6) || c >= 0 && c <= 6 && (r === 0 || r === 6) || r >= 2 && r <= 4 && c >= 2 && c <= 4) {
              matrix.set(row + r, col + c, true, true);
            } else {
              matrix.set(row + r, col + c, false, true);
            }
          }
        }
      }
    }
    function setupTimingPattern(matrix) {
      const size = matrix.size;
      for (let r = 8; r < size - 8; r++) {
        const value = r % 2 === 0;
        matrix.set(r, 6, value, true);
        matrix.set(6, r, value, true);
      }
    }
    function setupAlignmentPattern(matrix, version) {
      const pos = AlignmentPattern.getPositions(version);
      for (let i = 0; i < pos.length; i++) {
        const row = pos[i][0];
        const col = pos[i][1];
        for (let r = -2; r <= 2; r++) {
          for (let c = -2; c <= 2; c++) {
            if (r === -2 || r === 2 || c === -2 || c === 2 || r === 0 && c === 0) {
              matrix.set(row + r, col + c, true, true);
            } else {
              matrix.set(row + r, col + c, false, true);
            }
          }
        }
      }
    }
    function setupVersionInfo(matrix, version) {
      const size = matrix.size;
      const bits = Version.getEncodedBits(version);
      let row, col, mod;
      for (let i = 0; i < 18; i++) {
        row = Math.floor(i / 3);
        col = i % 3 + size - 8 - 3;
        mod = (bits >> i & 1) === 1;
        matrix.set(row, col, mod, true);
        matrix.set(col, row, mod, true);
      }
    }
    function setupFormatInfo(matrix, errorCorrectionLevel, maskPattern) {
      const size = matrix.size;
      const bits = FormatInfo.getEncodedBits(errorCorrectionLevel, maskPattern);
      let i, mod;
      for (i = 0; i < 15; i++) {
        mod = (bits >> i & 1) === 1;
        if (i < 6) {
          matrix.set(i, 8, mod, true);
        } else if (i < 8) {
          matrix.set(i + 1, 8, mod, true);
        } else {
          matrix.set(size - 15 + i, 8, mod, true);
        }
        if (i < 8) {
          matrix.set(8, size - i - 1, mod, true);
        } else if (i < 9) {
          matrix.set(8, 15 - i - 1 + 1, mod, true);
        } else {
          matrix.set(8, 15 - i - 1, mod, true);
        }
      }
      matrix.set(size - 8, 8, 1, true);
    }
    function setupData(matrix, data) {
      const size = matrix.size;
      let inc = -1;
      let row = size - 1;
      let bitIndex = 7;
      let byteIndex = 0;
      for (let col = size - 1; col > 0; col -= 2) {
        if (col === 6) col--;
        while (true) {
          for (let c = 0; c < 2; c++) {
            if (!matrix.isReserved(row, col - c)) {
              let dark = false;
              if (byteIndex < data.length) {
                dark = (data[byteIndex] >>> bitIndex & 1) === 1;
              }
              matrix.set(row, col - c, dark);
              bitIndex--;
              if (bitIndex === -1) {
                byteIndex++;
                bitIndex = 7;
              }
            }
          }
          row += inc;
          if (row < 0 || size <= row) {
            row -= inc;
            inc = -inc;
            break;
          }
        }
      }
    }
    function createData(version, errorCorrectionLevel, segments) {
      const buffer = new BitBuffer();
      segments.forEach(function(data) {
        buffer.put(data.mode.bit, 4);
        buffer.put(data.getLength(), Mode.getCharCountIndicator(data.mode, version));
        data.write(buffer);
      });
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewordsBits = (totalCodewords - ecTotalCodewords) * 8;
      if (buffer.getLengthInBits() + 4 <= dataTotalCodewordsBits) {
        buffer.put(0, 4);
      }
      while (buffer.getLengthInBits() % 8 !== 0) {
        buffer.putBit(0);
      }
      const remainingByte = (dataTotalCodewordsBits - buffer.getLengthInBits()) / 8;
      for (let i = 0; i < remainingByte; i++) {
        buffer.put(i % 2 ? 17 : 236, 8);
      }
      return createCodewords(buffer, version, errorCorrectionLevel);
    }
    function createCodewords(bitBuffer, version, errorCorrectionLevel) {
      const totalCodewords = Utils.getSymbolTotalCodewords(version);
      const ecTotalCodewords = ECCode.getTotalCodewordsCount(version, errorCorrectionLevel);
      const dataTotalCodewords = totalCodewords - ecTotalCodewords;
      const ecTotalBlocks = ECCode.getBlocksCount(version, errorCorrectionLevel);
      const blocksInGroup2 = totalCodewords % ecTotalBlocks;
      const blocksInGroup1 = ecTotalBlocks - blocksInGroup2;
      const totalCodewordsInGroup1 = Math.floor(totalCodewords / ecTotalBlocks);
      const dataCodewordsInGroup1 = Math.floor(dataTotalCodewords / ecTotalBlocks);
      const dataCodewordsInGroup2 = dataCodewordsInGroup1 + 1;
      const ecCount = totalCodewordsInGroup1 - dataCodewordsInGroup1;
      const rs = new ReedSolomonEncoder(ecCount);
      let offset = 0;
      const dcData = new Array(ecTotalBlocks);
      const ecData = new Array(ecTotalBlocks);
      let maxDataSize = 0;
      const buffer = new Uint8Array(bitBuffer.buffer);
      for (let b = 0; b < ecTotalBlocks; b++) {
        const dataSize = b < blocksInGroup1 ? dataCodewordsInGroup1 : dataCodewordsInGroup2;
        dcData[b] = buffer.slice(offset, offset + dataSize);
        ecData[b] = rs.encode(dcData[b]);
        offset += dataSize;
        maxDataSize = Math.max(maxDataSize, dataSize);
      }
      const data = new Uint8Array(totalCodewords);
      let index = 0;
      let i, r;
      for (i = 0; i < maxDataSize; i++) {
        for (r = 0; r < ecTotalBlocks; r++) {
          if (i < dcData[r].length) {
            data[index++] = dcData[r][i];
          }
        }
      }
      for (i = 0; i < ecCount; i++) {
        for (r = 0; r < ecTotalBlocks; r++) {
          data[index++] = ecData[r][i];
        }
      }
      return data;
    }
    function createSymbol(data, version, errorCorrectionLevel, maskPattern) {
      let segments;
      if (Array.isArray(data)) {
        segments = Segments.fromArray(data);
      } else if (typeof data === "string") {
        let estimatedVersion = version;
        if (!estimatedVersion) {
          const rawSegments = Segments.rawSplit(data);
          estimatedVersion = Version.getBestVersionForData(rawSegments, errorCorrectionLevel);
        }
        segments = Segments.fromString(data, estimatedVersion || 40);
      } else {
        throw new Error("Invalid data");
      }
      const bestVersion = Version.getBestVersionForData(segments, errorCorrectionLevel);
      if (!bestVersion) {
        throw new Error("The amount of data is too big to be stored in a QR Code");
      }
      if (!version) {
        version = bestVersion;
      } else if (version < bestVersion) {
        throw new Error(
          "\nThe chosen QR Code version cannot contain this amount of data.\nMinimum version required to store current data is: " + bestVersion + ".\n"
        );
      }
      const dataBits = createData(version, errorCorrectionLevel, segments);
      const moduleCount = Utils.getSymbolSize(version);
      const modules = new BitMatrix(moduleCount);
      setupFinderPattern(modules, version);
      setupTimingPattern(modules);
      setupAlignmentPattern(modules, version);
      setupFormatInfo(modules, errorCorrectionLevel, 0);
      if (version >= 7) {
        setupVersionInfo(modules, version);
      }
      setupData(modules, dataBits);
      if (isNaN(maskPattern)) {
        maskPattern = MaskPattern.getBestMask(
          modules,
          setupFormatInfo.bind(null, modules, errorCorrectionLevel)
        );
      }
      MaskPattern.applyMask(maskPattern, modules);
      setupFormatInfo(modules, errorCorrectionLevel, maskPattern);
      return {
        modules,
        version,
        errorCorrectionLevel,
        maskPattern,
        segments
      };
    }
    exports.create = function create(data, options) {
      if (typeof data === "undefined" || data === "") {
        throw new Error("No input text");
      }
      let errorCorrectionLevel = ECLevel.M;
      let version;
      let mask;
      if (typeof options !== "undefined") {
        errorCorrectionLevel = ECLevel.from(options.errorCorrectionLevel, ECLevel.M);
        version = Version.from(options.version);
        mask = MaskPattern.from(options.maskPattern);
        if (options.toSJISFunc) {
          Utils.setToSJISFunction(options.toSJISFunc);
        }
      }
      return createSymbol(data, version, errorCorrectionLevel, mask);
    };
  }
});

// node_modules/qrcode/lib/renderer/utils.js
var require_utils2 = __commonJS({
  "node_modules/qrcode/lib/renderer/utils.js"(exports) {
    "use strict";
    function hex2rgba(hex) {
      if (typeof hex === "number") {
        hex = hex.toString();
      }
      if (typeof hex !== "string") {
        throw new Error("Color should be defined as hex string");
      }
      let hexCode = hex.slice().replace("#", "").split("");
      if (hexCode.length < 3 || hexCode.length === 5 || hexCode.length > 8) {
        throw new Error("Invalid hex color: " + hex);
      }
      if (hexCode.length === 3 || hexCode.length === 4) {
        hexCode = Array.prototype.concat.apply([], hexCode.map(function(c) {
          return [c, c];
        }));
      }
      if (hexCode.length === 6) hexCode.push("F", "F");
      const hexValue = parseInt(hexCode.join(""), 16);
      return {
        r: hexValue >> 24 & 255,
        g: hexValue >> 16 & 255,
        b: hexValue >> 8 & 255,
        a: hexValue & 255,
        hex: "#" + hexCode.slice(0, 6).join("")
      };
    }
    exports.getOptions = function getOptions(options) {
      if (!options) options = {};
      if (!options.color) options.color = {};
      const margin = typeof options.margin === "undefined" || options.margin === null || options.margin < 0 ? 4 : options.margin;
      const width = options.width && options.width >= 21 ? options.width : void 0;
      const scale = options.scale || 4;
      return {
        width,
        scale: width ? 4 : scale,
        margin,
        color: {
          dark: hex2rgba(options.color.dark || "#000000ff"),
          light: hex2rgba(options.color.light || "#ffffffff")
        },
        type: options.type,
        rendererOpts: options.rendererOpts || {}
      };
    };
    exports.getScale = function getScale(qrSize, opts) {
      return opts.width && opts.width >= qrSize + opts.margin * 2 ? opts.width / (qrSize + opts.margin * 2) : opts.scale;
    };
    exports.getImageWidth = function getImageWidth(qrSize, opts) {
      const scale = exports.getScale(qrSize, opts);
      return Math.floor((qrSize + opts.margin * 2) * scale);
    };
    exports.qrToImageData = function qrToImageData(imgData, qr, opts) {
      const size = qr.modules.size;
      const data = qr.modules.data;
      const scale = exports.getScale(size, opts);
      const symbolSize = Math.floor((size + opts.margin * 2) * scale);
      const scaledMargin = opts.margin * scale;
      const palette = [opts.color.light, opts.color.dark];
      for (let i = 0; i < symbolSize; i++) {
        for (let j = 0; j < symbolSize; j++) {
          let posDst = (i * symbolSize + j) * 4;
          let pxColor = opts.color.light;
          if (i >= scaledMargin && j >= scaledMargin && i < symbolSize - scaledMargin && j < symbolSize - scaledMargin) {
            const iSrc = Math.floor((i - scaledMargin) / scale);
            const jSrc = Math.floor((j - scaledMargin) / scale);
            pxColor = palette[data[iSrc * size + jSrc] ? 1 : 0];
          }
          imgData[posDst++] = pxColor.r;
          imgData[posDst++] = pxColor.g;
          imgData[posDst++] = pxColor.b;
          imgData[posDst] = pxColor.a;
        }
      }
    };
  }
});

// node_modules/qrcode/lib/renderer/canvas.js
var require_canvas = __commonJS({
  "node_modules/qrcode/lib/renderer/canvas.js"(exports) {
    "use strict";
    var Utils = require_utils2();
    function clearCanvas(ctx, canvas, size) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!canvas.style) canvas.style = {};
      canvas.height = size;
      canvas.width = size;
      canvas.style.height = size + "px";
      canvas.style.width = size + "px";
    }
    function getCanvasElement() {
      try {
        return document.createElement("canvas");
      } catch (e) {
        throw new Error("You need to specify a canvas element");
      }
    }
    exports.render = function render(qrData, canvas, options) {
      let opts = options;
      let canvasEl = canvas;
      if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
        opts = canvas;
        canvas = void 0;
      }
      if (!canvas) {
        canvasEl = getCanvasElement();
      }
      opts = Utils.getOptions(opts);
      const size = Utils.getImageWidth(qrData.modules.size, opts);
      const ctx = canvasEl.getContext("2d");
      const image = ctx.createImageData(size, size);
      Utils.qrToImageData(image.data, qrData, opts);
      clearCanvas(ctx, canvasEl, size);
      ctx.putImageData(image, 0, 0);
      return canvasEl;
    };
    exports.renderToDataURL = function renderToDataURL(qrData, canvas, options) {
      let opts = options;
      if (typeof opts === "undefined" && (!canvas || !canvas.getContext)) {
        opts = canvas;
        canvas = void 0;
      }
      if (!opts) opts = {};
      const canvasEl = exports.render(qrData, canvas, opts);
      const type = opts.type || "image/png";
      const rendererOpts = opts.rendererOpts || {};
      return canvasEl.toDataURL(type, rendererOpts.quality);
    };
  }
});

// node_modules/qrcode/lib/renderer/svg-tag.js
var require_svg_tag = __commonJS({
  "node_modules/qrcode/lib/renderer/svg-tag.js"(exports) {
    "use strict";
    var Utils = require_utils2();
    function getColorAttrib(color, attrib) {
      const alpha = color.a / 255;
      const str = attrib + '="' + color.hex + '"';
      return alpha < 1 ? str + " " + attrib + '-opacity="' + alpha.toFixed(2).slice(1) + '"' : str;
    }
    function svgCmd(cmd, x, y) {
      let str = cmd + x;
      if (typeof y !== "undefined") str += " " + y;
      return str;
    }
    function qrToPath(data, size, margin) {
      let path = "";
      let moveBy = 0;
      let newRow = false;
      let lineLength = 0;
      for (let i = 0; i < data.length; i++) {
        const col = Math.floor(i % size);
        const row = Math.floor(i / size);
        if (!col && !newRow) newRow = true;
        if (data[i]) {
          lineLength++;
          if (!(i > 0 && col > 0 && data[i - 1])) {
            path += newRow ? svgCmd("M", col + margin, 0.5 + row + margin) : svgCmd("m", moveBy, 0);
            moveBy = 0;
            newRow = false;
          }
          if (!(col + 1 < size && data[i + 1])) {
            path += svgCmd("h", lineLength);
            lineLength = 0;
          }
        } else {
          moveBy++;
        }
      }
      return path;
    }
    exports.render = function render(qrData, options, cb) {
      const opts = Utils.getOptions(options);
      const size = qrData.modules.size;
      const data = qrData.modules.data;
      const qrcodesize = size + opts.margin * 2;
      const bg = !opts.color.light.a ? "" : "<path " + getColorAttrib(opts.color.light, "fill") + ' d="M0 0h' + qrcodesize + "v" + qrcodesize + 'H0z"/>';
      const path = "<path " + getColorAttrib(opts.color.dark, "stroke") + ' d="' + qrToPath(data, size, opts.margin) + '"/>';
      const viewBox = 'viewBox="0 0 ' + qrcodesize + " " + qrcodesize + '"';
      const width = !opts.width ? "" : 'width="' + opts.width + '" height="' + opts.width + '" ';
      const svgTag = '<svg xmlns="http://www.w3.org/2000/svg" ' + width + viewBox + ' shape-rendering="crispEdges">' + bg + path + "</svg>\n";
      if (typeof cb === "function") {
        cb(null, svgTag);
      }
      return svgTag;
    };
  }
});

// node_modules/qrcode/lib/browser.js
var require_browser = __commonJS({
  "node_modules/qrcode/lib/browser.js"(exports) {
    "use strict";
    var canPromise = require_can_promise();
    var QRCode2 = require_qrcode();
    var CanvasRenderer = require_canvas();
    var SvgRenderer = require_svg_tag();
    function renderCanvas(renderFunc, canvas, text, opts, cb) {
      const args = [].slice.call(arguments, 1);
      const argsNum = args.length;
      const isLastArgCb = typeof args[argsNum - 1] === "function";
      if (!isLastArgCb && !canPromise()) {
        throw new Error("Callback required as last argument");
      }
      if (isLastArgCb) {
        if (argsNum < 2) {
          throw new Error("Too few arguments provided");
        }
        if (argsNum === 2) {
          cb = text;
          text = canvas;
          canvas = opts = void 0;
        } else if (argsNum === 3) {
          if (canvas.getContext && typeof cb === "undefined") {
            cb = opts;
            opts = void 0;
          } else {
            cb = opts;
            opts = text;
            text = canvas;
            canvas = void 0;
          }
        }
      } else {
        if (argsNum < 1) {
          throw new Error("Too few arguments provided");
        }
        if (argsNum === 1) {
          text = canvas;
          canvas = opts = void 0;
        } else if (argsNum === 2 && !canvas.getContext) {
          opts = text;
          text = canvas;
          canvas = void 0;
        }
        return new Promise(function(resolve, reject) {
          try {
            const data = QRCode2.create(text, opts);
            resolve(renderFunc(data, canvas, opts));
          } catch (e) {
            reject(e);
          }
        });
      }
      try {
        const data = QRCode2.create(text, opts);
        cb(null, renderFunc(data, canvas, opts));
      } catch (e) {
        cb(e);
      }
    }
    exports.create = QRCode2.create;
    exports.toCanvas = renderCanvas.bind(null, CanvasRenderer.render);
    exports.toDataURL = renderCanvas.bind(null, CanvasRenderer.renderToDataURL);
    exports.toString = renderCanvas.bind(null, function(data, _, opts) {
      return SvgRenderer.render(data, opts);
    });
  }
});

// src/app/features/staff/components/qr-code/qr-code.ts
var import_qrcode = __toESM(require_browser());
function QrCode_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElement(0, "rect", 2)(1, "rect", 3);
  }
  if (rf & 2) {
    const f_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275attribute("x", f_r1[0] + 0.5)("y", f_r1[1] + 0.5)("stroke", ctx_r1.color());
    \u0275\u0275advance();
    \u0275\u0275attribute("x", f_r1[0] + 2)("y", f_r1[1] + 2)("fill", ctx_r1.color());
  }
}
var QR_THEMES = {
  forest: { label: "Forest", bg: "#0c3530", fg: "#072622", accent: "#ffbf3c", ink: "#ffffff", sub: "rgba(255,255,255,.72)" },
  marigold: { label: "Marigold", bg: "#ffbf3c", fg: "#072622", accent: "#0c3530", ink: "#072622", sub: "rgba(7,38,34,.75)" },
  paper: { label: "Paper", bg: "#f5f7f3", fg: "#0c3530", accent: "#e5384f", ink: "#0c3530", sub: "rgba(12,53,48,.7)" }
};
var QrCode = class _QrCode {
  data = input.required(...ngDevMode ? [{ debugName: "data" }] : (
    /* istanbul ignore next */
    []
  ));
  color = input("#0c3530", ...ngDevMode ? [{ debugName: "color" }] : (
    /* istanbul ignore next */
    []
  ));
  label = input("QR code", ...ngDevMode ? [{ debugName: "label" }] : (
    /* istanbul ignore next */
    []
  ));
  size = computed(() => import_qrcode.default.create(this.data(), { errorCorrectionLevel: "M" }).modules.size, ...ngDevMode ? [{ debugName: "size" }] : (
    /* istanbul ignore next */
    []
  ));
  matrix = computed(() => import_qrcode.default.create(this.data(), { errorCorrectionLevel: "M" }).modules, ...ngDevMode ? [{ debugName: "matrix" }] : (
    /* istanbul ignore next */
    []
  ));
  quiet = 2;
  box = computed(() => this.size() + this.quiet * 2, ...ngDevMode ? [{ debugName: "box" }] : (
    /* istanbul ignore next */
    []
  ));
  finders = computed(() => {
    const n = this.size(), q = this.quiet;
    return [[q, q], [q + n - 7, q], [q, q + n - 7]];
  }, ...ngDevMode ? [{ debugName: "finders" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Square modules for the data area (most reliable to scan); the three corner patterns are drawn separately above. */
  dots = computed(() => {
    const m = this.matrix(), n = this.size(), q = this.quiet;
    const inFinder = (r, c) => r < 7 && c < 7 || r < 7 && c >= n - 7 || r >= n - 7 && c < 7;
    let d = "";
    for (let r = 0; r < n; r++) {
      for (let c = 0; c < n; c++) {
        if (inFinder(r, c) || !m.get(r, c))
          continue;
        d += `M${c + q} ${r + q}h1v1h-1z`;
      }
    }
    return d;
  }, ...ngDevMode ? [{ debugName: "dots" }] : (
    /* istanbul ignore next */
    []
  ));
  static \u0275fac = function QrCode_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _QrCode)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _QrCode, selectors: [["app-qr-code"]], hostAttrs: [1, "block"], inputs: { data: [1, "data"], color: [1, "color"], label: [1, "label"] }, decls: 5, vars: 4, consts: [["shape-rendering", "geometricPrecision", "role", "img", 1, "block", "h-full", "w-full"], ["width", "100%", "height", "100%", "fill", "#fff"], ["width", "6", "height", "6", "rx", "1.6", "fill", "none", "stroke-width", "1"], ["width", "3", "height", "3", "rx", "0.8"]], template: function QrCode_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(0, "svg", 0);
      \u0275\u0275domElement(1, "rect", 1)(2, "path");
      \u0275\u0275repeaterCreate(3, QrCode_For_4_Template, 2, 6, null, null, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275domElementEnd();
    }
    if (rf & 2) {
      \u0275\u0275attribute("viewBox", "0 0 " + ctx.box() + " " + ctx.box())("aria-label", ctx.label());
      \u0275\u0275advance(2);
      \u0275\u0275attribute("d", ctx.dots())("fill", ctx.color());
      \u0275\u0275advance();
      \u0275\u0275repeater(ctx.finders());
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(QrCode, [{
    type: Component,
    args: [{
      selector: "app-qr-code",
      template: `
    <svg [attr.viewBox]="'0 0 ' + box() + ' ' + box()" class="block h-full w-full" shape-rendering="geometricPrecision" role="img" [attr.aria-label]="label()">
      <rect width="100%" height="100%" fill="#fff" />
      <path [attr.d]="dots()" [attr.fill]="color()" />
      @for (f of finders(); track $index) {
        <rect [attr.x]="f[0] + 0.5" [attr.y]="f[1] + 0.5" width="6" height="6" rx="1.6" fill="none" [attr.stroke]="color()" stroke-width="1" />
        <rect [attr.x]="f[0] + 2" [attr.y]="f[1] + 2" width="3" height="3" rx="0.8" [attr.fill]="color()" />
      }
    </svg>
  `,
      host: { class: "block" }
    }]
  }], null, { data: [{ type: Input, args: [{ isSignal: true, alias: "data", required: true }] }], color: [{ type: Input, args: [{ isSignal: true, alias: "color", required: false }] }], label: [{ type: Input, args: [{ isSignal: true, alias: "label", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(QrCode, { className: "QrCode", filePath: "src/app/features/staff/components/qr-code/qr-code.ts", lineNumber: 29 });
})();
function qrSvgString(text, color = "#0c3530", px = 1024) {
  const m = import_qrcode.default.create(text, { errorCorrectionLevel: "M" }).modules;
  const n = m.size, q = 4;
  let d = "";
  for (let r = 0; r < n; r++)
    for (let c = 0; c < n; c++)
      if (m.get(r, c))
        d += `M${c + q} ${r + q}h1v1h-1z`;
  const t = n + q * 2;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" viewBox="0 0 ${t} ${t}" shape-rendering="crispEdges"><rect width="${t}" height="${t}" fill="#fff"/><path d="${d}" fill="${color}"/></svg>`;
}

// src/app/features/staff/components/qr-ticket/qr-ticket.ts
function QrTicket_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("color", ctx_r0.t().sub);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.hotel().tagline);
  }
}
function QrTicket_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 12);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275styleProp("color", ctx_r0.t().sub);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.table().name);
  }
}
var QrTicket = class _QrTicket {
  table = input.required(...ngDevMode ? [{ debugName: "table" }] : (
    /* istanbul ignore next */
    []
  ));
  theme = input("forest", ...ngDevMode ? [{ debugName: "theme" }] : (
    /* istanbul ignore next */
    []
  ));
  menu = inject(MenuService);
  hotel = this.menu.hotel;
  t = computed(() => QR_THEMES[this.theme()], ...ngDevMode ? [{ debugName: "t" }] : (
    /* istanbul ignore next */
    []
  ));
  url = computed(() => this.menu.qrUrl(this.table()), ...ngDevMode ? [{ debugName: "url" }] : (
    /* istanbul ignore next */
    []
  ));
  static \u0275fac = function QrTicket_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _QrTicket)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _QrTicket, selectors: [["app-qr-ticket"]], hostAttrs: [1, "block"], inputs: { table: [1, "table"], theme: [1, "theme"] }, decls: 15, vars: 15, consts: [[1, "relative", "overflow-hidden", 2, "container-type", "inline-size", "aspect-ratio", "3 / 4.2", "border-radius", "6cqw", "print-color-adjust", "exact", "-webkit-print-color-adjust", "exact"], [1, "absolute", "inset-0", "flex", "flex-col", "items-center", 2, "padding", "7cqw 7cqw 6cqw"], ["src", "images/logo.svg", "alt", "", 2, "width", "11cqw", "height", "11cqw"], [1, "font-display", "text-center", "font-extrabold", "leading-tight", 2, "font-size", "7.4cqw", "margin-top", "2.4cqw"], [1, "text-center", 2, "font-size", "3.3cqw", "margin-top", "0.8cqw", 3, "color"], [1, "bg-white", 2, "width", "62cqw", "padding", "3cqw", "margin-top", "4.5cqw", "border-radius", "4cqw", "box-shadow", "0 0 0 1.2cqw rgba(255,255,255,.18)"], [2, "aspect-ratio", "1", 3, "data", "color", "label"], [1, "font-semibold", "uppercase", 2, "font-size", "3.4cqw", "letter-spacing", ".22em", "margin-top", "4.5cqw"], [1, "font-display", "font-extrabold", "leading-none", 2, "font-size", "12cqw", "margin-top", "1.2cqw"], [2, "font-size", "3.6cqw", "margin-top", "1cqw", 3, "color"], [1, "mt-auto", "text-center", "font-semibold", 2, "font-size", "3cqw"], [1, "text-center", 2, "font-size", "3.3cqw", "margin-top", "0.8cqw"], [2, "font-size", "3.6cqw", "margin-top", "1cqw"]], template: function QrTicket_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275element(2, "img", 2);
      \u0275\u0275elementStart(3, "p", 3);
      \u0275\u0275text(4);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(5, QrTicket_Conditional_5_Template, 2, 3, "p", 4);
      \u0275\u0275elementStart(6, "div", 5);
      \u0275\u0275element(7, "app-qr-code", 6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(8, "p", 7);
      \u0275\u0275text(9, "Scan to order");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(10, "p", 8);
      \u0275\u0275text(11);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(12, QrTicket_Conditional_12_Template, 2, 3, "p", 9);
      \u0275\u0275elementStart(13, "p", 10);
      \u0275\u0275text(14, "Menu \xB7 Order \xB7 Pay from your phone");
      \u0275\u0275elementEnd()()();
    }
    if (rf & 2) {
      \u0275\u0275styleProp("background", ctx.t().bg)("color", ctx.t().ink);
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.hotel().name);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.hotel().tagline ? 5 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275property("data", ctx.url())("color", ctx.t().fg)("label", "QR code for table " + ctx.table().number);
      \u0275\u0275advance();
      \u0275\u0275styleProp("color", ctx.t().sub);
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("Table ", ctx.table().number);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.table().name ? 12 : -1);
      \u0275\u0275advance();
      \u0275\u0275styleProp("color", ctx.t().accent);
    }
  }, dependencies: [QrCode], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(QrTicket, [{
    type: Component,
    args: [{ selector: "app-qr-ticket", imports: [QrCode], host: { class: "block" }, template: `<div
  class="relative overflow-hidden"
  style="container-type: inline-size; aspect-ratio: 3 / 4.2; border-radius: 6cqw; print-color-adjust: exact; -webkit-print-color-adjust: exact;"
  [style.background]="t().bg"
  [style.color]="t().ink"
>
  <div class="absolute inset-0 flex flex-col items-center" style="padding: 7cqw 7cqw 6cqw;">
    <img src="images/logo.svg" alt="" style="width: 11cqw; height: 11cqw;" />
    <p class="font-display text-center font-extrabold leading-tight" style="font-size: 7.4cqw; margin-top: 2.4cqw;">{{ hotel().name }}</p>
    @if (hotel().tagline) { <p class="text-center" style="font-size: 3.3cqw; margin-top: 0.8cqw;" [style.color]="t().sub">{{ hotel().tagline }}</p> }

    <div class="bg-white" style="width: 62cqw; padding: 3cqw; margin-top: 4.5cqw; border-radius: 4cqw; box-shadow: 0 0 0 1.2cqw rgba(255,255,255,.18);">
      <app-qr-code [data]="url()" [color]="t().fg" [label]="'QR code for table ' + table().number" style="aspect-ratio: 1;" />
    </div>

    <p class="font-semibold uppercase" style="font-size: 3.4cqw; letter-spacing: .22em; margin-top: 4.5cqw;" [style.color]="t().sub">Scan to order</p>
    <p class="font-display font-extrabold leading-none" style="font-size: 12cqw; margin-top: 1.2cqw;">Table {{ table().number }}</p>
    @if (table().name) { <p style="font-size: 3.6cqw; margin-top: 1cqw;" [style.color]="t().sub">{{ table().name }}</p> }
    <p class="mt-auto text-center font-semibold" style="font-size: 3cqw;" [style.color]="t().accent">Menu &middot; Order &middot; Pay from your phone</p>
  </div>
</div>
` }]
  }], null, { table: [{ type: Input, args: [{ isSignal: true, alias: "table", required: true }] }], theme: [{ type: Input, args: [{ isSignal: true, alias: "theme", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(QrTicket, { className: "QrTicket", filePath: "src/app/features/staff/components/qr-ticket/qr-ticket.ts", lineNumber: 16 });
})();

// src/app/features/staff/admin/tables-admin/tables-admin.ts
var _forTrack0 = ($index, $item) => $item.id;
var _forTrack1 = ($index, $item) => $item.number;
function TablesAdmin_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "p", 37);
    \u0275\u0275element(2, "i", 38);
    \u0275\u0275text(3, "These QR codes point to ");
    \u0275\u0275elementStart(4, "span", 39);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275text(6, ", which only works on this computer or network.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 40);
    \u0275\u0275text(8, "Before you print, publish the website and enter its real address (for example https://hotelsunrise.in) under ");
    \u0275\u0275elementStart(9, "b");
    \u0275\u0275text(10, "Hotel");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, ". Otherwise guests' phones cannot open the menu.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.address());
  }
}
function TablesAdmin_For_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 41);
    \u0275\u0275listener("click", function TablesAdmin_For_39_Template_button_click_0_listener() {
      const t_r3 = \u0275\u0275restoreView(_r2).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.theme.set(t_r3.id));
    });
    \u0275\u0275elementStart(1, "span", 42);
    \u0275\u0275element(2, "i", 43);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r0.theme() === t_r3.id ? "border-forest-900" : "border-line hover:border-forest-700/40");
    \u0275\u0275attribute("aria-checked", ctx_r0.theme() === t_r3.id);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", t_r3.bg)("color", t_r3.accent);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", t_r3.label, " ");
  }
}
function TablesAdmin_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 30);
    \u0275\u0275text(1, "No tables yet. Add some above.");
    \u0275\u0275elementEnd();
  }
}
function TablesAdmin_For_55_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0, " Delete? ");
  }
}
function TablesAdmin_For_55_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "i", 60);
  }
}
function TablesAdmin_For_55_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 32)(1, "input", 44);
    \u0275\u0275listener("change", function TablesAdmin_For_55_Template_input_change_1_listener() {
      const t_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggle(t_r5.number));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "span", 45);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 46);
    \u0275\u0275listener("change", function TablesAdmin_For_55_Template_input_change_4_listener($event) {
      const t_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.rename(t_r5.number, $event.target.value));
    });
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "div", 47)(6, "button", 48);
    \u0275\u0275listener("click", function TablesAdmin_For_55_Template_button_click_6_listener() {
      const t_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.step(t_r5.number, -1));
    });
    \u0275\u0275element(7, "i", 49);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "span", 50);
    \u0275\u0275element(9, "i", 51);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "button", 52);
    \u0275\u0275listener("click", function TablesAdmin_For_55_Template_button_click_11_listener() {
      const t_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.step(t_r5.number, 1));
    });
    \u0275\u0275element(12, "i", 53);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "div", 54)(14, "button", 55);
    \u0275\u0275listener("click", function TablesAdmin_For_55_Template_button_click_14_listener() {
      const t_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.download(t_r5.number));
    });
    \u0275\u0275element(15, "i", 56);
    \u0275\u0275text(16, "QR file");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "button", 57);
    \u0275\u0275listener("click", function TablesAdmin_For_55_Template_button_click_17_listener() {
      const t_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.newCode(t_r5.number));
    });
    \u0275\u0275element(18, "i", 58);
    \u0275\u0275text(19, "New code");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(20, "button", 59);
    \u0275\u0275listener("click", function TablesAdmin_For_55_Template_button_click_20_listener() {
      const t_r5 = \u0275\u0275restoreView(_r4).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.remove(t_r5.number));
    });
    \u0275\u0275conditionalCreate(21, TablesAdmin_For_55_Conditional_21_Template, 1, 0)(22, TablesAdmin_For_55_Conditional_22_Template, 1, 0, "i", 60);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const t_r5 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("checked", ctx_r0.picked().has(t_r5.number));
    \u0275\u0275attribute("aria-label", "Select table " + t_r5.number);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(t_r5.number);
    \u0275\u0275advance();
    \u0275\u0275property("value", t_r5.name);
    \u0275\u0275attribute("aria-label", "Label for table " + t_r5.number);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Chairs at table " + t_r5.number);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(t_r5.seats);
    \u0275\u0275advance(10);
    \u0275\u0275classMap(ctx_r0.confirmDelete() === t_r5.number ? "bg-chili-500 px-3 text-white ring-chili-500" : "w-10 text-muted ring-line hover:bg-chili-500/10 hover:text-chili-600");
    \u0275\u0275attribute("aria-label", "Delete table " + t_r5.number);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.confirmDelete() === t_r5.number ? 21 : 22);
  }
}
function TablesAdmin_For_62_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-qr-ticket", 36);
  }
  if (rf & 2) {
    const t_r6 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275property("table", t_r6)("theme", ctx_r0.theme());
  }
}
var TablesAdmin = class _TablesAdmin {
  menu = inject(MenuService);
  notify = inject(NotificationService);
  themes = Object.keys(QR_THEMES).map((id) => __spreadValues({ id }, QR_THEMES[id]));
  theme = signal("forest", ...ngDevMode ? [{ debugName: "theme" }] : (
    /* istanbul ignore next */
    []
  ));
  from = signal("1", ...ngDevMode ? [{ debugName: "from" }] : (
    /* istanbul ignore next */
    []
  ));
  to = signal("10", ...ngDevMode ? [{ debugName: "to" }] : (
    /* istanbul ignore next */
    []
  ));
  seats = signal(4, ...ngDevMode ? [{ debugName: "seats" }] : (
    /* istanbul ignore next */
    []
  ));
  picked = signal(/* @__PURE__ */ new Set(), ...ngDevMode ? [{ debugName: "picked" }] : (
    /* istanbul ignore next */
    []
  ));
  confirmDelete = signal(null, ...ngDevMode ? [{ debugName: "confirmDelete" }] : (
    /* istanbul ignore next */
    []
  ));
  tables = this.menu.tables;
  selected = computed(() => {
    const p = this.picked();
    const all = this.tables();
    return p.size ? all.filter((t) => p.has(t.number)) : all;
  }, ...ngDevMode ? [{ debugName: "selected" }] : (
    /* istanbul ignore next */
    []
  ));
  allPicked = computed(() => this.tables().length > 0 && this.picked().size === this.tables().length, ...ngDevMode ? [{ debugName: "allPicked" }] : (
    /* istanbul ignore next */
    []
  ));
  address = computed(() => this.menu.siteAddress(), ...ngDevMode ? [{ debugName: "address" }] : (
    /* istanbul ignore next */
    []
  ));
  num(v) {
    return Math.max(0, Math.min(499, Math.floor(Number(v.replace(/[^\d]/g, "")) || 0)));
  }
  async run(job) {
    try {
      await job();
      return true;
    } catch (e) {
      this.notify.error(e.message);
      return false;
    }
  }
  async add() {
    const a = this.num(this.from()), b = this.num(this.to());
    if (!a || !b) {
      this.notify.warning("Enter the first and last table number, e.g. 1 to 10.", "Table numbers");
      return;
    }
    try {
      const n = await this.menu.addTables(a, b, this.seats());
      this.notify.success(`${n} ${n === 1 ? "table" : "tables"} added. Their QR cards are ready below.`, "Tables added");
    } catch (e) {
      this.notify.info(e.message, "Nothing added");
    }
  }
  step(n, d) {
    const t = this.menu.table(n);
    if (t)
      void this.run(() => this.menu.updateTable(n, { seats: Math.max(1, Math.min(20, t.seats + d)) }));
  }
  rename(n, v) {
    void this.run(() => this.menu.updateTable(n, { name: v.slice(0, 24) }));
  }
  toggle(n) {
    this.picked.update((s) => {
      const c = new Set(s);
      c.has(n) ? c.delete(n) : c.add(n);
      return c;
    });
  }
  toggleAll() {
    this.picked.set(this.allPicked() ? /* @__PURE__ */ new Set() : new Set(this.tables().map((t) => t.number)));
  }
  async newCode(n) {
    if (await this.run(() => this.menu.regenerateToken(n))) {
      this.notify.info(`Table ${n} has a new QR link. Print the new card and throw the old one away.`, "New QR code");
    }
  }
  async remove(n) {
    if (this.confirmDelete() !== n) {
      this.confirmDelete.set(n);
      setTimeout(() => this.confirmDelete.update((v) => v === n ? null : v), 4e3);
      return;
    }
    this.confirmDelete.set(null);
    if (await this.run(() => this.menu.deleteTable(n)))
      this.picked.update((s) => {
        const c = new Set(s);
        c.delete(n);
        return c;
      });
  }
  print() {
    window.print();
  }
  download(n) {
    const t = this.menu.table(n);
    if (!t)
      return;
    const svg = qrSvgString(this.menu.qrUrl(t), QR_THEMES[this.theme()].fg === "#072622" ? "#0c3530" : QR_THEMES[this.theme()].fg);
    const url = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    const a = document.createElement("a");
    a.href = url;
    a.download = `${this.menu.hotel().slug}-table-${n}-qr.svg`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
  }
  static \u0275fac = function TablesAdmin_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _TablesAdmin)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _TablesAdmin, selectors: [["app-tables-admin"]], hostAttrs: [1, "flex", "flex-1", "flex-col"], decls: 63, vars: 12, consts: [[1, "mx-auto", "w-full", "max-w-7xl", "flex-1", "px-4", "py-6", "sm:px-6", "lg:py-8"], [1, "print:hidden"], [1, "text-3xl", "font-extrabold"], [1, "mt-1", "text-muted"], ["role", "alert", 1, "mt-5", "rounded-2xl", "bg-chili-500/10", "px-5", "py-4", "text-sm", "text-chili-600"], [1, "mt-6", "grid", "gap-5", "lg:grid-cols-[1fr_1fr]"], ["aria-label", "Add tables", 1, "rounded-3xl", "border", "border-line", "bg-white", "p-5"], [1, "font-display", "text-lg", "font-extrabold"], [1, "mt-3", "flex", "flex-wrap", "items-end", "gap-3"], [1, "block"], [1, "text-xs", "font-semibold", "text-muted"], ["type", "text", "inputmode", "numeric", 1, "mt-1", "h-11", "w-20", "rounded-xl", "border", "border-line", "bg-paper", "px-3", "text-center", "tabular-nums", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "input", "value"], [1, "mt-1", "flex", "h-11", "items-center", "rounded-xl", "bg-paper", "ring-1", "ring-line"], ["type", "button", "aria-label", "Fewer chairs", 1, "grid", "h-11", "w-10", "place-items-center", 3, "click"], [1, "fa-solid", "fa-minus", "text-xs"], [1, "w-8", "text-center", "font-bold", "tabular-nums"], ["type", "button", "aria-label", "More chairs", 1, "grid", "h-11", "w-10", "place-items-center", 3, "click"], [1, "fa-solid", "fa-plus", "text-xs"], ["type", "button", 1, "h-11", "rounded-xl", "bg-forest-900", "px-5", "font-bold", "text-white", "hover:bg-forest-800", 3, "click"], [1, "mt-3", "text-xs", "text-muted"], ["aria-label", "Card style", 1, "rounded-3xl", "border", "border-line", "bg-white", "p-5"], ["role", "radiogroup", "aria-label", "Card colour", 1, "mt-3", "flex", "flex-wrap", "gap-3"], ["type", "button", "role", "radio", 1, "flex", "items-center", "gap-2.5", "rounded-2xl", "border-2", "py-2", "pl-2", "pr-4", "text-sm", "font-bold", "transition", 3, "class"], [1, "mt-4", "flex", "flex-wrap", "items-center", "gap-3"], ["type", "button", 1, "inline-flex", "h-12", "items-center", "gap-2", "rounded-2xl", "bg-marigold-400", "px-6", "font-display", "font-extrabold", "text-forest-950", "shadow-[0_6px_0_-2px_#c98600]", "transition", "hover:bg-marigold-300", "active:translate-y-1", "active:shadow-none", "disabled:opacity-50", 3, "click", "disabled"], [1, "fa-solid", "fa-print"], [1, "text-xs", "text-muted"], ["aria-label", "Your tables", 1, "mt-6", "rounded-3xl", "border", "border-line", "bg-white"], [1, "flex", "flex-wrap", "items-center", "justify-between", "gap-3", "px-5", "py-4"], ["type", "button", 1, "text-sm", "font-bold", "text-forest-800", "hover:underline", 3, "click"], [1, "border-t", "border-line", "px-5", "py-8", "text-center", "text-muted"], [1, "divide-y", "divide-line", "border-t", "border-line"], [1, "flex", "flex-wrap", "items-center", "gap-3", "px-5", "py-3"], [1, "mt-10", "font-display", "text-lg", "font-extrabold"], [1, "text-sm", "text-muted"], [1, "print-sheet", "mt-4", "grid", "grid-cols-1", "gap-5", "min-[480px]:grid-cols-2", "lg:grid-cols-3", "xl:grid-cols-4"], [3, "table", "theme"], [1, "font-bold"], [1, "fa-solid", "fa-triangle-exclamation", "mr-1.5"], [1, "break-all"], [1, "mt-1"], ["type", "button", "role", "radio", 1, "flex", "items-center", "gap-2.5", "rounded-2xl", "border-2", "py-2", "pl-2", "pr-4", "text-sm", "font-bold", "transition", 3, "click"], [1, "grid", "h-9", "w-9", "place-items-center", "rounded-xl", "text-xs"], [1, "fa-solid", "fa-qrcode"], ["type", "checkbox", 1, "h-5", "w-5", "accent-forest-800", 3, "change", "checked"], [1, "grid", "h-11", "w-11", "place-items-center", "rounded-xl", "bg-forest-900", "font-display", "text-lg", "font-extrabold", "text-white"], ["type", "text", "maxlength", "24", "placeholder", "Label (optional), e.g. Garden", 1, "h-10", "min-w-0", "flex-1", "basis-40", "rounded-xl", "border", "border-line", "bg-paper", "px-3", "text-sm", "outline-none", "focus:border-forest-700", "focus:bg-white", 3, "change", "value"], ["role", "group", 1, "flex", "h-10", "items-center", "rounded-xl", "bg-paper", "ring-1", "ring-line"], ["type", "button", "aria-label", "Fewer chairs", 1, "grid", "h-10", "w-9", "place-items-center", 3, "click"], [1, "fa-solid", "fa-minus", "text-[10px]"], [1, "w-14", "text-center", "text-sm", "font-bold", "tabular-nums"], [1, "fa-solid", "fa-chair", "mr-1", "text-xs", "text-muted"], ["type", "button", "aria-label", "More chairs", 1, "grid", "h-10", "w-9", "place-items-center", 3, "click"], [1, "fa-solid", "fa-plus", "text-[10px]"], [1, "ml-auto", "flex", "items-center", "gap-1.5"], ["type", "button", "title", "Download the QR as an SVG file", 1, "h-10", "rounded-xl", "px-3", "text-xs", "font-bold", "ring-1", "ring-line", "hover:bg-paper", 3, "click"], [1, "fa-solid", "fa-download", "mr-1"], ["type", "button", "title", "Replace the QR link, old printed cards stop matching", 1, "h-10", "rounded-xl", "px-3", "text-xs", "font-bold", "ring-1", "ring-line", "hover:bg-paper", 3, "click"], [1, "fa-solid", "fa-rotate", "mr-1"], ["type", "button", 1, "inline-flex", "h-10", "items-center", "justify-center", "rounded-xl", "text-xs", "font-bold", "ring-1", "transition", 3, "click"], [1, "fa-solid", "fa-trash-can"]], template: function TablesAdmin_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "main", 0)(1, "div", 1)(2, "h1", 2);
      \u0275\u0275text(3, "Tables and QR codes");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(4, "p", 3);
      \u0275\u0275text(5, "Add your tables, then print a QR card for each one. A guest who scans it lands on this hotel's menu with their table number already set.");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(6, TablesAdmin_Conditional_6_Template, 12, 1, "div", 4);
      \u0275\u0275elementStart(7, "div", 5)(8, "section", 6)(9, "h2", 7);
      \u0275\u0275text(10, "Add tables");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(11, "div", 8)(12, "label", 9)(13, "span", 10);
      \u0275\u0275text(14, "From table");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(15, "input", 11);
      \u0275\u0275listener("input", function TablesAdmin_Template_input_input_15_listener($event) {
        return ctx.from.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(16, "label", 9)(17, "span", 10);
      \u0275\u0275text(18, "To table");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(19, "input", 11);
      \u0275\u0275listener("input", function TablesAdmin_Template_input_input_19_listener($event) {
        return ctx.to.set($event.target.value);
      });
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(20, "div")(21, "span", 10);
      \u0275\u0275text(22, "Chairs per table");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(23, "div", 12)(24, "button", 13);
      \u0275\u0275listener("click", function TablesAdmin_Template_button_click_24_listener() {
        return ctx.seats.set(ctx.seats() > 1 ? ctx.seats() - 1 : 1);
      });
      \u0275\u0275element(25, "i", 14);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(26, "span", 15);
      \u0275\u0275text(27);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(28, "button", 16);
      \u0275\u0275listener("click", function TablesAdmin_Template_button_click_28_listener() {
        return ctx.seats.set(ctx.seats() + 1);
      });
      \u0275\u0275element(29, "i", 17);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(30, "button", 18);
      \u0275\u0275listener("click", function TablesAdmin_Template_button_click_30_listener() {
        return ctx.add();
      });
      \u0275\u0275text(31, "Add tables");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(32, "p", 19);
      \u0275\u0275text(33, "Tip: add 1 to 12 with 4 chairs, then change any table that has more or fewer chairs.");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(34, "section", 20)(35, "h2", 7);
      \u0275\u0275text(36, "Card colour");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(37, "div", 21);
      \u0275\u0275repeaterCreate(38, TablesAdmin_For_39_Template, 4, 8, "button", 22, _forTrack0);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(40, "div", 23)(41, "button", 24);
      \u0275\u0275listener("click", function TablesAdmin_Template_button_click_41_listener() {
        return ctx.print();
      });
      \u0275\u0275element(42, "i", 25);
      \u0275\u0275text(43);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(44, "span", 26);
      \u0275\u0275text(45, 'In the print window choose "Save as PDF" or your printer. Two cards fit across an A4 page.');
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(46, "section", 27)(47, "div", 28)(48, "h2", 7);
      \u0275\u0275text(49);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(50, "button", 29);
      \u0275\u0275listener("click", function TablesAdmin_Template_button_click_50_listener() {
        return ctx.toggleAll();
      });
      \u0275\u0275text(51);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(52, TablesAdmin_Conditional_52_Template, 2, 0, "p", 30);
      \u0275\u0275elementStart(53, "ul", 31);
      \u0275\u0275repeaterCreate(54, TablesAdmin_For_55_Template, 23, 11, "li", 32, _forTrack1);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(56, "h2", 33);
      \u0275\u0275text(57);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(58, "p", 34);
      \u0275\u0275text(59);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(60, "div", 35);
      \u0275\u0275repeaterCreate(61, TablesAdmin_For_62_Template, 1, 2, "app-qr-ticket", 36, _forTrack1);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(6);
      \u0275\u0275conditional(ctx.menu.usingLocalAddress() ? 6 : -1);
      \u0275\u0275advance(9);
      \u0275\u0275property("value", ctx.from());
      \u0275\u0275advance(4);
      \u0275\u0275property("value", ctx.to());
      \u0275\u0275advance(8);
      \u0275\u0275textInterpolate(ctx.seats());
      \u0275\u0275advance(11);
      \u0275\u0275repeater(ctx.themes);
      \u0275\u0275advance(3);
      \u0275\u0275property("disabled", !ctx.tables().length);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate2(" Print ", ctx.selected().length, " ", ctx.selected().length === 1 ? "card" : "cards", " ");
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1("Your tables (", ctx.tables().length, ")");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.allPicked() ? "Select none" : "Select all");
      \u0275\u0275advance();
      \u0275\u0275conditional(!ctx.tables().length ? 52 : -1);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.tables());
      \u0275\u0275advance(3);
      \u0275\u0275textInterpolate1("Preview of the cards (", ctx.selected().length, ")");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.picked().size ? "Only the selected tables are printed." : "All tables are printed. Tick tables above to print only some.");
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.selected());
    }
  }, dependencies: [QrTicket], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TablesAdmin, [{
    type: Component,
    args: [{ selector: "app-tables-admin", imports: [QrTicket], host: { class: "flex flex-1 flex-col" }, template: `<main class="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:py-8">
  <div class="print:hidden">
    <h1 class="text-3xl font-extrabold">Tables and QR codes</h1>
    <p class="mt-1 text-muted">Add your tables, then print a QR card for each one. A guest who scans it lands on this hotel's menu with their table number already set.</p>

    @if (menu.usingLocalAddress()) {
      <div class="mt-5 rounded-2xl bg-chili-500/10 px-5 py-4 text-sm text-chili-600" role="alert">
        <p class="font-bold"><i class="fa-solid fa-triangle-exclamation mr-1.5"></i>These QR codes point to <span class="break-all">{{ address() }}</span>, which only works on this computer or network.</p>
        <p class="mt-1">Before you print, publish the website and enter its real address (for example https://hotelsunrise.in) under <b>Hotel</b>. Otherwise guests' phones cannot open the menu.</p>
      </div>
    }

    <div class="mt-6 grid gap-5 lg:grid-cols-[1fr_1fr]">
      <section class="rounded-3xl border border-line bg-white p-5" aria-label="Add tables">
        <h2 class="font-display text-lg font-extrabold">Add tables</h2>
        <div class="mt-3 flex flex-wrap items-end gap-3">
          <label class="block"><span class="text-xs font-semibold text-muted">From table</span>
            <input type="text" inputmode="numeric" [value]="from()" (input)="from.set($any($event.target).value)" class="mt-1 h-11 w-20 rounded-xl border border-line bg-paper px-3 text-center tabular-nums outline-none focus:border-forest-700 focus:bg-white" /></label>
          <label class="block"><span class="text-xs font-semibold text-muted">To table</span>
            <input type="text" inputmode="numeric" [value]="to()" (input)="to.set($any($event.target).value)" class="mt-1 h-11 w-20 rounded-xl border border-line bg-paper px-3 text-center tabular-nums outline-none focus:border-forest-700 focus:bg-white" /></label>
          <div><span class="text-xs font-semibold text-muted">Chairs per table</span>
            <div class="mt-1 flex h-11 items-center rounded-xl bg-paper ring-1 ring-line">
              <button type="button" (click)="seats.set(seats() > 1 ? seats() - 1 : 1)" class="grid h-11 w-10 place-items-center" aria-label="Fewer chairs"><i class="fa-solid fa-minus text-xs"></i></button>
              <span class="w-8 text-center font-bold tabular-nums">{{ seats() }}</span>
              <button type="button" (click)="seats.set(seats() + 1)" class="grid h-11 w-10 place-items-center" aria-label="More chairs"><i class="fa-solid fa-plus text-xs"></i></button>
            </div></div>
          <button type="button" (click)="add()" class="h-11 rounded-xl bg-forest-900 px-5 font-bold text-white hover:bg-forest-800">Add tables</button>
        </div>
        <p class="mt-3 text-xs text-muted">Tip: add 1 to 12 with 4 chairs, then change any table that has more or fewer chairs.</p>
      </section>

      <section class="rounded-3xl border border-line bg-white p-5" aria-label="Card style">
        <h2 class="font-display text-lg font-extrabold">Card colour</h2>
        <div class="mt-3 flex flex-wrap gap-3" role="radiogroup" aria-label="Card colour">
          @for (t of themes; track t.id) {
            <button type="button" role="radio" [attr.aria-checked]="theme() === t.id" (click)="theme.set(t.id)" class="flex items-center gap-2.5 rounded-2xl border-2 py-2 pl-2 pr-4 text-sm font-bold transition" [class]="theme() === t.id ? 'border-forest-900' : 'border-line hover:border-forest-700/40'">
              <span class="grid h-9 w-9 place-items-center rounded-xl text-xs" [style.background]="t.bg" [style.color]="t.accent"><i class="fa-solid fa-qrcode"></i></span>{{ t.label }}
            </button>
          }
        </div>
        <div class="mt-4 flex flex-wrap items-center gap-3">
          <button type="button" (click)="print()" [disabled]="!tables().length" class="inline-flex h-12 items-center gap-2 rounded-2xl bg-marigold-400 px-6 font-display font-extrabold text-forest-950 shadow-[0_6px_0_-2px_#c98600] transition hover:bg-marigold-300 active:translate-y-1 active:shadow-none disabled:opacity-50">
            <i class="fa-solid fa-print"></i> Print {{ selected().length }} {{ selected().length === 1 ? 'card' : 'cards' }}
          </button>
          <span class="text-xs text-muted">In the print window choose "Save as PDF" or your printer. Two cards fit across an A4 page.</span>
        </div>
      </section>
    </div>

    <section class="mt-6 rounded-3xl border border-line bg-white" aria-label="Your tables">
      <div class="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
        <h2 class="font-display text-lg font-extrabold">Your tables ({{ tables().length }})</h2>
        <button type="button" (click)="toggleAll()" class="text-sm font-bold text-forest-800 hover:underline">{{ allPicked() ? 'Select none' : 'Select all' }}</button>
      </div>
      @if (!tables().length) { <p class="border-t border-line px-5 py-8 text-center text-muted">No tables yet. Add some above.</p> }
      <ul class="divide-y divide-line border-t border-line">
        @for (t of tables(); track t.number) {
          <li class="flex flex-wrap items-center gap-3 px-5 py-3">
            <input type="checkbox" class="h-5 w-5 accent-forest-800" [checked]="picked().has(t.number)" (change)="toggle(t.number)" [attr.aria-label]="'Select table ' + t.number" />
            <span class="grid h-11 w-11 place-items-center rounded-xl bg-forest-900 font-display text-lg font-extrabold text-white">{{ t.number }}</span>
            <input type="text" [value]="t.name" (change)="rename(t.number, $any($event.target).value)" maxlength="24" placeholder="Label (optional), e.g. Garden" [attr.aria-label]="'Label for table ' + t.number" class="h-10 min-w-0 flex-1 basis-40 rounded-xl border border-line bg-paper px-3 text-sm outline-none focus:border-forest-700 focus:bg-white" />
            <div class="flex h-10 items-center rounded-xl bg-paper ring-1 ring-line" role="group" [attr.aria-label]="'Chairs at table ' + t.number">
              <button type="button" (click)="step(t.number, -1)" class="grid h-10 w-9 place-items-center" aria-label="Fewer chairs"><i class="fa-solid fa-minus text-[10px]"></i></button>
              <span class="w-14 text-center text-sm font-bold tabular-nums"><i class="fa-solid fa-chair mr-1 text-xs text-muted"></i>{{ t.seats }}</span>
              <button type="button" (click)="step(t.number, 1)" class="grid h-10 w-9 place-items-center" aria-label="More chairs"><i class="fa-solid fa-plus text-[10px]"></i></button>
            </div>
            <div class="ml-auto flex items-center gap-1.5">
              <button type="button" (click)="download(t.number)" class="h-10 rounded-xl px-3 text-xs font-bold ring-1 ring-line hover:bg-paper" title="Download the QR as an SVG file"><i class="fa-solid fa-download mr-1"></i>QR file</button>
              <button type="button" (click)="newCode(t.number)" class="h-10 rounded-xl px-3 text-xs font-bold ring-1 ring-line hover:bg-paper" title="Replace the QR link, old printed cards stop matching"><i class="fa-solid fa-rotate mr-1"></i>New code</button>
              <button type="button" (click)="remove(t.number)" class="inline-flex h-10 items-center justify-center rounded-xl text-xs font-bold ring-1 transition" [class]="confirmDelete() === t.number ? 'bg-chili-500 px-3 text-white ring-chili-500' : 'w-10 text-muted ring-line hover:bg-chili-500/10 hover:text-chili-600'" [attr.aria-label]="'Delete table ' + t.number">@if (confirmDelete() === t.number) { Delete? } @else { <i class="fa-solid fa-trash-can"></i> }</button>
            </div>
          </li>
        }
      </ul>
    </section>

    <h2 class="mt-10 font-display text-lg font-extrabold">Preview of the cards ({{ selected().length }})</h2>
    <p class="text-sm text-muted">{{ picked().size ? 'Only the selected tables are printed.' : 'All tables are printed. Tick tables above to print only some.' }}</p>
  </div>

  <div class="print-sheet mt-4 grid grid-cols-1 gap-5 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
    @for (t of selected(); track t.number) { <app-qr-ticket [table]="t" [theme]="theme()" /> }
  </div>
</main>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(TablesAdmin, { className: "TablesAdmin", filePath: "src/app/features/staff/admin/tables-admin/tables-admin.ts", lineNumber: 13 });
})();
export {
  TablesAdmin
};
//# sourceMappingURL=chunk-EJGGEEEI.js.map
