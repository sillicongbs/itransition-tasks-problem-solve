params = process.argv.slice(2);
result = "";
if (params.length)
  for (x = params[0], i = 0; i < x.length; i++) {
    for (j = i + 1; j <= x.length; j++) {
      slice = x.slice(i, j);
      //if (a.every((t) => t.includes(s)) && s.length > r.length) r = s;
      let isCommon = true;
      for (let str of params) {
        if (!str.includes(slice)) {
          isCommon = false;
          break;
        }
      }
      if (isCommon && slice.length > result.length) result = slice;
    }
  }

console.log(result);
//node lcs.js abcdefghij abfghij xyzghij

// > node lcs.js ABCDEFZ WBCDXYZ
// BCD
// > node lcs.js 132 12332 12312
// 1
// > node lcs.js "ABCDEFGH" ,"ABCDEFG", "ABCEDF" ,"ABCED"
// ABC
// > node lcs.js ABCDEFGH ABCDEFG ABCDEF ABCDE
// ABCDE
// > node lcs.js ABCDEFGH ABCDEFG ABCDEF ABCDE EDCBA
// A
// > node lcs.js ABCDEFGH ABCDEFG ABCDEF ABCDE EDCBCA
// BC
// > node lcs.js ABCDEFGH ABCDEFG AxBCDEF ABCDxE EDCBCAABCD
// BCD
// > node lcs.js ABCDEFGH 1234

// > node lcs.js ABCDEFGH
// ABCDEFGH
