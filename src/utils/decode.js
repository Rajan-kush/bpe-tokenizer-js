export function decode(tokens, vocab) {
  if (!vocab) throw new Error("vocab is required");

  const reverseMap = {};
  for (const [pairStr, tokenId] of Object.entries(vocab.paired_to_id || {})) {
    reverseMap[tokenId] = pairStr.split(",").map(Number);
  }

  function expand(token) {
    if (token < 256) return [token];
    const pair = reverseMap[token];
    if (!pair) throw new Error(`Unknown token id: ${token}`);
    return [...expand(pair[0]), ...expand(pair[1])];
  }

  const bytes = tokens.flatMap(expand);
  const decoder = new TextDecoder();
  return decoder.decode(new Uint8Array(bytes));
}
