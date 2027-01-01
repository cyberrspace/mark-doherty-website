# GitHub, Vercel and domain guide

## 1. Open the project in Visual Studio Code

1. Unzip the project somewhere permanent, such as `Documents/mark-doherty-website`.
2. In VS Code, choose **File > Open Folder** and select it.
3. Open **Terminal > New Terminal** and run `npm install`, then `npm run dev`.

## 2. Put it on GitHub

1. Install [Git](https://git-scm.com/downloads) if `git --version` shows an error.
2. On GitHub, choose **New repository**. Name it `mark-doherty-website`, set it to **Private**, and do not add a README, licence or .gitignore, since the project has them.
3. In the VS Code terminal, run these one at a time. Replace `YOUR-USERNAME`.

```bash
git init
git add .
git commit -m "Build Mark Doherty author website"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/mark-doherty-website.git
git push -u origin main
```

If Git asks who you are, run these once and commit again:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

### Save later changes

```bash
npm run lint
npm run build
git add .
git commit -m "Add Lyrical cover"
git push
```

Never commit passwords or keys. Files named `.env` are already ignored.

## 3. Publish on Vercel

Mark should ideally own the Vercel account and invite you, so the site stays his.

1. Create an account at [vercel.com](https://vercel.com) and choose **Continue with GitHub**.
2. Choose a plan. The free Hobby plan has no team members, so inviting you to Mark's account needs Pro (listed at $20 per developer seat each month in December 2026). Hobby has also been limited to personal, non-commercial use, so read Vercel's current terms before using it for this paid client site.
3. Choose **Add New > Project**, allow access to the `mark-doherty-website` repository, and choose **Import**.
4. Leave every setting as detected (Framework: Next.js). There are no environment variables to add.
5. Choose **Deploy**. You get a `vercel.app` address to share with Mark for approval.

From then on, each push to `main` updates the live site. Pushes to other branches get their own preview address.

## 4. Connect moenkopimemories.org

**A domain registration** is the yearly rental of the name, held at a registrar. **Hosting** is the computer that serves the pages. They are separate, so Mark can keep the domain he has, where it is, and only change what it points to. There is no need to buy a new one or transfer it.

Do this only after the launch checklist is complete, because the old website stops showing at this address.

1. Before anything else, save the old site's text, images and the "Power of Tides" PDF.
2. In the Vercel project, open **Settings > Domains** and add `www.moenkopimemories.org`. Add `moenkopimemories.org` too and set it to redirect to the `www` address, which is the one the site uses.
3. Vercel shows the exact DNS records for this project: an **A** record for `moenkopimemories.org` and a **CNAME** record for `www`. Copy the values shown there, not values from another guide.
4. Sign in where the domain's DNS is managed. Mark moved both the domain and the website to Articulation (articulationsites.com), so start there. Replace the existing A, AAAA or CNAME records for those two names with Vercel's.
5. Leave all other records alone, above all **MX** and **TXT** records, which handle email.
6. Wait for Vercel to mark both names as valid. DNS changes can take time to spread.

**HTTPS** needs no setup. Vercel issues and renews the certificate once the records are valid.

## 5. Check the live site

- Open `https://www.moenkopimemories.org` and look for the padlock.
- Open `http://moenkopimemories.org` and confirm it moves to the secure `www` address.
- Open an old address, such as `/some-unique-sonnets`, and confirm it lands on the new page.
- Select **Preorder Lyrical** and confirm the Unsolicited Press page opens in a new tab.
- Test the menu on a phone.
- In [Google Search Console](https://search.google.com/search-console), submit `https://www.moenkopimemories.org/sitemap.xml`.
