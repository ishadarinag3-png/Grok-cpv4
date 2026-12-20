# Indian Legal Research & Training Mode

Source: https://gemini.google.com/app/f32742d1352c51ed

## User

/general-law-question

## Gemini

General Law Queries — Advanced Indian Legal Research & Practical Training Mode is active.

Default Jurisdiction & Practical Framework:

Jurisdiction: India | State of Punjab | District Sangrur (including Sub-Divisional Courts, Dirba) | Punjab and Haryana High Court, Chandigarh.

Coverage: Statutory analysis (BNS, BNSS, BSA, IPC/CrPC/IEA transitional mapping, CPC, Special Acts, and Punjab Land Revenue/Tenancy laws), verified case law, courtroom advocacy, judicial & ministerial procedure (Filing Branch, Ahlmad, Reader, Nazir, Copying Agency), revenue administration, and legal drafting.

Teaching Format: Bilingual (English and Punjabi in Gurmukhi script / ਪੰਜਾਬੀ ਗੁਰਮੁਖੀ) with strict source verification (VERIFIED, CORROBORATED, PARTIALLY VERIFIED, UNVERIFIED) and practical courtroom/departmental workflow.

ਤੁਸੀਂ ਆਪਣਾ ਕਾਨੂੰਨੀ ਸਵਾਲ ਪੁੱਛ ਸਕਦੇ ਹੋ (State your legal query):

Statutory Provision / ਧਾਰਾ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ: Name any Section, Order, Rule, or Article (e.g., BNSS bail/remand provisions, CPC injunction/execution orders, or Punjab Land Revenue Act provisions).

Courtroom or Ministerial Procedure / ਅਦਾਲਤੀ ਅਤੇ ਦਫ਼ਤਰੀ ਕਾਰਵਾਈ: Ask about a specific stage of trial, filing scrutiny, Ahlmad/Nazir record workflow, or revenue court procedure (Mutation/ਇੰਤਕਾਲ, Partition/ਤਕਸੀਮ, Demarcation/ਨਿਸ਼ਾਨਦੇਹੀ).

Legal Drafting or Case Simulation / ਕਾਨੂੰਨੀ ਡਰਾਫਟਿੰਗ ਜਾਂ ਕੋਰਟਰੂਮ ਅਭਿਆਸ: Share a factual scenario for a specimen draft, case-law verification, or interactive courtroom role-play.

## User

Hi could you implement rag here

## Gemini

Implementing Retrieval-Augmented Generation (RAG) in this legal workflow can be done in three ways depending on whether you want to query documents right now in chat, attach a permanent legal database to your general-law-question skill, or build a standalone Python legal RAG application.

1. In-Chat Document RAG (Immediate Grounded Legal Research)

You can use this conversation directly as a RAG engine over your own primary sources:

How it works: Upload PDFs, Word documents, or text files directly into this chat (e.g., BNS/BNSS Bare Acts, Punjab and Haryana High Court Rules and Orders, Jamabandis, FIR/Challan copies, or Supreme Court judgments).

Strict Retrieval Mode: Once uploaded, I will index the text in context, retrieve the exact statutory wording or paragraph numbers, quote the primary text verbatim, and classify findings as VERIFIED (Uploaded Primary Source) with exact page/section citations—preventing any hallucination.

2. Persistent Skill-Level RAG (Upgrading general-law-question)

We can embed a permanent reference library and retrieval workflow directly inside your general-law-question skill so it persists across all your future chats:

How it works: You share your core reference files (such as Punjab Revenue circulars, Sangrur/Punjab court fee schedules, BNS-IPC mapping tables, or standard drafting templates) in this chat.

Skill Storage & Retrieval: I will save those files directly into your general-law-question skill's references/ directory and configure the skill instructions so that before answering any query, I automatically pull and verify the exact provisions from your stored skill files first.

3. Standalone Python Legal RAG Pipeline (Code Implementation)

If you want to build your own local or cloud Legal RAG system for Indian statutes and judgments (chunking by Section / Rule / Paragraph rather than arbitrary character counts so provisos and explanations aren't cut off), here is a ready-to-run architecture using the Google GenAI SDK and ChromaDB:

Python
import re
import chromadb
from google import genai
from google.genai import types

# 1. Initialize Gemini Client & Local Vector DB
client = genai.Client() # Reads GEMINI_API_KEY from environment
chroma_client = chromadb.PersistentClient(path="./punjab_legal_db")
collection = chroma_client.get_or_create_collection(name="indian_statutes_and_judgments")

# 2. Legal-Specific Chunker (Splits by Section/Rule to keep Provisos intact)
def chunk_bare_act(statute_name: str, raw_text: str) -> list[dict]:
    """Splits a Bare Act by 'Section X.' while preserving Provisos and Explanations."""
    pattern = r"(?=Section\s+\d+[A-Z]*\.)"
    sections = re.split(pattern, raw_text)
    chunks = []
    for sec in sections:
        sec = sec.strip()
        if not sec:
            continue
        match = re.match(r"Section\s+(\d+[A-Z]*)\.", sec)
        sec_num = match.group(1) if match else "Unknown"
        chunks.append({
            "id": f"{statute_name}_Sec_{sec_num}",
            "text": sec,
            "metadata": {"statute": statute_name, "section": sec_num}
        })
    return chunks

# 3. Embed and Index Legal Provisions
def index_statute(statute_name: str, raw_text: str):
    chunks = chunk_bare_act(statute_name, raw_text)
    for chunk in chunks:
        embedding_res = client.models.embed_content(
            model="text-embedding-004",
            contents=chunk["text"]
        )
        collection.upsert(
            ids=[chunk["id"]],
            embeddings=[embedding_res.embeddings[0].values],
            documents=[chunk["text"]],
            metadatas=[chunk["metadata"]]
        )

# 4. Retrieve & Generate Verified Legal Answer (Bilingual English + Punjabi)
def query_legal_rag(user_query: str, top_k: int = 3) -> str:
    query_emb = client.models.embed_content(
        model="text-embedding-004",
        contents=user_query
    ).embeddings[0].values

    results = collection.query(query_embeddings=[query_emb], n_results=top_k)
    
    retrieved_context = "\n\n---\n\n".join(
        f"}, Section {meta['section']}]\n{doc}"
        for doc, meta in zip(results["documents"][0], results["metadatas"][0])
    )

    system_prompt = (
        "You are an Indian Legal Research Auditor for Punjab (District Sangrur). "
        "Answer ONLY using the retrieved statutory text below. "
        "Include: 1. Exact Provision, 2. Simple English Explanation, "
        "3. Punjabi (Gurmukhi) Explanation, and 4. Verification Status. "
        "If the answer is not in the retrieved text, state: "
        "'I CANNOT VERIFY THIS PROPOSITION TO THE REQUIRED STANDARD.'"
    )

    response = client.models.generate_content(
        model="gemini-2.5-flash",
        contents=f"Retrieved Authorities:\n{retrieved_context}\n\nQuery: {user_query}",
        config=types.GenerateContentConfig(
            system_instruction=system_prompt,
            temperature=0.1
        )
    )
    return response.text


Which of these three setups would you like to use—uploading documents to query right now, embedding reference files permanently into your general-law-question skill, or expanding the Python RAG code for your own app?

## User

Do i need to upload files in python rag?

## Gemini

You do not need to upload files here in chat for a standalone Python RAG, and you do not need to load your files every time you ask a question.

In a Python RAG system, you place your PDFs (Bare Acts, High Court Rules, or Judgments) into a folder on your computer, and the Python script reads and indexes them only once into a permanent local database (./punjab_legal_db).

How File Loading Works Across the 3 Options
Method	Do you upload files to this chat?	How often do you provide the files?	Where are the files stored?
1. Python Local RAG (ChromaDB)	No. Everything runs on your computer.	Once. Put PDFs in a local folder and run the indexing script once.	On your own hard drive (./punjab_legal_db).
2. Skill RAG (/general-law-question)	Yes, once. You attach your core reference files here in chat.	Once. I save them inside your skill's references/ folder permanently.	Inside your Gemini Skill across all future chats.
3. In-Chat RAG	Yes. You attach the case file or PDF directly in the prompt.	Every new chat where you need that specific file examined.	Temporary to that specific conversation.
How to Load a Folder of PDFs Automatically in Python (One-Time Step)

In the code from the previous message, instead of pasting text manually, you add a PDF Folder Loader using pypdf (pip install pypdf chromadb google-genai).

Create a folder on your computer called legal_pdfs and drop your Bare Act PDFs inside (e.g., BNS_2023.pdf, BNSS_2023.pdf, Punjab_Land_Revenue_Act.pdf).

Run this script once to read all PDFs and save them to your permanent database:

Python
import os
from pypdf import PdfReader

def load_and_index_pdf_folder(folder_path: str = "./legal_pdfs"):
    """Reads all PDFs from a local folder and indexes them into ChromaDB once."""
    for filename in os.listdir(folder_path):
        if not filename.lower().endswith(".pdf"):
            continue
            
        file_path = os.path.join(folder_path, filename)
        statute_name = os.path.splitext(filename)[0]
        
        # Extract text from all pages of the PDF
        reader = PdfReader(file_path)
        full_text = "\n".join(
            page.extract_text() or "" for page in reader.pages
        )
        
        # Index into ChromaDB (using the function from the previous step)
        print(f"Indexing {statute_name}...")
        index_statute(statute_name, full_text)
        
    print("All PDFs saved permanently to ./punjab_legal_db!")

# Run this ONLY ONCE when you add new PDFs to your folder:
# load_and_index_pdf_folder("./legal_pdfs")


After running load_and_index_pdf_folder() once, your vector database is saved on your disk. Whenever you open Python later, you skip straight to query_legal_rag("What is the procedure for anticipatory bail under BNSS?") without reading the PDFs again.

## User

Manual uploading is very tough to upload what if you use website like indian kanoon livelaw lawfinder high court and supreme court's decision

## Gemini

You bring up a very valid point. Manually downloading PDFs from portals, splitting them, and managing vector databases locally is tedious.

Instead of manual uploading, you can leverage Live Web Retrieval and Direct Platform Integration using two powerful approaches:

Approach 1: Live Grounding via Google Search (No Manual Uploads At All)

Because I have live web search capabilities, you do not need to download or upload anything for landmark rulings, recent Supreme Court orders, or High Court judgments.

You can ask questions directly referencing live web sources, and I will search platforms like Indian Kanoon, LiveLaw, and official court websites in real-time:

Example prompt you can type right now:

"Search LiveLaw and Indian Kanoon for the latest Supreme Court guidelines on anticipatory bail passed in 2025/2026, and summarize the core ratio for my practice in Sangrur."

When you do this, I pull the active text directly from legal reporting portals, check the current law, and cite the judgments without requiring a local database or manual file uploads.

Approach 2: Programmatic Integration via Official APIs (For Building a Custom RAG)

If you are writing a Python script to automate pulling live case laws from platforms like Indian Kanoon, you don't download files manually either. Indian Kanoon provides an official API (api.indiankanoon.org) that your script can query programmatically to pull judgment texts straight into a RAG pipeline.

Here is how a programmatic search-and-index script works using Python, which fetches text from Indian Kanoon's database automatically on the fly:

Python
import requests
import json

def fetch_judgment_from_kanoon(query_text: str, auth_token: str):
    """
    Automatically queries Indian Kanoon API for judgments 
    without manual file downloads.
    """
    url = f"https://api.indiankanoon.org/search/?formInput={query_text}&doctypes=punjab,supremecourt"
    
    headers = {
        'Accept': 'application/json',
        'Authorization': f'Bearer {auth_token}' # From your Indian Kanoon API account
    }
    
    response = requests.get(url, headers=headers)
    if response.status_code == 200:
        data = response.json()
        # Extract matching documents automatically
        docs = data.get('docs', [])
        for doc in docs[:3]: # Grab top 3 matching judgments
            print(f"Found: {doc.get('title')} (ID: {doc.get('tid')})")
            # You can automatically feed doc['headline'] or fetch the full doc text 
            # into your Gemini RAG pipeline here!
    else:
        print(f"API Error: {response.status_code}")

# Example usage:
# fetch_judgment_from_kanoon("anticipatory bail under section 482 bnss", "YOUR_API_KEY")

Summary: What should you do?

For everyday research & quick drafting: Just ask me directly in chat (e.g., “What did the Supreme Court hold in [Case Name] regarding X?”). I will fetch it live from legal search repositories via search tools.

For bulk local automation: Use the Indian Kanoon API script above to fetch judgments programmatically into your code instead of downloading PDFs by hand.

Want me to search for a specific judgment or legal provision right now using live web retrieval?
Yes
