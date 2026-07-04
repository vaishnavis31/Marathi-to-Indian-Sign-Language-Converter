import re

# Dictionary mapping English words/phrases to video file base names
VIDEO_MAPPING = {
    # Phrases
    "i dont know": "i dont know",
    "do not know": "i dont know",
    "i dont understand": "i dont understand",
    "do not understand": "i dont understand",
    "i understand": "i understad", # Match the file typo
    "i know": "i know",
    "good morning": "good morning",
    "thank you": "thank you",
    "thanks": "thank you",
    "come back": "Come_Back_Return",
    "return": "Come_Back_Return",
    "complete": "complete finish",
    "finish": "complete finish",
    "done": "complete finish",
    "understand": "Understand comprehend grasp",
    "comprehend": "Understand comprehend grasp",
    "grasp": "Understand comprehend grasp",
    
    # Words
    "answer": "answer",
    "board": "board",
    "book": "book",
    "correct": "correct",
    "right": "correct",
    "date": "date",
    "doubt": "doubt",
    "exam": "exam",
    "examination": "exam",
    "test": "exam",
    "homework": "homework",
    "i": "i me",
    "me": "i me",
    "myself": "i me",
    "important": "important",
    "join": "join",
    "know": "know",
    "knowledge": "knowledge",
    "mistake": "mistake",
    "error": "mistake",
    "name": "name",
    "notebook": "notebook",
    "obey": "obey",
    "open": "open",
    "pen": "pen",
    "pencil": "pencil",
    "please": "please",
    "practice": "practice",
    "question": "question",
    "quiet": "quite",
    "quite": "quite",
    "read": "read",
    "sit": "sit",
    "slow": "slow",
    "student": "student",
    "study": "study",
    "teacher": "teacher",
    "today": "today",
    "very": "very",
    "water": "water",
    "write": "write",
    "wrong": "wrong",
    "you": "you",
    "your": "your",
}

def tokenize_to_videos(text):
    text = text.lower()
    text = re.sub(r'[^\w\s]', '', text)
    
    # Sort phrases by word count (descending) so we match multi-word phrases first
    phrases = sorted(VIDEO_MAPPING.keys(), key=lambda x: len(x.split()), reverse=True)
    
    tokens = []
    
    # Greedily finding phrases
    # A simple approach: split text into words, then consume words if they match a phrase
    words = text.split()
    i = 0
    while i < len(words):
        matched = False
        for phrase in phrases:
            phrase_words = phrase.split()
            phrase_len = len(phrase_words)
            
            # Check if phrase_words match words starting at i
            if i + phrase_len <= len(words):
                if words[i:i+phrase_len] == phrase_words:
                    tokens.append(VIDEO_MAPPING[phrase])
                    i += phrase_len
                    matched = True
                    break
        
        if not matched:
            i += 1 # skip word if no match
            
    return tokens

print(tokenize_to_videos("good morning i have a question about the homework"))
print(tokenize_to_videos("I don't understand the board"))
