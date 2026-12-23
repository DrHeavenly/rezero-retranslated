"""prepare | freeze | collect | analyze. Drives the December 22 tooling with a new Opus high arm."""
import importlib.util, json, random, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
OLD = HERE.parents[1] / "2026-12-22-arc09-new-models"
spec = importlib.util.spec_from_file_location("old_round", OLD / "round.py")
R = importlib.util.module_from_spec(spec)
spec.loader.exec_module(R)
R.ROUND = HERE
SAVED = ["sol-6-2-high", "astra-6-3-low", "opus-5-6-low"]
NEW = ["opus-5-6-high"]
R.WRITERS = SAVED + NEW
R.MODEL.update({n: "opus-5-6" for n in ("opus-5-6-low", "opus-5-6-medium", *NEW)})


def prepare(work):
    config = R.read_json(OLD / "frozen-inputs.json")
    config["writers"] = R.WRITERS
    folders, names = {}, [f"w{n}" for n in random.SystemRandom().sample(range(100, 999), len(NEW) * 3)]
    for ch in R.CHAPTERS:
        prompt = (OLD / ch / "writer-prompt.txt").read_bytes()
        assert R.sha(prompt) == config["chapters"][ch]["prompt_sha256"]
        for m in R.WRITERS:
            (HERE / ch / "writers" / m).mkdir(parents=True)
        (HERE / ch / "writer-prompt.txt").write_bytes(prompt)
        frozen = R.read_json(OLD / ch / "candidate-freeze.json")
        for m in SAVED:
            raw = (OLD / ch / "writers" / m / "response.txt").read_bytes()
            assert R.sha(raw) == frozen[m]["response_sha256"]
            (HERE / ch / "writers" / m / "response.txt").write_bytes(raw)
            folders[f"{ch}/{m}"] = str(OLD / ch / "writers" / m)
        for m in NEW:
            d = work / names.pop()
            d.mkdir()
            (d / "prompt.txt").write_bytes(prompt)
            folders[f"{ch}/{m}"] = str(d)
    R.write_json(HERE / "frozen-inputs.json", config)
    R.write_json(HERE / "writer-folders.json", folders)
    print(json.dumps({k: v for k, v in folders.items() if str(work) in v}, indent=1))


if __name__ == "__main__":
    c = sys.argv[1]
    {"prepare": lambda: prepare(Path(sys.argv[2])), "freeze": lambda: R.freeze(Path(sys.argv[2])),
     "collect": R.collect, "analyze": R.analyze}[c]()
