const fs = require("fs");
const path = require("path");
const { encode, createPair, replacePair } = require("./src/utils/utils");
const CORPUS_PATH = path.join(__dirname, "corpus.txt");

const corpus = fs.readFileSync(CORPUS_PATH, "utf8");
const mergeSize = 150;
let token_Id = 256;
let vocab = {
  paired_to_id: {},
  paired_frequency: {},
};

function trainBPE(text) {
  const { encodedBytes, bytesList } = encode(text);
  let updatedEncoding = encodedBytes;

  for (let i = 0; i < mergeSize; i++) {
    const { pairedBytes, sortedPairs } = createPair(updatedEncoding);
    if (sortedPairs.length === 0) {
      console.log("No more pairs to merge.");
      break;
    }

    let [key, freq] = sortedPairs[0];

    const { newArray, pairId } = replacePair(updatedEncoding, key, token_Id);

    vocab.paired_to_id = { ...vocab.paired_to_id, ...pairId };
    vocab.paired_frequency[key] = freq;

    updatedEncoding = newArray;
    token_Id++;

    console.log(
      `Merged pair: ${key} → Token ID: ${token_Id - 1} (freq: ${freq})`
    );
  }

  return { vocab, encoded: updatedEncoding };
}

const { vocab: trainedVocab, encoded } = trainBPE(corpus);

fs.writeFileSync("vocab.json", JSON.stringify(trainedVocab, null, 2));

fs.writeFileSync("encoded_corpus.json", JSON.stringify(encoded));

console.log("Training complete.");
