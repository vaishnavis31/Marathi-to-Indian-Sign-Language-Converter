#!/bin/bash

echo "🚀 Starting Marathi Translation Project..."
echo ""

# Start Backend
echo "📦 Starting Backend Server..."
cd backend
source ../venv/bin/activate
../venv/bin/python app.py &
BACKEND_PID=$!
echo "✅ Backend started (PID: $BACKEND_PID) at http://localhost:5001"
cd ..

# Wait for backend to start
sleep 3

# Start Frontend
echo ""
echo "⚛️ Starting Frontend Server..."
cd frontend
npm start &
FRONTEND_PID=$!
echo "✅ Frontend started (PID: $FRONTEND_PID) at http://localhost:3000"
cd ..

echo ""
echo "=========================================="
echo "✅ Project is running!"
echo "Backend:  http://localhost:5001"
echo "Frontend: http://localhost:3000"
echo "=========================================="
echo ""
echo "Press Ctrl+C to stop both servers"

# Wait for user interrupt
wait

