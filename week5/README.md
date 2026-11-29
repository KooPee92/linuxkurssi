# Week 5 – Automatic Deployment and AI Chatbot

## Project Overview

This project is a self-hosted AI chatbot running on an
Ubuntu 26.04 LTS virtual machine in CSC cPouta.

**Website:** http://195.148.23.48/viikko5/

**GitHub:** https://github.com/KooPee92/linuxkurssi

## Application Architecture

- Nginx: public web server and reverse proxy.
- Gunicorn: runs the Flask application on localhost.
- Flask: handles chatbot requests and conversation history.
- Ollama: runs the local Gemma 3 4B language model.
- MariaDB: stores user and assistant messages.
- systemd: manages application and deployment services.

## CI/CD Pipeline

GitHub Actions automatically tests and deploys changes
to the Week 5 application on the main branch.

The pipeline:

1. Checks out the GitHub repository.
2. Installs Python dependencies.
3. Runs Ruff code checks.
4. Runs automated pytest tests.
5. Connects to the server through Tailscale and SSH.
6. Transfers application files to a staging directory.
7. Triggers the deployment through a restricted sudo command.
8. Prepares and activates a versioned application release.
9. Restarts the application and checks its health endpoint.

A failed test prevents deployment.

## Security and Permissions

Separate Linux users are used for different tasks:

- week5deploy: receives application files and triggers deployment.
- week5build: installs and prepares application dependencies.
- week5app: runs the Flask application without root permissions.

Deployment uses SSH key authentication and Tailscale.

Application files are owned by root with restricted permissions.
Database credentials are stored outside the repository.

## Database

MariaDB stores conversation history in the week5_chat database.

The messages table contains the message ID, session ID,
message role, content and creation timestamp.

The application uses a separate database account rather
than the MariaDB root account.

## Testing and Health Checks

GitHub Actions runs automated Python tests and Ruff checks.

The /viikko5/health endpoint returns the deployment status
and current Git commit identifier.

The deployment verifies this endpoint before reporting success.

## Rollback

Versioned releases are stored in /opt/viikko5/releases/.

The active version is selected using the
/opt/viikko5/current symbolic link.

Manual rollback to an earlier release and restoration
of the latest release have been tested successfully.

The deployment script includes an automatic rollback
procedure, but a simulated failed deployment has
not been tested separately.

## Server Resources and AI Model

- Operating system: Ubuntu 26.04 LTS
- CPU: 4 virtual cores
- RAM: 7.6 GiB
- Disk: approximately 77 GB

The following Ollama models were tested:

- Qwen 2.5 3B
- Qwen 3.5 4B
- Gemma 3 4B
- Gemma 3 1B

Gemma 3 4B was selected because it produced
clearer Finnish responses.

A short response took approximately 13 seconds
when the model was already loaded into memory.

## Useful Commands

Application status:
    sudo systemctl status viikko5

Health check:
    curl http://127.0.0.1/viikko5/health

Loaded AI model:
    ollama ps

Application logs:
    sudo journalctl -u viikko5 -n 30 --no-pager

Nginx configuration check:
    sudo nginx -t

## Project Status

The chatbot, MariaDB integration, automated tests,
GitHub Actions deployment and manual rollback
have been successfully tested.
