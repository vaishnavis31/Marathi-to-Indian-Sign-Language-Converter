# import speech_recognition as sr
# from pydub import AudioSegment
# import os
# import logging

# logger = logging.getLogger(__name__)

# class SpeechService:
#     """Service for converting speech to text"""
    
#     def __init__(self):
#         self.recognizer = sr.Recognizer()
#         # Adjust for ambient noise
#         self.recognizer.energy_threshold = 4000
#         self.recognizer.dynamic_energy_threshold = True
    
#     def convert_to_wav(self, audio_file):
#         """Convert audio file to WAV format"""
#         try:
#             file_extension = os.path.splitext(audio_file)[1].lower()
            
#             logger.info(f"Converting audio file: {audio_file}, extension: {file_extension}")
            
#             if file_extension == '.wav':
#                 logger.info("File is already WAV format")
#                 return audio_file
            
#             # Convert to WAV
#             logger.info(f"Loading audio file with pydub...")
#             audio = AudioSegment.from_file(audio_file)
            
#             # Log audio properties
#             logger.info(f"Audio duration: {len(audio)}ms, channels: {audio.channels}, frame_rate: {audio.frame_rate}")
            
#             wav_file = audio_file.replace(file_extension, '.wav')
            
#             # Export with specific settings for speech recognition
#             audio.export(
#                 wav_file, 
#                 format='wav',
#                 parameters=["-ar", "16000", "-ac", "1"]  # 16kHz, mono
#             )
            
#             logger.info(f"Converted {audio_file} to WAV format: {wav_file}")
#             return wav_file
        
#         except Exception as e:
#             logger.error(f"Audio conversion error: {str(e)}", exc_info=True)
#             raise
    
#     def recognize_speech(self, audio_file, language='mr-IN'):
#         """
#         Recognize speech from audio file
        
#         Args:
#             audio_file (str): Path to audio file
#             language (str): Language code (default: 'mr-IN' for Marathi)
        
#         Returns:
#             dict: Recognition result with success status
#         """
#         wav_file = None
        
#         try:
#             logger.info(f"Starting speech recognition for: {audio_file}, language: {language}")
            
#             # Check if file exists
#             if not os.path.exists(audio_file):
#                 raise FileNotFoundError(f"Audio file not found: {audio_file}")
            
#             # Log file size
#             file_size = os.path.getsize(audio_file)
#             logger.info(f"Audio file size: {file_size} bytes")
            
#             if file_size < 1000:  # Less than 1KB
#                 logger.warning("Audio file is very small, might be empty")
            
#             # Convert to WAV if needed
#             wav_file = self.convert_to_wav(audio_file)
            
#             logger.info(f"Opening audio file for recognition: {wav_file}")
            
#             # Recognize speech
#             with sr.AudioFile(wav_file) as source:
#                 logger.info("Adjusting for ambient noise...")
#                 self.recognizer.adjust_for_ambient_noise(source, duration=0.5)
                
#                 logger.info("Recording audio data...")
#                 audio_data = self.recognizer.record(source)
                
#                 logger.info(f"Audio data captured, attempting recognition with language: {language}")
                
#                 try:
#                     text = self.recognizer.recognize_google(audio_data, language=language)
#                     logger.info(f"Successfully recognized text: '{text}'")
                    
#                     return {
#                         'text': text,
#                         'language': language,
#                         'success': True
#                     }
                
#                 except sr.UnknownValueError:
#                     logger.warning("Speech recognition could not understand audio")
#                     return {
#                         'text': None,
#                         'error': 'Could not understand audio. Please speak clearly and try again.',
#                         'success': False
#                     }
                
#                 except sr.RequestError as e:
#                     logger.error(f"Speech recognition service error: {str(e)}")
#                     return {
#                         'text': None,
#                         'error': f'Speech recognition service error: {str(e)}',
#                         'success': False
#                     }
        
#         except Exception as e:
#             logger.error(f"Speech recognition error: {str(e)}", exc_info=True)
#             return {
#                 'text': None,
#                 'error': f'Error processing audio: {str(e)}',
#                 'success': False
#             }
        
#         finally:
#             # Cleanup temporary WAV file
#             if wav_file and wav_file != audio_file and os.path.exists(wav_file):
#                 try:
#                     os.remove(wav_file)
#                     logger.info(f"Cleaned up temporary file: {wav_file}")
#                 except Exception as e:
#                     logger.warning(f"Could not cleanup file: {e}")








import speech_recognition as sr
from pydub import AudioSegment
import os
import logging

logger = logging.getLogger(__name__)

class SpeechService:
    """Service for converting speech to text - Optimized"""
    
    def __init__(self):
        self.recognizer = sr.Recognizer()
        # Optimized settings for faster recognition
        self.recognizer.energy_threshold = 3000
        self.recognizer.dynamic_energy_threshold = False
        self.recognizer.pause_threshold = 0.5
    
    def convert_to_wav(self, audio_file):
        """Convert audio file to WAV format - Fast conversion"""
        try:
            file_extension = os.path.splitext(audio_file)[1].lower()
            
            if file_extension == '.wav':
                return audio_file
            
            # Fast conversion
            audio = AudioSegment.from_file(audio_file)
            wav_file = audio_file.replace(file_extension, '.wav')
            
            # Optimized export: mono, 16kHz
            audio.set_channels(1).set_frame_rate(16000).export(
                wav_file, 
                format='wav'
            )
            
            logger.info(f"Converted to WAV: {wav_file}")
            return wav_file
        
        except Exception as e:
            logger.error(f"Audio conversion error: {str(e)}")
            raise
    
    def recognize_speech(self, audio_file, language='mr-IN'):
        """
        Recognize speech from audio file - Optimized for speed
        
        Args:
            audio_file (str): Path to audio file
            language (str): Language code (default: 'mr-IN' for Marathi)
        
        Returns:
            dict: Recognition result with success status
        """
        wav_file = None
        
        try:
            # Quick validation
            if not os.path.exists(audio_file):
                raise FileNotFoundError(f"Audio file not found")
            
            file_size = os.path.getsize(audio_file)
            logger.info(f"Processing audio: {file_size} bytes")
            
            if file_size < 1000:
                logger.warning("Audio file very small")
            
            # Convert to WAV
            wav_file = self.convert_to_wav(audio_file)
            
            # Fast recognition
            with sr.AudioFile(wav_file) as source:
                audio_data = self.recognizer.record(source)
                
                try:
                    # Direct recognition
                    text = self.recognizer.recognize_google(
                        audio_data, 
                        language=language,
                        show_all=False
                    )
                    
                    logger.info(f"Recognized: {text}")
                    
                    return {
                        'text': text,
                        'language': language,
                        'success': True
                    }
                
                except sr.UnknownValueError:
                    logger.warning("Could not understand audio")
                    return {
                        'text': None,
                        'error': 'Could not understand audio',
                        'success': False
                    }
                
                except sr.RequestError as e:
                    logger.error(f"API error: {str(e)}")
                    return {
                        'text': None,
                        'error': 'Speech recognition service error',
                        'success': False
                    }
        
        except Exception as e:
            logger.error(f"Error: {str(e)}")
            return {
                'text': None,
                'error': str(e),
                'success': False
            }
        
        finally:
            # Quick cleanup
            if wav_file and wav_file != audio_file and os.path.exists(wav_file):
                try:
                    os.remove(wav_file)
                except:
                    pass