#!/bin/bash

echo ""
echo "========================================"
echo "  Interactive Resume Launcher"
echo "  전서기 AI Creative Director Portfolio"
echo "========================================"
echo ""
echo "Opening resume in browser..."
echo ""

# Get the directory of the script
DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Path to index.html
HTML_FILE="$DIR/index.html"

# Check if file exists
if [ ! -f "$HTML_FILE" ]; then
    echo "[ERROR] index.html not found!"
    echo "Path: $HTML_FILE"
    exit 1
fi

# Detect OS and open with appropriate command
if [[ "$OSTYPE" == "darwin"* ]]; then
    # macOS
    open "$HTML_FILE"
elif [[ "$OSTYPE" == "linux-gnu"* ]]; then
    # Linux
    if command -v xdg-open > /dev/null; then
        xdg-open "$HTML_FILE"
    elif command -v gnome-open > /dev/null; then
        gnome-open "$HTML_FILE"
    else
        echo "Please open index.html manually in your browser"
    fi
else
    echo "Unsupported OS. Please open index.html manually."
fi

echo ""
echo "✅ Resume opened in browser!"
echo ""
echo "Having issues?"
echo "1. Try opening index.html directly in another browser"
echo "2. Chrome or Edge browser is recommended"
echo "3. Run compatibility-test.html to check browser support"
echo ""
echo "Contact: jsg5080@gmail.com"
echo ""
