const multer = require('multer');
const pdf = require('pdf-parse');
const mammoth = require('mammoth');
const fs = require('fs');
const axios = require('axios');

const upload = multer({ dest: 'uploads/' });

exports.uploadMiddleware = upload.single('resume');

exports.analyzeResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No resume uploaded' });
        }

        const { jobDescription } = req.body;
        const filePath = req.file.path;
        let resumeText = '';

        // 2. Extract Text from PDF/DOCX
        if (req.file.mimetype === 'application/pdf') {
            const dataBuffer = fs.readFileSync(filePath);
            const data = await pdf(dataBuffer);
            resumeText = data.text;
        } else if (req.file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
            const result = await mammoth.extractRawText({ path: filePath });
            resumeText = result.value;
        } else {
            return res.status(400).json({ error: 'Unsupported file format. Use PDF or DOCX' });
        }

        fs.unlinkSync(filePath);

        // 3. Call Python NLP Service
        let analysisResult;
        try {
            const nlpUrl = process.env.NLP_API_URL || 'http://localhost:8000';
            const nlpResponse = await axios.post(`${nlpUrl}/analyze`, {
                resume_text: resumeText,
                job_description: jobDescription
            });
            analysisResult = nlpResponse.data;
        } catch (nlpError) {
            console.error('NLP Service Error:', nlpError.message);
            // Fallback if Python service is down
            analysisResult = { score: 0, matches: [], missing: [] };
        }

        res.json({
            success: true,
            score: analysisResult.score,
            matches: analysisResult.matches,
            missing: analysisResult.missing,
            resumeLength: resumeText.length,
            parsedTextPreview: resumeText.substring(0, 500) + '...'
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Analysis failed: ' + err.message });
    }
};
