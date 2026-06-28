# Fake News Detection Project - Detailed Documentation

Ee document lo mana project yela pani chestundo, preprocessing techniques yevi vadutunnamo clear ga explain chestunnanu. Anni English script lone untayi kani language matram Telugu + English (Tinglish).

---

## 1. Preprocessing Techniques (Data ni ela ready chestunnam?)

Mana logic lo `TextPreprocessor` class vadi raw data ni clean chestunnam. Indulo main steps ivi:

1.  **Lowercasing (Abcd -> abcd)**:
    - Prati word ni lowercase (small letters) loki convert chestunnam. Deeni valla "Apple" and "apple" okate ani model ardam chesukuntundi.
2.  **Removing URLs**:
    - News lo unde link-lu (http, https, www) prediction ki paniki ravu, anduke vatini tecchestunnam.
3.  **Special Characters & Digits Removal**:
    - Punctuation marks (. , ! ?) mariyu numbers (0-9) ni remove chestunnam. Mana model ki kevalam words matrame important.
4.  **Whitespace Removal**:
    - Extra spaces unte vatini kooda clean chestunnam.
5.  **Tokenization**:
    - Total sentence ni individual words (tokens) ga vidagoodutunnam.
6.  **Stopwords Removal**:
    - English lo common ga unde "the", "is", "and" lanti words ni remove chestunnam. Ivi news fake ah real ah ani cheppadaniki help avvavu.
7.  **Stemming**:
    - `PorterStemmer` vadi words ni vati root form ki testunnam. Example: "running", "runs", "ran" anni "run" ga convert avtayi.

---

## 2. Project Workflow (Project flow motham yela untundi?)

Ee project backend, frontend mariyu ML models tho kalisi pani chestundi:

1.  **Input (User Entry)**:
    - User frontend (Vite + React) screen meeda news text ni enter chesi "Predict" button nokkutadu.
2.  **API Call (Frontend to Backend)**:
    - Frontend nundi oka request (HTTP POST) Java Backend (Spring Boot) ki veltundi.
3.  **Backend Processing**:
    - `PredictionController` aa request ni receive chesukuntundi.
    - `MLService` use chesi ML model (Flask/Python service) ki text ni pamputundi.
4.  **ML Model Prediction**:
    - ML side lo mundu cheppina **Preprocessing** steps jarigaka, logic (Random Forest leda LSTM) news ni check chestundi.
    - Adhi "FAKE" ah leda "REAL" ah ani calculate chesi output istundi.
5.  **Fallback Logic (Incase ML Server down unte)**:
    - Oka vela ML service pani cheyakunte, backend lo unde `rule-based analysis` (ante keywords check chese logic) vadi prediction istundi.
6.  **Storing History**:
    - Prati prediction database (H2/Database) lo save avtundi, tarvata history lo chusukovachhu.
7.  **Final Result**:
    - Accuracy scores mariyu result screen meeda user ki kanipistundi.

---

Ivi mana project lo main techniques mariyu workflow. Meeku inka emaina doubts unte adagandi!
