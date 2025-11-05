#!/bin/bash
# Simple seed runner that calls /api/seed
echo "Seeding backend (dev)..."
curl -X POST http://localhost:4000/api/seed || echo "Make sure backend is running"
