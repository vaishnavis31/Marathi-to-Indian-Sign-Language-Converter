import requests
import logging
import re
from config import Config

logger = logging.getLogger(__name__)

class TranslationService:
    """Service for translating text using Google Cloud Translation API"""
    
    def __init__(self):
        """Initialize the Google Translate service"""
        self.api_key = Config.GOOGLE_TRANSLATE_API_KEY
        self.base_url = "https://translation.googleapis.com/language/translate/v2"
        self.fallback_dictionary = {
            'नमस्कार': 'hello',
            'हॅलो': 'hello',
            'मी': 'i me',
            'माझे': 'name',
            'माझं': 'name',
            'नाव': 'name',
            'तू': 'you',
            'तुम्ही': 'you',
            'तुमचे': 'your',
            'तुमचं': 'your',
            'धन्यवाद': 'thank you',
            'कृपया': 'please',
            'शिक्षक': 'teacher',
            'शिक्षिका': 'teacher',
            'विद्यार्थी': 'student',
            'मित्र': 'friend',
            'वर्ग': 'class',
            'पुस्तक': 'book',
            'फळा': 'board',
            'बोर्ड': 'board',
            'पिशवी': 'bag',
            'पेन': 'pen',
            'पेन्सिल': 'pencil',
            'वही': 'notebook',
            'अभ्यास': 'study',
            'गृहपाठ': 'homework',
            'परीक्षा': 'exam',
            'प्रश्न': 'question',
            'उत्तर': 'answer',
            'शंका': 'doubt',
            'उदाहरण': 'example',
            'मदत': 'help',
            'समजावून': 'explain',
            'समजवा': 'explain',
            'समजले': 'i understand',
            'समजलं': 'i understand',
            'माहित': 'know',
            'माहीत': 'know',
            'चूक': 'mistake',
            'बरोबर': 'correct',
            'पूर्ण': 'finish',
            'उघडा': 'open',
            'वाचा': 'read',
            'लिहा': 'write',
            'बस': 'sit',
            'बसा': 'sit',
            'या': 'go',
            'जा': 'go',
            'परत': 'Come_Back_Return',
            'आज': 'today',
            'तारीख': 'date',
            'पाणी': 'water',
            'चांगले': 'good',
            'चांगलं': 'good',
            'महत्वाचे': 'important',
            'महत्त्वाचे': 'important',
            'हळू': 'slow',
            'का': 'why',
            'काय': 'what',
            'कोण': 'who',
            'कुठे': 'where',
            'कधी': 'when',
            'कसे': 'how',
            'कोणते': 'which',
            'एक': '1',
            'दोन': '2',
            'तीन': '3',
            'चार': '4',
            'पाच': '5',
            'सहा': '6',
            'सात': '7',
            'आठ': '8',
            'नऊ': '9',
            'दहा': '10',
        }
        
        if not self.api_key:
            logger.warning("Google Translate API key not found in environment variables")
        else:
            logger.info("Google Translate API configured successfully")
    
    def translate_text(self, text, src_lang='mr', dest_lang='en'):
        """
        Translate text using free Google Cloud Translation API (gtx)
        """
        try:
            if not text or not text.strip():
                raise ValueError("Text cannot be empty")
            
            # Prepare API request for free unauthenticated endpoint
            url = "https://translate.googleapis.com/translate_a/single"
            params = {
                'client': 'gtx',
                'sl': src_lang,
                'tl': dest_lang,
                'dt': 't',
                'q': text
            }
            
            # Make API request
            response = requests.get(url, params=params)
            response.raise_for_status()
            
            # Parse response
            # Format: [[["translated_text","original_text",None,None,1]],None,"mr",...]
            result = response.json()
            
            if result and len(result) > 0 and len(result[0]) > 0:
                translated_text = "".join([segment[0] for segment in result[0]])
                detected_source = result[2] if len(result) > 2 and result[2] else src_lang
                
                logger.info(f"Translated: '{text[:50]}...' -> '{translated_text[:50]}...'")
                
                return {
                    'original_text': text,
                    'translated_text': translated_text,
                    'src_language': detected_source,
                    'dest_language': dest_lang,
                    'success': True
                }
            else:
                raise ValueError("Unexpected API response format")
        
        except requests.exceptions.RequestException as e:
            logger.error(f"API request error: {str(e)}")
            fallback_text = self.fallback_translate_text(text, src_lang, dest_lang)

            if fallback_text != text or re.fullmatch(r'[\w\s]+', text or '', flags=re.ASCII):
                logger.info("Using local fallback translation")
                return {
                    'original_text': text,
                    'translated_text': fallback_text,
                    'src_language': src_lang,
                    'dest_language': dest_lang,
                    'success': True,
                    'fallback': True
                }

            return {
                'original_text': text,
                'translated_text': None,
                'error': f'API request failed: {str(e)}',
                'success': False
            }
        
        except Exception as e:
            logger.error(f"Translation error: {str(e)}")
            fallback_text = self.fallback_translate_text(text, src_lang, dest_lang)

            if fallback_text != text or re.fullmatch(r'[\w\s]+', text or '', flags=re.ASCII):
                logger.info("Using local fallback translation")
                return {
                    'original_text': text,
                    'translated_text': fallback_text,
                    'src_language': src_lang,
                    'dest_language': dest_lang,
                    'success': True,
                    'fallback': True
                }

            return {
                'original_text': text,
                'translated_text': None,
                'error': str(e),
                'success': False
            }

    def fallback_translate_text(self, text, src_lang='mr', dest_lang='en'):
        """Translate a small classroom vocabulary locally when the network API is unavailable."""
        if dest_lang != 'en':
            return text

        if re.fullmatch(r'[\w\s]+', text or '', flags=re.ASCII):
            return text

        words = re.findall(r'[\w\u0900-\u097F]+', text)
        translated = []
        for word in words:
            normalized = word.strip()
            translated_word = self.fallback_dictionary.get(normalized)
            if translated_word:
                translated.append(translated_word)

        return " ".join(translated) if translated else text
