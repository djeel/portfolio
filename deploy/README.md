# Portfolio on the dev VPS

From `~/Projets/portfolio` after the deployment revision is checked out:

```sh
npm ci
npm run build
mkdir -p ~/.config/systemd/user
ln -s "$HOME/Projets/portfolio/deploy/portfolio.service" "$HOME/.config/systemd/user/portfolio.service"
systemctl --user daemon-reload
systemctl --user enable --now portfolio.service
curl --fail http://127.0.0.1:3001/
```

The user service binds only to localhost on port 3001. Cloudflare DNS and tunnel configuration are handled separately by the conductor; do not change them here.
