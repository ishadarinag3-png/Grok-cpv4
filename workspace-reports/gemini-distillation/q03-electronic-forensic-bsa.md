# Q03 — electronic-forensic-bsa
Source: Gemini chat https://gemini.google.com/app/d420efc4858f2804 (captured 20 Dec 2026; text capture, citation chips omitted)


This practitioner-grade guide is tailored for criminal litigation before the Punjab & Haryana High Court (Chandigarh), Sangrur District & Sessions Courts, and the Sunam Sub-Divisional Judicial Courts (JMIC/SDJM). It reflects the transition to the new criminal laws effective July 1, 2024, with legacy crosswalks and local procedural realities in Punjab.

1. Statutory Crosswalk: Old vs. New Criminal Laws
Subject Matter	New Law (Effective 1 July 2024)	Legacy Law (Repealed)	Practical Impact in Punjab Trial Courts
Definition of "Document" & Electronic Records	BSA s. 2(1)(d)	IEA s. 3	Expressly includes electronic and digital records (emails, server logs, location data, voicemails, WhatsApp chats).
Primary Evidence of Electronic Records	BSA s. 62 (with Expl. 4–7)	IEA s. 62	Video recordings stored in two places simultaneously, or distributed across multiple servers, now qualify as primary evidence without a s. 63 certificate.
Admissibility of Electronic Records (Certificate)	BSA s. 63	IEA s. 65B	Mandatory hash value requirement and dual-part certificate (Part A by Party/Custodian, Part B by Expert) in the Schedule format.
Summons/Order to Produce Digital Evidence	BNSS s. 94	CrPC s. 91	Expressly covers electronic communication and communication devices; police can issue written orders electronically.
Omission to Produce Electronic Record to Public Servant	BNS s. 210	IPC s. 175	Penalizes non-compliance with a BNSS s. 94 notice (e.g., Telecom Nodal Officer failing to preserve/supply CDR/IPDR).
Mandatory Videography of Search & Seizure	BNSS s. 105 & s. 185	No direct equivalent	Search/seizure and preparation of seizure list must be audio-video recorded (e.g., via e-Sakshya app) and forwarded promptly to the Magistrate.
Mandatory Forensic Team Visit	BNSS s. 176(3)	No direct equivalent	Mandatory for offences punishable with 7 years or more (e.g., murder, NDPS commercial quantity, grievous hurt).
2. Electronic Evidence & Section 63 BSA 2023 Certificate

Under s. 63(4) of the Bharatiya Sakshya Adhiniyam, 2023 (BSA), secondary electronic evidence (CDs, pen drives, printed CDRs, WhatsApp screenshots, CCTV exports) is inadmissible without a certificate formatted strictly according to the Schedule to the BSA.

The Two-Part Mandate:

Part A (Custodian/Party): Executed by the person having lawful control over the device/server (e.g., the SHO, complainant, or Bank Manager).
 It must identify the electronic record, describe the manner of production, and state the hash value along with the algorithm used (SHA-256, SHA-1, or MD5).   
cdnbbsr.s3waas.gov.in

Part B (Expert): Executed by an expert verifying that the output matches the source and confirming the hash value integrity.

Punjab & Haryana High Court Practice Note: Defence counsel should object at the stage of exhibition (marking of the document as an Exhibit) if the hash value is blank, cut-and-pasted without an accompanying hash report, or if the certificate is belatedly tendered without court leave (Arjun Panditrao Khotkar v. Kailash Kushanrao Gorantyal, (2020) 7 SCC 1 principle continues to govern core necessity).

Primary vs. Secondary Exception: If the prosecution produces the original mobile phone or DVR in court (sealed and properly identified), no s. 63 certificate is required under BSA s. 62.

3. CDR, SDR, CAF & IPDR Preservation under BNSS s. 94

In trials at Sangrur and Sunam, Call Detail Records (CDR) and Internet Protocol Detail Records (IPDR) are routinely deleted by Telecom Service Providers (TSPs like Jio, Airtel, Vi) after 1 to 2 years (under DoT license conditions).

Actionable Defence / Prosecution Strategy:

Move Early: Do not wait for the trial stage (de bene esse or defence evidence). Move an application under BNSS s. 94 before the Illaqa Magistrate (Sunam/Sangrur) or Sessions Court immediately upon registration of the FIR or framing of charges.
   
Aapka Legal Advice

Specify Exact Parameters: Include the mobile number, exact date/time window (IST), Tower ID / Cell ID, IMEI numbers, and explicitly demand both CDR and IPDR (crucial for WhatsApp/VoIP calls and internet-based location tracking).
   
Scribd

Preservation Order: If the trial will take time, specifically pray for a direction to the Nodal Officer to preserve the data and submit a certified copy with a BSA s. 63 certificate.

Non-Compliance: Cite BNS s. 210 in the application/notice for deliberate omission to produce electronic records.
   
Scribd

4. FSL Mohali Chain of Custody (Punjab Procedure)

The Forensic Science Laboratory (FSL), Punjab, Phase 4, SAS Nagar (Mohali) is the primary laboratory examining digital, DNA, ballistics, and NDPS/chemical exhibits from Sangrur and Sunam.
   
Scribd

Seizure & Sealing (Mohar): Exhibits (mobile phones, DVRs, SIM cards) must be sealed at the spot in Faraday bags or anti-static tamper-evident packaging to prevent remote wiping.
 The specimen seal impression (Namoona Mohar) must be prepared separately.   
ResearchGate

Malkhana Deposit & Road Certificate: The IO must deposit the sealed parcel with the MHC (Moharrir Head Constable) in the Police Station Malkhana and enter it in Register No. 19. Movement to FSL Mohali occurs via a Road Certificate (RC) through a special messenger/constable (often recorded in Register No. 21).

The 72-Hour / Delay Rule: While there is no hard statutory deadline in non-NDPS electronic cases, unexplained delay between seizure and deposit at FSL Mohali—coupled with the seal remaining in the custody of the IO or a subordinate—creates a fatal dent in the chain of custody (tampering hypothesis).

FSL Receipt & Hash Verification: Verify whether FSL Mohali generated a bit-stream image (mirror image) and recorded both pre-examination and post-examination hash values in its report.

5. Practical Courtroom Checklists
A. Defence Checklist: Challenging Electronic Evidence & s. 63 Certificate

[ ] No Hash Value / Algorithm Missing: Does the s. 63 Schedule certificate lack a specific SHA-256 / MD5 hash value, or is the column left blank/filled with "N/A"?

[ ] Part B Expert Signature Absent: Is the certificate signed only by the police IO (Part A) when the record was extracted/processed by a Cyber Cell technician who didn't sign Part B?

[ ] Date Mismatch: Does the certificate date predate or absurdly postdate the actual extraction/printing of the CDR/CCTV?

[ ] No Faraday Bag / Airplane Mode: In the seizure memo (Fard Baramadgi), did the IO fail to mention switching the mobile phone to Airplane Mode or placing it in a Faraday bag?

[ ] Seal Integrity Break: Did the IO retain the seal (Mohar) after sealing instead of handing it over to an independent public witness?

[ ] Missing Link Witnesses: Did the prosecution fail to examine the MHC (Register No. 19) or the Constable who carried the parcel via Road Certificate to FSL Mohali?

B. Prosecution / Complainant Checklist: Preserving & Proving Digital Evidence

[ ] Immediate BNSS s. 94 Notice: Dispatch written/electronic notice to TSP Nodal Officer & Bank within 24–48 hours of FIR.
   
NyayGuru

[ ] Independent Hash Report: Ensure the Cyber Cell attaches the FTK Imager / Cellebrite / EnCase extraction log showing identical MD5/SHA-256 hashes.

[ ] e-Sakshya Compliance: Confirm search/seizure videography complies with BNSS s. 105 and the raw clip is uploaded/hashed on the e-Sakshya portal.

[ ] Both Parts of s. 63 Filled: Obtain Part A from the device owner/custodian and Part B from the Cyber Cell officer/FSL expert.

6. Cross-Examination Strategy & Sample Questions
A. Cross-Examining the Telecom Nodal Officer (CDR / Tower Location)

Objective: Show that tower location does not pinpoint exact GPS coordinates and that CDRs can have technical errors/time drift.

Sample Q1: "Is it correct that a single mobile tower (Cell ID) covers a radius ranging from 500 meters to several kilometers depending on urbanization and signal strength?"

Sample Q2: "Is it correct that your network sometimes automatically shifts an active call from a congested nearby tower to a less congested farther tower (call handover / load balancing)?"

Sample Q3: "Can you confirm from the CDR alone who was physically holding and operating the handset at the time of the call?" (Answer: No.)

Sample Q4: "Did you personally operate the main server that generated this CDR, or did you merely pull it from an automated terminal?" (Use to attack personal knowledge under s. 63(2)(c) BSA).

B. Cross-Examining the FSL Mohali Cyber Forensic Expert

Objective: Expose lack of write-blocker usage, broken chain of custody, or failure to maintain bit-level integrity.

Sample Q1: "Before connecting the seized mobile/hard drive to your forensic workstation, did you attach a hardware write-blocker? Is the model number and serial number of that write-blocker mentioned in your report?"

Sample Q2: "Is it correct that if even a single bit of data changes during extraction, the SHA-256 hash value changes completely?"

Sample Q3: "Did you note down the battery status, network connectivity (Airplane mode status), and physical condition of the seal before breaking it?"

Sample Q4: "Can you rule out the possibility of remote wiping or data alteration occurring between the date of seizure and the date the parcel reached FSL Mohali if the phone was not kept in a Faraday bag?"

7. Key Punjabi Legal Terms (Gurmukhi Script)
English Legal Term	Punjabi Term (Gurmukhi)	Courtroom Usage / Context
Seizure Memo / Recovery Memo	ਫ਼ਰਦ ਬਰਾਮਦਗੀ / ਫ਼ਰਦ ਕਬਜ਼ਾ	Memo prepared on the spot detailing seized phones/DVRs.
Specimen Seal Impression	ਨਮੂਨਾ ਮੋਹਰ	Separate cloth/paper bearing the wax seal impression sent to FSL Mohali.
Police Station Store Room	ਮਾਲਖਾਨਾ	Secure room where sealed parcels are kept by the MHC.
Head Constable (Store Keeper)	ਮੁਨਸ਼ੀ / ਐਮ.ਐਚ.ਸੀ. (ਮੁਹੱਰਰ ਹੈੱਡ ਕਾਂਸਟੇਬਲ)	Link witness who proves Register No. 19 entry.
Road Certificate (Transit Slip)	ਰੋਡ ਸਰਟੀਫਿਕੇਟ / ਰਾਹਦਾਰੀ	Transit document accompanying exhibits to FSL Mohali.
Independent Witness	ਸੁਤੰਤਰ ਗਵਾਹ / ਨਿੱਜੀ ਗਵਾਹ	Public witness required during seizure and handover of the seal.
Case Diary / Police Zimni	ਜ਼ਿਮਨੀ	Day-to-day investigation record maintained by the IO.
Cross-Examination	ਜਿਰਾਹ	Questioning of Nodal Officer / FSL Expert by defence counsel.
Chain of Custody	ਹਿਫ਼ਾਜ਼ਤੀ ਲੜੀ / ਸਪੁਰਦਗੀ ਦੀ ਲੜੀ	Unbroken trail of possession from spot seizure to FSL Mohali.
Electronic Certificate (s. 63)	ਇਲੈਕਟ੍ਰਾਨਿਕ ਤਸਦੀਕਨਾਮਾ / ਸਰਟੀਫਿਕੇਟ	Mandatory Schedule certificate under BSA s. 63.
