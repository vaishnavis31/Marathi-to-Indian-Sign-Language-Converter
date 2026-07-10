from flask import Flask, request, jsonify
from flask_cors import CORS
from dotenv import load_dotenv
import os
import logging
from pathlib import Path

# Load environment variables
load_dotenv(Path(__file__).resolve().parent.parent / '.env')

from config import Config
from services import TranslationService, SpeechService, TokenizationService
from utils import allowed_file, save_uploaded_file, cleanup_file

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

# Initialize Flask app
app = Flask(__name__)
app.config.from_object(Config)

# Enable CORS
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Initialize services
translation_service = TranslationService()
speech_service = SpeechService()
tokenization_service = TokenizationService()

@app.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'message': 'Marathi Translation API is running'
    }), 200
@app.route("/")
def home():
    return {
        "message": "Marathi to Indian Sign Language Converter API",
        "status": "running"
    }
@app.route('/api/translate', methods=['POST'])
def translate():
    """Translate text endpoint"""
    try:
        data = request.get_json()
        
        if not data or 'text' not in data:
            return jsonify({
                'error': 'Text is required',
                'success': False
            }), 400
        
        text = data['text']
        src_lang = data.get('src_language', Config.DEFAULT_SOURCE_LANGUAGE)
        dest_lang = data.get('dest_language', Config.DEFAULT_TARGET_LANGUAGE)
        
        # Translate text
        translation_result = translation_service.translate_text(text, src_lang, dest_lang)
        
        if not translation_result['success']:
            return jsonify(translation_result), 400
        
        # Tokenize translated text
        tokenization_result = tokenization_service.process_text(
            translation_result['translated_text'],
            language=dest_lang,
            remove_stop_words=True
        )
        
        # Combine results
        response = {
            'originalText': translation_result['original_text'],
            'translatedText': translation_result['translated_text'],
            'tokens': tokenization_result['filtered_tokens'],
            'allTokens': tokenization_result['all_tokens'],
            'tokenCount': tokenization_result['filtered_count'],
            'allTokenCount': tokenization_result['token_count'],
            'success': True
        }
        
        return jsonify(response), 200
    
    except Exception as e:
        logger.error(f"Translation endpoint error: {str(e)}")
        return jsonify({
            'error': str(e),
            'success': False
        }), 500

@app.route('/api/speech-to-text', methods=['POST'])
def speech_to_text():
    """Convert speech to text endpoint"""
    filepath = None
    
    try:
        if 'audio' not in request.files:
            return jsonify({
                'error': 'No audio file provided',
                'success': False
            }), 400
        
        audio_file = request.files['audio']
        language = request.form.get('language', 'mr-IN')
        
        # Save uploaded file
        filepath = save_uploaded_file(audio_file)
        
        # Recognize speech
        recognition_result = speech_service.recognize_speech(filepath, language)
        
        if not recognition_result['success']:
            return jsonify(recognition_result), 400
        
        # Translate if Marathi
        if language.startswith('mr') and recognition_result['text']:
            translation_result = translation_service.translate_text(
                recognition_result['text'],
                src_lang='mr',
                dest_lang='en'
            )
            
            # Tokenize
            tokenization_result = tokenization_service.process_text(
                translation_result['translated_text'],
                language='en',
                remove_stop_words=True
            )
            
            response = {
                'originalText': recognition_result['text'],
                'translatedText': translation_result['translated_text'],
                'tokens': tokenization_result['filtered_tokens'],
                'allTokens': tokenization_result['all_tokens'],
                'tokenCount': tokenization_result['filtered_count'],
                'allTokenCount': tokenization_result['token_count'],
                'success': True
            }
            
            return jsonify(response), 200
        
        return jsonify(recognition_result), 200
    
    except Exception as e:
        logger.error(f"Speech-to-text endpoint error: {str(e)}")
        return jsonify({
            'error': str(e),
            'success': False
        }), 500
    
    finally:
        if filepath:
            cleanup_file(filepath)

@app.route('/api/tokenize', methods=['POST'])
def tokenize():
    """Tokenize text endpoint"""
    try:
        data = request.get_json()
        
        if not data or 'text' not in data:
            return jsonify({
                'error': 'Text is required',
                'success': False
            }), 400
        
        text = data['text']
        language = data.get('language', 'mr')
        remove_stop_words = data.get('remove_stop_words', True)
        
        # Process text
        result = tokenization_service.process_text(text, language, remove_stop_words)
        
        return jsonify(result), 200
    
    except Exception as e:
        logger.error(f"Tokenization endpoint error: {str(e)}")
        return jsonify({
            'error': str(e),
            'success': False
        }), 500

@app.errorhandler(404)
def not_found(error):
    """Handle 404 errors"""
    return jsonify({
        'error': 'Endpoint not found',
        'success': False
    }), 404

@app.errorhandler(500)
def internal_error(error):
    """Handle 500 errors"""
    logger.error(f"Internal server error: {str(error)}")
    return jsonify({
        'error': 'Internal server error',
        'success': False
    }), 500

if __name__ == '__main__':
    # Create uploads folder if it doesn't exist
    if not os.path.exists(Config.UPLOAD_FOLDER):
        os.makedirs(Config.UPLOAD_FOLDER)
    
    # Run the app
    logger.info("Starting Marathi Translation API...")
    app.run(
        debug=Config.DEBUG,
        host='0.0.0.0',
        port=5001
    )
