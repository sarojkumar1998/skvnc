CuteSite Rebuild (skvnc)
-------------------------
This folder is ready to push to GitHub and deploy on Vercel.

Files:
- index.html
- css/style.css
- js/main.js
- assets/ (empty - add images here)
- vercel.json
- README_DEPLOY_VERCEL.md
- .gitignore

To push to GitHub (replace path if needed):
cd /path/to/skvnc_project
git init
git add .
git commit -m "Initial commit — CuteSite rebuild"
git branch -M main
git remote add origin https://github.com/sarojkumar1998/skvnc.git
git push -u origin main

Deploy on Vercel:
1. Go to vercel.com and import the repository.
2. Vercel will auto-detect a static site and publish it.
