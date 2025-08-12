import vocabData from "./vocab.json" with { type: "json" };
import { encode as rawEncode } from "./src/utils/encode.js";
import { decode as rawDecode } from "./src/utils/decode.js";


const vocab = vocabData;


function encode(text) {
  return rawEncode(text, vocab);
}

function decode(tokens) {
  return rawDecode(tokens, vocab);
}

export { encode, decode, vocab };
export default { encode, decode, vocab };
