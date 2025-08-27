#!/bin/bash

# MultiVendor E-Commerce Platform Development Script
# This script starts both the backend and frontend in development mode

echo "🚀 Starting MultiVendor E-Commerce Platform..."

# Function to cleanup background processes
cleanup() {
    echo "🛑 Stopping all processes..."
    pkill -f "ts-node-dev"
    pkill -f "next"
    exit 0
}

# Set up signal handlers
trap cleanup SIGINT SIGTERM

# Start backend
echo "🔧 Starting backend server..."
cd backend && npm run dev &
BACKEND_PID=$!

# Wait a moment for backend to start
sleep 3

# Start frontend
echo "🎨 Starting frontend server..."
cd frontend && npm run dev &
FRONTEND_PID=$!

echo "✅ Both servers are starting..."
echo "📊 Backend: http://localhost:3000"
echo "🎨 Frontend: http://localhost:3001"
echo ""
echo "Press Ctrl+C to stop both servers"

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID 