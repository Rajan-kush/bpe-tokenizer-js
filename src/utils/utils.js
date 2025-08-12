const encoder = new TextEncoder();

function encode(text) {
  let bytesList = {};
  let encodedBytes = [];

  for (let i = 0; i < text.length; i++) {
    const char = text[i];
    const bytes = encoder.encode(char);
    const byteArray = Array.from(bytes);

    if (!(char in bytesList)) {
      bytesList[char] = byteArray;
    }

    for (let b of byteArray) {
      encodedBytes.push(b);
    }
  }

  return { encodedBytes, bytesList };
}

function createPair(encBytes) {
  let pairedBytes = {};

  for (let i = 0; i < encBytes.length - 1; i++) {
    const pair = `${encBytes[i]},${encBytes[i + 1]}`;
    pairedBytes[pair] = (pairedBytes[pair] || 0) + 1;
  }

  const sortedPairs = Object.entries(pairedBytes).sort((a, b) => b[1] - a[1]);

  return { pairedBytes, sortedPairs };
}

function replacePair(arr, key, tokenId) {
  const keyPair = key.split(",").map(Number);
  let newArray = [];
  let pairId = {};

  for (let i = 0; i < arr.length - 1; ) {
    if (arr[i] === keyPair[0] && arr[i + 1] === keyPair[1]) {
      newArray.push(tokenId);
      i += 2;
    } else {
      newArray.push(arr[i]);
      i += 1;
    }
  }

  if (arr.length > 0 && newArray[newArray.length - 1] !== arr[arr.length - 1]) {
    newArray.push(arr[arr.length - 1]);
  }

  pairId[key] = tokenId;

  return { newArray, pairId };
}

module.exports = {
  encode,
  createPair,
  replacePair,
};
