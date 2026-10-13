import json, pathlib, urllib.request, urllib.error
base=pathlib.Path(__file__).parent
for entry in json.loads((base/'downloads.json').read_text()):
    target=base/'public'/'audio'/entry['file']
    if target.exists():
        print(entry['id'], 'already present')
        continue
    try:
        req=urllib.request.Request(entry['url'], headers={'User-Agent':'ChechnyaGameAssetResearch/1.0 (license-checked local archival music)'})
        with urllib.request.urlopen(req, timeout=30) as response:
            data=response.read()
        target.write_bytes(data)
        print(entry['id'], len(data))
    except urllib.error.HTTPError as err:
        print(entry['id'], err.code, 'retry-after', err.headers.get('Retry-After'))
        if err.code==429: break
