# Week 6 – Docker, SearXNG and Virtual Hosts

## Project Overview

This project demonstrates Docker containers, Nginx reverse proxy,
dynamic DNS, HTTPS and name-based virtual hosting.

The project runs on an Ubuntu 26.04 LTS virtual machine
hosted on CSC cPouta.

**Status:** Completed.

## Part A – Docker and SearXNG

Installed Docker Engine and Docker Compose.

Deployed the SearXNG metasearch engine inside a Docker container.

Configured Nginx as a reverse proxy for `/salainenhakukone/`.

Created TheShire, a Middle-earth inspired search homepage
with an animated Palantir search experience.

Customized the SearXNG search results page.

### Docker Verification

Verified the container using `sudo docker ps`.

Checked resource usage using `sudo docker stats --no-stream`.

Both screenshots are available in `website/images/`
and on the Week 6 documentation website.

### Websites

**Week 6 Documentation:** http://195.148.23.48/viikko6/

**TheShire Homepage:** http://195.148.23.48/TheShire/

**SearXNG Homepage:** http://195.148.23.48/salainenhakukone/

## Part B – DNS and Virtual Hosts

Configured two name-based Nginx virtual hosts
on the same CSC cPouta server.

### University HTTPS Virtual Host

**DNS:** srv066.dyn.oulu.net

**Website:** https://srv066.dyn.oulu.net/

**Protocol:** HTTPS (TCP 443)

Configured dynamic DNS to point to the CSC server.

Installed and verified the wildcard TLS certificate
for `*.dyn.oulu.net`.

### CSC HTTP Virtual Host

**DNS:** fip-195-148-23-48.kaj.poutavm.fi

**Website:** http://fip-195-148-23-48.kaj.poutavm.fi/

**Protocol:** HTTP (TCP 80)

Created a Christmas-themed website with animated snowfall.

### Verification

Both DNS names resolve to `195.148.23.48`.

Both websites were tested successfully in a web browser.

Nginx configuration was verified using `sudo nginx -t`.

## Technologies

- Ubuntu 26.04 LTS
- CSC cPouta
- Docker Engine and Docker Compose
- SearXNG
- Nginx
- Dynamic DNS
- HTTPS / TLS
- HTML, CSS and JavaScript
- Git and GitHub

## Project Structure

- `searxng/` – Docker and SearXNG configuration
- `theshire/` – Custom search homepage
- `palantir/` – Search results styling
- `nginx/` – Search engine reverse proxy configuration
- `virtual-hosts/` – University and CSC websites and Nginx configurations
- `website/` – Week 6 documentation and Docker screenshots

## Security

The TLS private key and DynDNS credentials
are not stored in this public GitHub repository.

The SearXNG container listens on `127.0.0.1:8080`
and is accessed through Nginx.

## Status

**Completed – December 2026**
