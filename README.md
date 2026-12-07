# Linux Administrator Course

This repository contains my weekly assignments for the Linux Administrator course.

I am using an Ubuntu 26.04 LTS virtual machine hosted on CSC cPouta.

## Week 1 – Linux Web Server

Installed and configured an Ubuntu Linux server with Nginx.

Created a public website and practised basic Linux commands.

**Website:** http://195.148.23.48/

**Files:** [Week 1](week1/)

## Week 2 – Python Web Application

Created a Python web application using Flask, Gunicorn, Nginx and MariaDB.

The application includes a visitor counter that stores the number of visits in a database.

Tested automatic service startup and database persistence after rebooting the server.

**Website:** http://195.148.23.48/viikko2/

**Files:** [Week 2](week2/)

## Week 3 – Bash and Server Status Report

Created a Bash script that collects server information,
including uptime, disk usage and RAM.

The script generates an HTML report that is updated
automatically every minute using Cron.

Tested the disk space status function and verified
that automatic updates continue after a server reboot.

**Status:** Completed.

**Website:** http://195.148.23.48/viikko3/

**Files:** [Week 3](week3/)

## Week 4 – Server Cloning, Backups and Database Replication

Created a second Ubuntu server using a snapshot in CSC cPouta.

Configured automatic hourly backups using Bash, rsync, SSH and Cron.

Set up continuous MariaDB replication between two servers.
Server B displays the replicated visitor counter without increasing it.

Tested automatic backups, file restoration and server reboot.

**Status:** Completed.

**Server A:** http://195.148.23.48/viikko2/

**Server B:** http://195.148.20.234/viikko4/

**Files:** [Week 4](week4/)

## Week 5 – Automatic Deployment and AI Chatbot

Created an AI chatbot running on my own Ubuntu Linux server.

The application uses Flask, Gunicorn, Nginx, Ollama and the
Gemma 3 4B language model.

MariaDB stores the conversation history.

Configured automatic deployment using GitHub Actions,
Tailscale, SSH and systemd.

Each deployment runs automated Python tests and code checks
before transferring and publishing the application.

Implemented a health endpoint to verify successful deployments.

Tested application version rollback and restoration.

**Status:** Completed.

**Website:** http://195.148.23.48/viikko5/

**Files:** [Week 5](week5/)

**Technical Documentation:** [Week 5 README](week5/README.md)

## Week 6 – Docker, SearXNG and Virtual Hosts

Deployed the SearXNG metasearch engine using Docker.

Configured Nginx as a reverse proxy to provide public access
to the search engine at `/salainenhakukone/`.

Created a custom Middle-earth inspired search homepage called
TheShire, featuring an animated Palantir search experience.

Published Docker container status and resource usage screenshots
on the Week 6 documentation website and in this repository.

Configured two name-based Nginx virtual hosts on the same
CSC cPouta server:

- University DNS name with HTTPS and a wildcard TLS certificate.
- CSC DNS name with HTTP and a Christmas-themed website.

Verified that both DNS names resolve to the server and that
the websites are publicly accessible.

**Status:** Completed.

**Week 6 Documentation:** http://195.148.23.48/viikko6/

**TheShire Homepage:** http://195.148.23.48/TheShire/

**SearXNG Homepage:** http://195.148.23.48/salainenhakukone/

**University HTTPS Server:** https://srv066.dyn.oulu.net/

**CSC Christmas Server:** http://fip-195-148-23-48.kaj.poutavm.fi/

**Files:** [Week 6](week6/)

## Version Control

I use Git and GitHub to track the development of my assignments.

The commit history shows the different stages of the projects.
