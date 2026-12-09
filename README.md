# Mobile Application Security — OWASP MASVS

## Project Overview

A practical security assessment and hardening project based on
Damn Vulnerable Bank, an intentionally vulnerable Android banking application.

This project demonstrates a complete security engineering workflow,
from baseline assessment to remediation, testing and reproducible deployment.

## Architecture

| Component | Technology |
|---|---|
| Mobile application | Android, Java, C/C++ |
| Backend API | Node.js, Express |
| Database | MySQL |
| Deployment | Docker Compose |
| Security framework | OWASP MASVS and MASTG |

## Security Improvements

- HTTPS communication with certificate validation.
- Secure database connections using TLS.
- Password hashing with bcrypt (cost factor 12).
- Server-side session revocation.
- Authentication rate limiting.
- Server-side authorization controls.
- Financial transaction integrity checks.
- Database constraints and least-privilege permissions.
- Android sensitive screen protection.
- Dependency remediation and native binary hardening.
- Automated generation of laboratory certificates and credentials.

## Security Assessment Results

| Metric | Baseline | After remediation |
|---|---:|---:|
| Container vulnerability findings | 3,819 | 215 |
| Critical findings | 260 | 0 |
| High findings | 1,369 | 68 |

The recorded scans show a 94.37% reduction in vulnerability
findings and elimination of all detected critical findings.

These results represent point-in-time scanner observations,
not a guarantee that the application is vulnerability-free.

## Testing and Evidence

- 13 automated backend tests passed.
- Android debug build and unit-test tasks completed successfully.
- Automated backend laboratory deployment validated.
- 75 evidence references covering 76 artifacts.

## Documentation

- [Security audit and remediation plan](docs/security-audit.md)
- [Security evidence index](docs/evidence-index.md)
- [Installation guide](docs/installation-guide.md)

## Project Structure

    application/    Android application and backend source code
    docs/           Security documentation
    evidence/       Screenshots and terminal evidence

## Scope and Limitations

This project is an educational security laboratory.
It is not intended for production banking operations.

Remaining dependency findings, legacy Android build tools
and incomplete security control coverage require further review.

Full OWASP MASVS compliance is not claimed.

## Credits

Based on [Damn Vulnerable Bank](https://github.com/rewanthtammana/Damn-Vulnerable-Bank)
by Rewanth Tammana.

Original licensing and attribution are preserved.

## Author

**Nour Haissan**

Mobile Application Security — Security Assessment and Hardening.

- [GitHub](https://github.com/noor-hayssan)
- [LinkedIn](https://www.linkedin.com/in/nour-haissan-988a47337/)
