# Security Audit and Remediation Plan

## Audit scope

Android application, Node.js backend, MySQL database,
Docker infrastructure and third-party dependencies.

Baseline evidence: EVID-001 through EVID-053.

## Remediation inventory

| ID | Finding | Preliminary severity | Evidence |
|---|---|---|---|
| V-01 | Insecure JWT secret management | Critical | 027 |
| V-02 | Plaintext password storage | High | 024 |
| V-03 | Insecure HTTP and weak cryptography | High | 036, 037, 052, 053 |
| V-04 | Session management weaknesses | High | 033, 034, 043 |
| V-05 | Sensitive information in logs | High | 030, 038 |
| V-06 | Unencrypted local token storage | High | 039 |
| V-07 | Excessive database privileges and hardcoded credentials | High | 026, 027 |
| V-08 | Vulnerable and obsolete dependencies | Variable | 013-021, 029, 050 |
| V-09 | Insufficient credential validation | High | 047 |
| V-10 | Insufficient transfer amount validation | Medium | 040, 044, 045 |
| V-11 | Insufficient WebView URL validation | High | 040, 051 |
| V-12 | Missing explicit authentication rate limiting | High | 030 |
| V-13 | Server error information disclosure | Medium | 030 |
| V-14 | Sensitive information in recent apps | Medium | 041 |
| V-15 | Backend running as root | Medium | 028 |
| V-16 | PDF binary integrity defect | Pending classification | 046 |

## Potential risks requiring further validation

- Concurrent transaction integrity.
- Cross-account isolation.
- Exported Android components.
- Server-side enforcement of additional authentication.
- Android backup exposure.
- Sensitive cache persistence.
- Root, Frida and debugger protections.
- Tapjacking.
- External services and Firebase.
- Database integrity constraints.

## Academic report selection

| Finding | MASVS v2 | Evidence |
|---|---|---|
| Insecure HTTP | MASVS-NETWORK-1 | 036 |
| Weak cryptography | MASVS-CRYPTO-1, MASVS-CRYPTO-2 | 037 |
| Session management | MASVS-AUTH-1 | 033, 034 |
| Sensitive token logging | MASVS-STORAGE-2 | 038 |
| Local token storage | MASVS-STORAGE-1 | 039 |

## Remediation roadmap

1. Modernize backend runtime and dependencies.
2. Secure database configuration and privileges.
3. Secure password storage and input validation.
4. Improve JWT and session management.
5. Secure network communications and cryptography.
6. Enforce financial integrity and authorization.
7. Protect Android storage and remove sensitive logs.
8. Secure Android components and WebView.
9. Modernize Android dependencies and native libraries.
10. Apply additional hardening and regression testing.

## Validation requirements

- Preserve baseline evidence.
- Document each source code modification.
- Perform before-and-after security checks.
- Run functional regression tests.
- Repeat dependency security scans.
- Document residual risks and testing limitations.

## Audit limitations

Severity classifications are preliminary and qualitative.
Dynamic testing coverage is partial.
Scanner findings do not establish exploitability.
No CVE-specific exploitation was demonstrated.
Potential risks are not confirmed vulnerabilities.
Backend controls require separate server-side assessment.
Individual MASTG test mappings remain to be finalized.
Full OWASP MASVS compliance is not claimed.

## References

- https://mas.owasp.org/MASVS/
- https://mas.owasp.org/MASTG/
- https://mas.owasp.org/MASWE/
- https://owasp.org/www-project-application-security-verification-standard/

## Supplementary evidence limitations

EVID-051 confirms WebView JavaScript activation, not URL exploitation.
EVID-052 and EVID-053 demonstrate a cryptographic round trip using synthetic data, not credential interception.

## Final Remediation Results

| Metric | Baseline | Final |
|---|---:|---:|
| Container vulnerability findings | 3819 | 215 |
| Critical findings | 260 | 0 |
| High findings | 1369 | 68 |

Overall reduction in detected findings: 94.37%.

## Final Validation

- Android debug build completed successfully.
- Android unit-test tasks completed successfully.
- All 13 automated backend tests passed.
- Database TLS and least-privilege permissions validated.
- Automated backend laboratory installation validated.
- 75 evidence references covering 76 artifacts.

## Residual Risks and Limitations

- Remaining dependency vulnerability findings.
- Legacy Android build toolchain.
- Limited automated security test coverage.
- Fresh Android certificate integration requires runtime validation.
- Full OWASP MASVS compliance is not claimed.

## Conclusion

The project demonstrates a structured security assessment,
remediation and validation workflow in a controlled educational
laboratory environment.

The hardened application is not intended for production use.
