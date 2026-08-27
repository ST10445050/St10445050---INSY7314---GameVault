# Run this script from GameVault\backend in PowerShell.
# It creates a LOCAL self-signed certificate for localhost development only.

New-Item -ItemType Directory -Force -Path "certificates" | Out-Null

openssl req -x509 -nodes -newkey rsa:2048 -sha256 `
  -keyout certificates/privatekey.pem `
  -out certificates/certificate.pem `
  -days 365 `
  -subj "/C=ZA/ST=KwaZulu-Natal/L=Durban/O=GameVault/OU=Development/CN=localhost" `
  -addext "subjectAltName=DNS:localhost,IP:127.0.0.1"

Write-Host "Created certificates/privatekey.pem and certificates/certificate.pem"
Write-Host "These files are ignored by Git and must remain private/local."
