export function encode(text, vocab) {
  if (!vocab) throw new Error("vocab is required");

  const encoder = new TextEncoder();
  let arr = Array.from(encoder.encode(text));

  const pairsSorted = Object.entries(vocab.paired_to_id || {})
    .sort((a, b) => b[1] - a[1])
    .map(([pairStr, tokenId]) => ({
      pair: pairStr.split(",").map(Number),
      tokenId,
    }));

  for (const { pair, tokenId } of pairsSorted) {
    const [a, b] = pair;
    const newArr = [];
    for (let i = 0; i < arr.length; ) {
      if (i < arr.length - 1 && arr[i] === a && arr[i + 1] === b) {
        newArr.push(tokenId);
        i += 2;
      } else {
        newArr.push(arr[i]);
        i += 1;
      }
    }
    arr = newArr;
  }

  return arr;
}
