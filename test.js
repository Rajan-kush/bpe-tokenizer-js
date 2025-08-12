import tokenizer from "./index.js";

const sampleText =
  "One misconception that forever bothers me is the belief that blogging doesn’t work.";

const tokens = tokenizer.encode(sampleText);
console.log("Encoded tokens:", tokens);

const decodedText = tokenizer.decode(tokens);
console.log("Decoded text:", decodedText);

console.log(tokenizer.vocab.paired_to_id);

console.log("Round-trip success:", decodedText === sampleText);
