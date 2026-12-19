# Install Node.js (LTS) on Windows

*AgenticQA Technologies · JavaScript & Playwright Class*

Node.js lets JavaScript run outside the browser. Playwright runs on Node.js, so every student needs it installed.

---

## Pick ONE install option

### Option 1: winget (recommended)

Open **PowerShell** or **Command Prompt** and run:

```powershell
winget install OpenJS.NodeJS.LTS
```

### Option 2: Chocolatey

Only if Chocolatey is already installed. Open **PowerShell as Administrator** and run:

```powershell
choco install nodejs-lts
```

### Option 3: Direct download

1. Go to **nodejs.org**
2. Click the **LTS** button
3. Download the Windows installer (`.msi`)
4. Run it and keep the default options

---

## npm comes with Node.js

npm (Node Package Manager) is bundled with Node.js. You do **not** need to install it separately.

---

## Close and reopen the terminal

After installing, **close your terminal and open a new one**. An already open terminal will not see the new `node` and `npm` commands. If `npm` is still not found, restart the laptop.

---

## Check the install

```powershell
node -v
npm -v
```

If both commands print version numbers, you're ready. Your exact numbers may differ, and that's fine.

---

## Fix: "running scripts is disabled on this system"

If PowerShell shows an error like `npm.ps1 cannot be loaded because running scripts is disabled on this system`, run this **once**:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

Type `Y` if it ask

s to confirm. This only changes the setting for your own user account and does not need admin rights.

**Alternative:** use **Command Prompt** (`cmd`) instead of PowerShell. This error does not happen there.
