# Secure Laboratory Installation Guide

## Prerequisites

- Windows 11 with Git Bash
- Docker Desktop with Docker Compose
- OpenSSL
- Java 8 JDK
- Android Studio and Android SDK
- Android SDK Platform 29
- Android NDK 21.0.6113669
- Android emulator

## 1. Backend Installation

From the repository root:

    cd application/damn-vulnerable-bank
    bash setup-lab.sh

The installation script automatically generates:

- Independent TLS certificates.
- Random database passwords and JWT secret.
- Docker containers and database schema.
- Three fictional demonstration accounts.

The default HTTPS port is 3443.

## 2. Private Configuration

Generated credentials and certificates are stored outside
the repository in:

    $HOME/dvbank-portfolio-lab

Never publish this directory or its contents.

## 3. Android Certificate Configuration

From the damn-vulnerable-bank directory:

    mkdir -p DamnVulnerableBank/app/src/debug/res/raw
    cp "$HOME/dvbank-portfolio-lab/backend/ca.crt" DamnVulnerableBank/app/src/debug/res/raw/dvbank_lab_ca.crt

The debug application trusts the laboratory CA.
The release application does not include this debug CA.

## 4. Android Build

    cd DamnVulnerableBank
    ./gradlew assembleDebug testDebugUnitTest

The debug APK is generated under:

    app/build/outputs/apk/debug/

The Android emulator connects to:

    https://10.0.2.2:3443

## 5. Demonstration Accounts

| Username | Role |
|---|---|
| demo_user01 | Customer |
| demo_user02 | Customer |
| demo_admin | Administrator |

Random passwords are available in the private
demo-credentials.txt file.

## 6. Installation Limitations

- The setup script currently targets Windows Git Bash.
- The default HTTPS port must be available.
- Existing private installation directories are not overwritten.
- Legacy Android build dependencies remain necessary.
- Certificate renewal is currently manual.
- This laboratory is not intended for production use.
