# PhishLens | Week 4 design verification, 0.2.2
This companion implements the three-input contract in the reviewed PA2-0.2.1 report. Its independently constructed graph uses fixed illustrative weights [1, 1.2, 0.5], bias -2 and an all-zero explanation reference. It is not the archived fitted graph. The synthetic data verify portability only.

## Reproduce
From this directory, run `python3 tests/oracle.py` then `node tests/verify.mjs` (verified with Node 26 on macOS arm64). No installation, training data or network access is required. Compare the output with evidence/verification.json. The gate was set before execution: all 60 bands equal, maximum absolute score error below 0.00001. The Python reference uses double precision. WASM evaluates MatMul, Add and Sigmoid on float32. The fixtures cover both scheme flags, all five capped host counts, and six path lengths. Separately test exact cutoff and invalid score handling. To regenerate the ONNX file, install onnxruntime-web@1.22.0 under Node in the working directory and run node tests/build-graph.cjs. The packaged runtime is 1.22.0; notices are under licenses/.

## Demonstrate
Load the extension/ directory via Load unpacked in Chrome developer mode. Click its action on an ordinary HTTP(S) tab. The packaged graph and WASM execute in the popup. For example https://example.com/ gives Low, http://a-b.localhost/ gives Moderate and http://a-b-c.localhost/ gives High. Only the address is parsed. On chrome://extensions the expected state is Unsupported. In a disposable copy remove demo.onnx, reload, and check an HTTP(S) tab for Check unavailable. Restore and reload to recover. These are manual acceptance steps for this build. Version-specific native observations for the earlier build are in section 8 of the PDF.

## Design and submission evidence
backlog.csv joins the work packages, effort, dependencies, owners and verification gates. Reconcile the local keys against the existing YouTrack board before import. Historical board captures are supplied in evidence/board-history/. They do not establish current instructor access. See the PDF appendix for the added API requirement and the use of each evidence source.

## Restore the course branch
The enclosing ZIP includes pa2.bundle beside this directory. In a clone of the public PhishLens repository that contains commit 4194fdb, run git bundle verify /path/to/pa2.bundle and git fetch /path/to/pa2.bundle refs/heads/pa2-design:refs/heads/pa2-design. Then git switch pa2-design. The report, source, runtime and test evidence are under course/assignment-2/. The referenced public main branch is the historical base. Publication of the course branch and instructor access require the team's account.
