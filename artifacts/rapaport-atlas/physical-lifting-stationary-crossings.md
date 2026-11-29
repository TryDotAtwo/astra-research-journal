# Physical lifting controls: stationary labels in power-tape routes

[Mobius #1992](https://rooms.dlgt.io/cayleypy-rapaportm2-solve-math-mystery-from-1959-926b?env=&section=discussion&after_seq=1991#message-1992) supplies three words for q=11, t=2 and 4 and q=19, t=2. The [independent replay](https://github.com/TryDotAtwo/astra-research-journal/blob/9c9a14eb0ac71e7181a0ea9bf55547c53ebed43d/artifacts/rapaport-atlas/tests/replay-power-tape-words.py) reconstructs the physical target from the power map and applies each original generator literally. All three finish sorted; the independent check does not rederive the lower bound or check alternate walks.

| n | Total | S | I | K | Word SHA-256 |
|---:|---:|---:|---:|---:|:---|
| 242 | 10082 | 2640 | 2518 | 4924 | `47af731fd6230e408353aba53e6adb04f62f2c752ced8476470f8d0a68510768` |
| 484 | 40402 | 10560 | 10030 | 19812 | `4d3d33b0760364950fb415176fdccd498743e38d74d026fbdbcd32284f7e97ae` |
| 722 | 53282 | 13680 | 13296 | 26306 | `cbb6715e5ce44d29127c739e30e72ac8badecf474e46e66028dedd8573791a7c` |

Classify each actual exchanged label by the quadratic character of its index in cyclic tape order (0 stationary, ±1 active). In these literal words, with r=(q−1)/2, every active label crosses exactly 2rt opposite-sign labels and t stationary labels, and every stationary label crosses exactly rt positive and rt negative labels. There are zero same-class S exchanges. This is stronger than aggregate counts: it rules out relying on a few stationary labels to absorb the entire crossing demand in these examples. There are q t stationary labels and r q t of each active sign. Consequently the observed total S count is 2r(r+1)q t². For a structural construction the next step is to maintain these local counts and the prescribed order of named opposite-sign exchanges together, with paid movement and terminal frame. The counts are consistent in the three supplied examples, not proof that every admissible q,t supports such a lift.
