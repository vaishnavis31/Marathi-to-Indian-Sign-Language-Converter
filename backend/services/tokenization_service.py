import nltk
from nltk.tokenize import word_tokenize
import re
import logging
from config import Config

logger = logging.getLogger(__name__)

class TokenizationService:
    """Service for tokenizing and processing text"""
    
    def __init__(self):
        try:
            nltk.data.find('tokenizers/punkt')
        except LookupError:
            nltk.download('punkt')
            
        # Define multi-word phrases that should be treated as single tokens
        self.multi_word_phrases = [
            ["thank", "you"],
            ["good", "morning"],
            ["good", "afternoon"],
            ["good", "evening"],
            ["good", "night"],
            ["i", "dont", "know"],
            ["i", "dont", "understand"],
            ["i", "know"],
            ["i", "understand"],
            ["ask", "question"]
        ]
        
    def merge_phrases(self, tokens):
        """Merge specific sequences of tokens into a single phrase token."""
        i = 0
        merged = []
        # Sort phrases by length descending to match longest first
        sorted_phrases = sorted(self.multi_word_phrases, key=len, reverse=True)
        
        while i < len(tokens):
            matched = False
            for phrase in sorted_phrases:
                length = len(phrase)
                if i + length <= len(tokens):
                    window = [t.lower() for t in tokens[i:i+length]]
                    if window == phrase:
                        # Join with space to keep the phrase intact as a single string
                        merged.append(" ".join(tokens[i:i+length]))
                        i += length
                        matched = True
                        break
            if not matched:
                merged.append(tokens[i])
                i += 1
        return merged
    
    def tokenize_text(self, text):
        """Tokenize text into words"""
        try:
            # Remove punctuation and special characters
            text = re.sub(r'[^\w\s]', '', text)
            
            # Tokenize
            tokens = word_tokenize(text)
            
            # Merge multi-word phrases into single tokens
            tokens = self.merge_phrases(tokens)
            
            return tokens
        
        except Exception as e:
            logger.error(f"Tokenization error: {str(e)}")
            return []
    
    def remove_stop_words(self, tokens, language='mr'):
        """Remove stop words from tokens"""
        try:
            if language == 'mr':
                stop_words = set(Config.MARATHI_STOP_WORDS)
            else:
                stop_words = set(Config.ENGLISH_STOP_WORDS)
            
            filtered_tokens = [token for token in tokens if token.lower() not in stop_words]
            
            return filtered_tokens
        
        except Exception as e:
            logger.error(f"Stop words removal error: {str(e)}")
            return tokens
    
    def process_text(self, text, language='mr', remove_stop_words=True):
        """
        Process text: tokenize and optionally remove stop words
        
        Args:
            text (str): Text to process
            language (str): Language code
            remove_stop_words (bool): Whether to remove stop words
        
        Returns:
            dict: Processing result with tokens
        """
        try:
            # Tokenize
            all_tokens = self.tokenize_text(text)
            
            # Remove stop words if requested
            if remove_stop_words:
                filtered_tokens = self.remove_stop_words(all_tokens, language)
            else:
                filtered_tokens = all_tokens
            
            return {
                'original_text': text,
                'all_tokens': all_tokens,
                'filtered_tokens': filtered_tokens,
                'token_count': len(all_tokens),
                'filtered_count': len(filtered_tokens),
                'success': True
            }
        
        except Exception as e:
            logger.error(f"Text processing error: {str(e)}")
            return {
                'original_text': text,
                'all_tokens': [],
                'filtered_tokens': [],
                'error': str(e),
                'success': False
            }