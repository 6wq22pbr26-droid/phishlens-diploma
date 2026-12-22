import json
import math
from itertools import product
from pathlib import Path

vectors = []
for http, hyphens, path in product(range(2), range(5), [0, .0125, .1, .25, .5, 1]):
    logit = http + 1.2 * hyphens + .5 * path - 2
    score = 1 / (1 + math.exp(-logit))
    vectors.append(dict(x=[http, hyphens, path], score=score,
                        band='High' if score >= .75 else 'Moderate' if score >= .35 else 'Low'))
Path('tests/oracle.json').write_text(json.dumps(vectors, indent=2))
