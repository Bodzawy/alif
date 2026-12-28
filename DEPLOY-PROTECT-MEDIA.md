# Protecting the recordings and videos on the server

In production **nginx** serves `/audio/ar/` and `/videos/` directly (see `DEPLOY-AUDIO.md`, `DEPLOY-VIDEOS.md`), so the
login check and the request limit in `src/middleware.ts` never see those requests. (They do protect `/audio/a1/…` and
everything in `npm run dev`.) To get the same two rules for the nginx-served files, do this once:

## 1. Limit zone (once, in the `http { }` block of `/etc/nginx/nginx.conf`, or a file in `conf.d/`)

```nginx
limit_req_zone $binary_remote_addr zone=alif_media:10m rate=10r/s;
```

## 2. Login check and limit in the two locations

In `/etc/nginx/sites-available/alif`, add this location (before `location /api/`), and inside the existing
`location /audio/ar/` and `location /videos/` add the three lines marked `# NEW`:

```nginx
    # Asks the app whether the browser has a valid session (200 = yes, 401 = no). The cookie is passed along.
    location = /_alif_auth {
        internal;
        proxy_pass http://127.0.0.1:3100/api/auth/me;   # same upstream as location / (check the port in your file)
        proxy_pass_request_body off;
        proxy_set_header Content-Length "";
        proxy_set_header Cookie $http_cookie;
    }

    location /audio/ar/ {
        auth_request /_alif_auth;                        # NEW
        limit_req zone=alif_media burst=60 nodelay;      # NEW
        limit_req_status 429;                            # NEW
        alias /var/www/alif-audio/ar/;
        # logged-in files must not be shared by a proxy cache
        add_header Cache-Control "private, max-age=31536000, immutable";
        add_header Strict-Transport-Security "max-age=31536000" always;
        access_log off;
    }
    # /videos/ the same way: the three NEW lines, and "private" instead of "public" in Cache-Control.
```

Then: `nginx -t` and only if it says OK `systemctl reload nginx`. Take a copy of the file first.

## 3. Check

- Logged out (private window): `https://<domain>/audio/ar/<any clip>.mp3` → **401**.
- Logged in: a lesson plays its clips as before.
- `for i in $(seq 1 200); do curl -s -o /dev/null -w "%{http_code} " https://<domain>/audio/ar/x.mp3; done` → many 401/429, no 200 without a cookie.

## What this does **not** do

A logged-in learner can still save a clip they hear (a browser can always record what it plays). The limits and the
terms (`/agb`, "Urheberrecht") make mass copying hard and give legal ground; they do not make it impossible.
If Cloudflare is put in front of the domain, also add a rate-limiting rule there for `/audio/*` and `/videos/*`.
