import os
import uuid
from werkzeug.utils import secure_filename
import logging
from config import Config

logger = logging.getLogger(__name__)

def allowed_file(filename):
    """Check if file extension is allowed"""
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in Config.ALLOWED_AUDIO_EXTENSIONS

def save_uploaded_file(file):
    """Save uploaded file and return filepath"""
    try:
        if not file or file.filename == '':
            raise ValueError("No file provided")
        
        if not allowed_file(file.filename):
            raise ValueError("File type not allowed")
        
        # Generate unique filename
        original_filename = secure_filename(file.filename)
        unique_filename = f"{uuid.uuid4()}_{original_filename}"
        filepath = os.path.join(Config.UPLOAD_FOLDER, unique_filename)
        
        # Save file
        file.save(filepath)
        logger.info(f"Saved file: {filepath}")
        
        return filepath
    
    except Exception as e:
        logger.error(f"Error saving file: {str(e)}")
        raise

def cleanup_file(filepath):
    """Delete file from filesystem"""
    try:
        if filepath and os.path.exists(filepath):
            os.remove(filepath)
            logger.info(f"Cleaned up file: {filepath}")
    except Exception as e:
        logger.error(f"Error cleaning up file: {str(e)}")