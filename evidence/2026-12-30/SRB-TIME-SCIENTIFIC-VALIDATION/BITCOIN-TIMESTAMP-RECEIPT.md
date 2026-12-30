# SRBMPR | SRB TIME — Bitcoin timestamp receipt

Issued 30 December 2026, Dubai time. The three public scientific validation files in commit d3afa38b12515d3e3b3016f7c52f08c80981e618 were byte-verified against their public downloads. SHA-256 list: [SRB-TIME-SHA256SUMS.txt](SRB-TIME-SHA256SUMS.txt).

Manifest SHA-256: `8d30c67442e26c3c9c5b1dc58ed87b2b9a8afa07242c1ff7088d1b9dc0e94f73`.

Detached [OpenTimestamps proof](SRB-TIME-SHA256SUMS.txt.ots) SHA-256: `1c1c5f2d742d8c0f0d8a30a2c5eb6a78c2aacd8f1976b146d7d04dfcc51a3a17`.

**Status: PENDING BITCOIN CONFIRMATION.** Four calendar services returned pending attestations (Alice, Bob, Finney, Catallaxy). This is no mining reward, transaction or confirmed Bitcoin block inclusion yet. No private data or wallet credentials submitted. Only the public manifest commitment was sent. No fee was paid by us.

Download all three research files, the manifest and detached proof into one folder. Verify file hashes using `sha256sum -c SRB-TIME-SHA256SUMS.txt`; install the official OpenTimestamps client from https://github.com/opentimestamps/opentimestamps-client and run `ots info SRB-TIME-SHA256SUMS.txt.ots`. After calendar confirmation, `ots upgrade SRB-TIME-SHA256SUMS.txt.ots` and verify using a trusted synchronized Bitcoin node: `ots verify SRB-TIME-SHA256SUMS.txt.ots`.

The proof is a timestamp commitment to specific bytes, not scientific endorsement, clinical truth, a medical prediction or an assertion that the body and Bitcoin share a mechanism.

Siyab Raheman — Founder & Framework Developer  
Raziya Raheman — Co-Founder & Time Researcher
