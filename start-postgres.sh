#!/bin/bash
export PGPORT=
export PGHOST=
export PGUSER=
export PGDATABASE=
export PGPASSWORD=

# Initialize DB if not exists
if [ ! -d /tmp/pgdata ]; then
  echo "Initializing PostgreSQL database..."
  initdb -D /tmp/pgdata --no-locale --encoding=UTF8 2>&1 | tail -2
  echo "unix_socket_directories = '/tmp'" >> /tmp/pgdata/postgresql.conf
  sed -i "s/#listen_addresses = 'localhost'/listen_addresses = '*'/" /tmp/pgdata/postgresql.conf
  echo "host all all 127.0.0.1/32 trust" >> /tmp/pgdata/pg_hba.conf
fi

# Start PostgreSQL in background
echo "Starting PostgreSQL..."
postgres -D /tmp/pgdata > /tmp/pg.log 2>&1 &
PG_PID=$!
echo $PG_PID > /tmp/pg.pid
sleep 2

# Initialize database schema if empty
psql -h localhost -d postgres -c "SELECT 1 FROM information_schema.tables WHERE table_name='users' LIMIT 1;" 2>/dev/null | grep -q "1" || {
  echo "Initializing database schema..."
  tsx server/init-db.ts > /tmp/init-db.log 2>&1
}

# Seed database if needed
psql -h localhost -d postgres -c "SELECT COUNT(*) FROM users;" 2>/dev/null | grep -q "0" && {
  echo "Seeding database..."
  tsx server/seed.ts > /tmp/seed.log 2>&1
}

echo "PostgreSQL ready!"
