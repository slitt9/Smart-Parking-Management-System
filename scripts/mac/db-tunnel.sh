#!/bin/bash

# Change to the directory where the script is located
cd "$(dirname "$0")"

# Path to your .env at the project root
ENV_FILE_PATH="../../.env"

# Port search range
START=50000
END=55000
chosen_port=""

# Require DB_CONNECTION_STRING to exist so we can overwrite it
if ! grep -q '^DB_CONNECTION_STRING=' "$ENV_FILE_PATH"; then
  echo "ERROR: DB_CONNECTION_STRING not found in the .env file."
  echo "Please add a line like: DB_CONNECTION_STRING=localhost:1521/stu"
  exit 1
fi

# Find a free local port
for port in $(seq $START $END); do
  if ! lsof -i :"$port" >/dev/null 2>&1; then
    chosen_port="$port"
    break
  fi
done

if [[ -z "$chosen_port" ]]; then
  echo "No free port found in range $START-$END."
  exit 1
fi

# Update DB_CONNECTION_STRING to use the chosen local port
perl -i -pe "s/^DB_CONNECTION_STRING=.*/DB_CONNECTION_STRING=localhost:$chosen_port\/stu/" "$ENV_FILE_PATH"

echo
echo "Building SSH tunnel on port $chosen_port to your Oracle database..."
echo "Updated DB_CONNECTION_STRING in .env to: localhost:$chosen_port/stu"
echo
echo "IMPORTANT: Keep this terminal window open while developing!"
echo "The SSH tunnel must remain active for database connections to work."
echo

# Prompt for CWL and build the tunnel
read -p "Enter your CWL name: " cwl_name
echo "Establishing SSH tunnel..."
exec ssh -L "$chosen_port":dbhost.students.cs.ubc.ca:1522 "$cwl_name"@remote.students.cs.ubc.ca
