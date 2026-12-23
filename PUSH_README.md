# Safe, Clean & Secure Push Guide

Follow this checklist before **every** commit and push on `CIT-U-SSG-Website`.

---

## 1. Verify Git Author Identity (Required for Vercel)
Vercel can block automatic deployments if commits use an unlinked or noreply email. Always ensure repo-local Git identity matches the Vercel-linked GitHub account:

```powershell
git config user.name "Zephyrdoestech"
git config user.email "eraldarryll@gmail.com"
```

---

## 2. Security & Hygiene Checklist
Before staging any files, verify:
- **No secrets or credentials:** Never stage `.env*` files, `sb_secret_*` keys, `SUPABASE_SERVICE_ROLE_KEY`, or JWT tokens.
- **No PII or temporary data:** Never stage `.xlsx`, `.csv`, `.pdf`, or scratch files containing student IDs, birthdates, phone numbers, addresses, or personal emails.
- **No `node_modules/`:** Never commit `node_modules/` or install packages at the repository root. All app dependencies belong in `ssg-app/package.json` and `ssg-app/package-lock.json`.
- **Keep `.gitignore` intact:** Both root `.gitignore` and `ssg-app/.gitignore` must ignore `.env*` and `node_modules/`.

---

## 3. Pre-Push Build & Typecheck Verification
Run inside `ssg-app/` before committing code changes:

```powershell
cd ssg-app
npx --no-install tsc --noEmit
npm run build
cd ..
```

Both commands must exit with code `0`.

---

## 4. Clean Stage, Secret Scan & Safe Push
1. **Sync remote state first (never `--force` push to `main`):**
   ```powershell
   git fetch origin
   git status -sb
   ```
2. **Stage only reviewed files** (avoid blind `git add -A` if untracked scratch files exist):
   ```powershell
   git add <reviewed-files>
   ```
3. **Scan staged files and diff for secrets or PII:**
   ```powershell
   git diff --cached --name-only | Select-String -Pattern '\.env|\.xlsx|\.csv|secret|node_modules'
   git diff --cached -- ':!*package-lock.json' | Select-String -Pattern 'sb_secret|eyJhbGci|SUPABASE_SERVICE_ROLE_KEY'
   ```
   Both checks must return **no matches**.
4. **Commit with a clear, descriptive message** and push fast-forward:
   ```powershell
   git commit -m "type(scope): concise description"
   git push origin main
   ```
5. **Confirm clean post-push state:**
   ```powershell
   git status -sb
   git log -n 2 --format="%h %an <%ae> %s"
   ```

---

## 5. Deployment Reference
- **Hosting:** Vercel (`zephyrdoestechs-projects/v0-201`)
- **Live URL:** `https://v0-201.vercel.app`
- **Root Directory:** `ssg-app`
- **Database:** Supabase (`ejwndwapeungfevejeyl`)
