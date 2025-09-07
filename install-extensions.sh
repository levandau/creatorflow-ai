#!/bin/bash
# Script để cài đặt Cursor Extensions

echo "🔧 Installing Cursor Extensions..."

# MongoDB for VS Code
code --install-extension mongodb.mongodb-vscode

# REST Client
code --install-extension humao.rest-client

# Thunder Client
code --install-extension rangav.vscode-thunder-client

# GitLens
code --install-extension eamodio.gitlens

echo "✅ All extensions installed successfully!"
echo "🔄 Please restart Cursor to activate extensions"
