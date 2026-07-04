import os
from pathlib import Path

class Config:
    """Application configuration"""
    SECRET_KEY = os.getenv('SECRET_KEY', 'marathi-translation-secret-key')
    DEBUG = os.getenv('DEBUG', 'True').lower() == 'true'
    
    # Google Translate API Key
    GOOGLE_TRANSLATE_API_KEY = os.getenv('GOOGLE_TRANSLATE_API_KEY', '')
    
    # CORS settings
    CORS_ORIGINS = os.getenv('CORS_ORIGINS', '*').split(',')
    
    # Upload settings
    BASE_DIR = Path(__file__).parent
    UPLOAD_FOLDER = BASE_DIR / 'uploads'
    MAX_CONTENT_LENGTH = 16 * 1024 * 1024
    ALLOWED_AUDIO_EXTENSIONS = {'webm', 'mp3', 'wav', 'ogg', 'm4a'}
    
    # Processing settings
    DEFAULT_SOURCE_LANGUAGE = 'mr'
    DEFAULT_TARGET_LANGUAGE = 'en'
    
    # Marathi stop words
    MARATHI_STOP_WORDS = [
        'आणि', 'एक', 'हे', 'त्या', 'ते', 'या', 'की', 'आहे', 'होते',
        'असे', 'तो', 'ती', 'त्याचे', 'त्यांचे', 'मी', 'तू', 'आपण',
        'त्याच्या', 'म्हणून', 'पण', 'काय', 'कसे', 'कोण', 'कुठे'
    ]
    
    # English stop words
    ENGLISH_STOP_WORDS = [
        'is', 'are', 'was', 'were', 'the', 'a', 'an', 'to', 'of',
        'in', 'on', 'at', 'for', 'with', 'this', 'that', 'these',
        'those', 'am', 'be', 'been', 'being', 'have', 'has', 'had',
        'do', 'does', 'did', 'will', 'would', 'should', 'could',
        'may', 'might', 'must', 'can', 'it', 'its', 'from', 'by',
        'and', 'or', 'but'
    ]