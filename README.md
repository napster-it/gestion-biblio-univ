# VulnScanner

Scanner de vulnérabilités réseau en Python, en ligne de commande ou via une interface web.
Projet personnel, réalisé pour apprendre.

## Fonctions

- Découverte d'hôtes et scan de ports
- Détection des services (bannières)
- Recherche de CVE dans une base SQLite locale
- Tests SSL/TLS et mots de passe faibles
- Rapports HTML, PDF et JSON

## Installation

Python 3.10 ou plus. Commandes pour PowerShell :

```powershell
git clone https://github.com/napster-it/VulnScanner.git
cd VulnScanner
python -m venv .venv
.venv\Scripts\Activate.ps1
pip install -r requirements.txt
python populate_cve_database.py
```

## Utilisation

En ligne de commande :

```powershell
python scanner.py scan 127.0.0.1 --ports 80,443
python scanner.py --help
```

Interface web, sur http://localhost:5000 :

```powershell
python web/app.py
```

## Environnement de test (optionnel)

Le fichier `docker-compose.yml` lance une cible vulnérable (DVWA) pour les essais :

```powershell
docker compose up -d
```

## Avertissement

Ne scannez que des machines et des réseaux qui vous appartiennent ou pour lesquels vous avez une autorisation écrite.
