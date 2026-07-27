import os
import sys
import subprocess
try:
    import uvicorn
    import fastapi
except ImportError:
    print('[STARTUP] Installing dependencies to /tmp/deps...')
    subprocess.check_call([sys.executable, '-m', 'pip', 'install', '-r', 'requirements.txt', '--target', '/tmp/deps'])
    sys.path.insert(0, '/tmp/deps')
    import uvicorn

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
port_str = os.environ.get('X_CATALYST_PORT', os.environ.get('PORT', '9000'))
port = int(port_str)

if __name__ == '__main__':
    print(f'[STARTUP INFO] Starting Uvicorn on 0.0.0.0:{port}')
    try:
        uvicorn.run('main:app', host='0.0.0.0', port=port)
    except BaseException as e:
        print(f'CRITICAL ERROR: {e}')
        import traceback
        traceback.print_exc()
        import time
        time.sleep(120)
