import os
import sys

# Add root and backend to path so we can import from backend
root_dir = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.append(root_dir)
sys.path.append(os.path.join(root_dir, "backend"))

from backend.main import app

# This is the entry point for Vercel
# Vercel will look for an 'app' or 'handler' object
