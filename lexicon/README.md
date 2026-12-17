# Offline dictionary assets

`dictionary.json` is generated from the existing offline lexicons and paired
Korean learner examples by `python3 scripts/export_mobile_dictionary.py` from
the project root. Regenerate and include it before building or publishing the
app. The script also copies `LICENSE-CMUdict.txt` and `LICENSE-WordNet.txt` into
this directory. Identical inputs and Python Unicode data produce identical JSON.

Pronunciations are approximate American English IPA derived from the primary
CMUdict entries using the existing server conversion. Parts of speech come from
Princeton WordNet 3.0. Only the explicitly paired English–Korean examples are
used; unpaired WordNet examples are not included. Lookups never send card text
to any service. See the copied licenses and the source lexicon documentation.
