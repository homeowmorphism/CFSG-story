"""Check each live excerpt in isolation with the configured Lean and Mathlib."""
import json
from pathlib import Path
import subprocess
import tempfile

ROOT = Path(__file__).parent


def main():
    contexts = json.loads((ROOT / "live-contexts.json").read_text())
    excerpts = json.loads((ROOT / "extracts.json").read_text())
    seen = set()
    with tempfile.TemporaryDirectory() as folder:
        file = Path(folder) / "Reading.lean"
        for url, context in contexts.items():
            body = excerpts[url]
            if body in seen:
                raise ValueError(f"Ambiguous live context for {url}")
            seen.add(body)
            file.write_text(context["before"] + body + context["after"])
            print(url, flush=True)
            subprocess.run(["lean", str(file)], check=True)
    print(f"Lean checked {len(seen)} excerpts independently.")


if __name__ == "__main__":
    main()
