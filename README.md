#RETINA BURNER
#todo: update content here: 
A Lit (lit.dev) based theme for Jekyll — modernized from the original Polymer 1.0 version
* simple glitched-out blog
* heavy mod, based on https://github.com/sukso96100/jekyll-polymer, Youngbin Han (sukso96100@gmail.com)
* 2026: migrated from Polymer 1.0 / bower to Lit 3 web components (js/components.js), no build step
* SocialSharePrivacy included (https://github.com/panzi/SocialSharePrivacy)

Trashy site using Lit web components on top of jekyll stolen from [lodsb](https://github.com/lodsb/retina-burner) who stole from [sukso96100](https://github.com/sukso96100/jekyll-polymer), but I had to Claude Fable 5 (Medium effort) update the maintened-only Polymer with Lit. 


#Preview
http://v4nt4bl4ck.org

#Background


##Background
GIMP -> Filter -> Map -> Displace(d) Selfie of [M. H.](https://www.linkedin.com/in/marie-hoffmann-33160323/)


#License
MIT


# Local Testing
```bash
# Install Jekyll (one-time)
gem install jekyll bundler

# Install dependencies (gems go to ./vendor/bundle)
bundle install

# Run development server -> http://127.0.0.1:4000
bundle exec jekyll serve
```

# Deployment (GitHub Pages + custom domain)

Deployment is automated via GitHub Actions (`.github/workflows/deploy.yml`):
every push to `main`/`master` builds the site with Jekyll 4 and publishes it
to GitHub Pages. The `CNAME` file keeps the custom domain `v4nt4bl4ck.com`.

One-time setup:

1. Push this repo to GitHub.
2. Repo → **Settings → Pages** → Source: **GitHub Actions**.
3. At your domain registrar (Checkdomain), configure DNS:
   * `A` records for the apex domain (`v4nt4bl4ck.com`) pointing to GitHub Pages:
     `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   * (optional) `AAAA` records: `2606:50c0:8000::153`, `2606:50c0:8001::153`,
     `2606:50c0:8002::153`, `2606:50c0:8003::153`
   * `CNAME` record for `www` → `<your-github-username>.github.io`
4. Repo → **Settings → Pages** → Custom domain: `v4nt4bl4ck.com` → wait for the
   DNS check, then enable **Enforce HTTPS** (certificate is issued automatically).

