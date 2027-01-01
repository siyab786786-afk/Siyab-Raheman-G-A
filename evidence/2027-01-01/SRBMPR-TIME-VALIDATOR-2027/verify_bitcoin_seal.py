#!/usr/bin/env python3
"""Verify the local research-file seal and the separate historic Bitcoin Genesis witness.
No network, transaction, mining, clinical validation, or blockchain anchoring is performed.
"""
import hashlib, json, struct
from pathlib import Path
ROOT=Path(__file__).resolve().parent
def h256(x): return hashlib.sha256(x).digest()
def h256d(x): return h256(h256(x))
def merkle(xs):
    xs=list(xs)
    if not xs: raise ValueError("empty list")
    while len(xs)>1:
        if len(xs)%2:xs.append(xs[-1])
        xs=[h256d(xs[i]+xs[i+1]) for i in range(0,len(xs),2)]
    return xs[0]
def main():
    s=json.loads((ROOT/'SRBMPR-Bitcoin-Style-Integrity-Seal.json').read_text())
    leaves=[]
    for row in s['research_seal']['files']:
        name=row['name']
        if Path(name).name != name:raise ValueError('unsafe name')
        body=(ROOT/name).read_bytes()
        assert h256(body).hex()==row['sha256'],name+' SHA256 mismatch'
        assert h256d(body).hex()==row['sha256d'],name+' SHA256d mismatch'
        leaves.append(h256d(body))
        assert h256d(b'\x01'+body)!=h256d(body), 'tamper test failed'
    assert merkle(leaves).hex()==s['research_seal']['merkle_root_sha256d']
    b=s['historical_bitcoin_genesis']
    header=bytes.fromhex(b['header_hex'])
    assert len(header)==80
    assert h256d(header)[::-1].hex()==b['expected_hash_display_order']
    target=(b['nBits']&0xffffff) << (8*((b['nBits']>>24)-3))
    assert int.from_bytes(h256d(header),'little')<=target
    assert h256d(header[:-1]+bytes([header[-1]^1]))!=h256d(header)
    print('PASS: '+str(len(leaves))+' files SHA-256/SHA-256d; Merkle root; tamper checks; historical Bitcoin Genesis header and target.')
    print('Research seal: LOCAL ONLY. No new Bitcoin block or on-chain timestamp.')
if __name__=='__main__':main()
